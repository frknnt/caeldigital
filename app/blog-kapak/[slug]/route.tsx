import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";

/* Kapak görseli yüklenmemiş blog yazıları için başlık ve kategoriden otomatik kapak üretir.
   /blog-kapak/[slug]           → 1200x900 (kartlar, 4:3)
   /blog-kapak/[slug]?b=paylasim → 1200x630 (sosyal medya önizlemesi) */

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

/* Dört kapak teması yazılara sırayla verilir. Sıra yayın tarihine göre eskiden yeniye
   sayılır; böylece yeni yazı eklenince eski yazıların rengi değişmez.
   merkez: gradyanın çıktığı nokta (genişlik/yükseklik oranı), yaricap: W/H oranında yarıçap.
   Son durak zemin rengiyle aynı olmalı; yoksa katmanın kenarı çizgi olarak görünür.
   lekeler: ana gradyanın üstüne konan, kenara doğru saydamlaşan yumuşak renk alanları */
type Tema = {
  zemin: string;
  renkler: string;
  merkez: [number, number];
  yaricap: [number, number];
  koyu: boolean;
  yazi: string;
  lekeler?: { renk: string; merkez: [number, number]; yaricap: [number, number] }[];
};
const TEMALAR: Tema[] = [
  // 1) Sitedeki "Projenizi konuşalım" kutusu: sol üstten mavi, koyu laciverte
  { zemin: "#05070f", renkler: "#3d63ff 0%, #1638c9 22%, #0b1f73 48%, #060c2a 78%, #05070f 100%", merkez: [0.1, 0], yaricap: [1.2, 1.4], koyu: true, yazi: "#ffffff" },
  // 2) Koyu lacivert sis: sol üstte gri-mavi ışık, alt ortada mavi parıltı
  {
    zemin: "#222a44",
    renkler: "#7d8b9b 0%, #56637a 28%, #333d5a 62%, #222a44 100%",
    merkez: [0.3, 0.12],
    yaricap: [0.8, 1],
    koyu: true,
    yazi: "#ffffff",
    lekeler: [{ renk: "rgba(66, 84, 145, 0.85)", merkez: [0.55, 0.78], yaricap: [0.5, 0.4] }],
  },
  // 3) Açık gri-mavi sis: sol üstte beyazımsı ışık, ortada lila, sağ altta gri-mavi
  {
    zemin: "#c9d2de",
    renkler: "#e9eef4 0%, #dae1ea 40%, #c9d2de 100%",
    merkez: [0.25, 0.12],
    yaricap: [0.9, 1.1],
    koyu: false,
    yazi: "#0c0c0d",
    lekeler: [
      { renk: "rgba(208, 203, 228, 0.85)", merkez: [0.5, 0.62], yaricap: [0.45, 0.4] },
      { renk: "rgba(166, 186, 210, 0.9)", merkez: [0.95, 0.95], yaricap: [0.5, 0.5] },
    ],
  },
  // 4) Siyah - marka mavisi: siyah zemin, sağ alttan Cael mavisi
  { zemin: "#05070f", renkler: "#093efe 0%, #0a2bb0 20%, #0a1650 48%, #070a1f 75%, #05070f 100%", merkez: [1, 1], yaricap: [1.1, 1.3], koyu: true, yazi: "#ffffff" },
];

const dosya = (yol: string) => readFile(join(process.cwd(), yol));

/* Arka planı SVG gradyanlarından PNG olarak üretir. Satori saydam radyal geçişleri
   kutu şeklinde kestiği için yumuşak lekeler burada (sharp/librsvg ile) çizilir. */
function elips(id: string, merkez: [number, number], yaricap: [number, number], duraklar: string, W: number, H: number) {
  return {
    tanim: `<radialGradient id="${id}" cx="0.5" cy="0.5" r="0.5">${duraklar}</radialGradient>`,
    sekil: `<ellipse cx="${W * merkez[0]}" cy="${H * merkez[1]}" rx="${W * yaricap[0]}" ry="${H * yaricap[1]}" fill="url(#${id})"/>`,
  };
}
async function arkaPlan(t: Tema, W: number, H: number) {
  const ana = elips(
    "ana",
    t.merkez,
    t.yaricap,
    t.renkler
      .split(",")
      .map((d) => d.trim().split(/\s+/))
      .map(([renk, oran]) => `<stop offset="${oran}" stop-color="${renk}"/>`)
      .join(""),
    W,
    H
  );
  const lekeler = (t.lekeler ?? []).map((l, i) => {
    const [r, g, b, a] = l.renk.match(/[\d.]+/g)!.map(Number);
    const renk = `rgb(${r},${g},${b})`;
    return elips(`leke${i}`, l.merkez, l.yaricap, `<stop offset="0" stop-color="${renk}" stop-opacity="${a}"/><stop offset="1" stop-color="${renk}" stop-opacity="0"/>`, W, H);
  });
  const parcalar = [ana, ...lekeler];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>${parcalar.map((p) => p.tanim).join("")}</defs><rect width="${W}" height="${H}" fill="${t.zemin}"/>${parcalar.map((p) => p.sekil).join("")}</svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const paylasim = new URL(request.url).searchParams.get("b") === "paylasim";
  const W = 1200, H = paylasim ? 630 : 900;

  const { data: yazi } = await supabase
    .from("blogs")
    .select("title, category")
    .eq("slug", decodeURIComponent(slug))
    .eq("status", "published")
    .maybeSingle();

  if (!yazi) return new Response("Bulunamadı", { status: 404 });

  const { data: sira } = await supabase
    .from("blogs")
    .select("slug")
    .eq("status", "published")
    .order("published_at", { ascending: true, nullsFirst: true })
    .order("created_at", { ascending: true });
  const index = Math.max(0, (sira ?? []).findIndex((y) => y.slug === decodeURIComponent(slug)));
  // Yalnız geliştirmede: ?tema=1..4 ile her temanın önizlemesi
  const onizleme = process.env.NODE_ENV !== "production" ? Number(new URL(request.url).searchParams.get("tema")) : 0;
  const t = TEMALAR[(onizleme >= 1 && onizleme <= TEMALAR.length ? onizleme - 1 : index) % TEMALAR.length];

  const [yari, orta, logo, zemin] = await Promise.all([
    dosya("app/fonts/mazzard/MazzardH-SemiBold.otf"),
    dosya("app/fonts/mazzard/MazzardH-Medium.otf"),
    dosya(t.koyu ? "public/caeldigitallogo-beyaz.png" : "public/caeldigitallogok.png"),
    arkaPlan(t, W, H),
  ]);

  const baslik: string = yazi.title ?? "";
  const kategori: string = yazi.category || "Blog";
  const uzun = baslik.length;
  const boyut = paylasim ? (uzun <= 40 ? 66 : uzun <= 70 ? 56 : 48) : uzun <= 40 ? 80 : uzun <= 70 ? 68 : 58;
  const bosluk = paylasim ? 64 : 80;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: bosluk,
          backgroundColor: t.zemin,
          overflow: "hidden",
          fontFamily: "Mazzard",
          position: "relative",
        }}
      >
        {/* Arka plan: temanın gradyanı ve lekeleri, önceden PNG olarak çizilir */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${zemin.toString("base64")}`}
          width={W}
          height={H}
          alt=""
          style={{ position: "absolute", left: 0, top: 0 }}
        />

        {/* Kategori */}
        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: paylasim ? "12px 22px" : "14px 26px",
              borderRadius: 9999,
              background: t.koyu ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.7)",
              border: t.koyu ? "1px solid rgba(255,255,255,0.2)" : `1px solid ${t.yazi}26`,
              color: t.yazi,
              fontSize: paylasim ? 24 : 28,
              fontWeight: 500,
            }}
          >
            {kategori}
          </div>
        </div>

        {/* Başlık */}
        <div
          style={{
            display: "flex",
            fontSize: boyut,
            fontWeight: 600,
            lineHeight: 1.12,
            letterSpacing: "-0.035em",
            color: t.yazi,
            maxWidth: paylasim ? 960 : 1000,
          }}
        >
          {baslik}
        </div>

        {/* Alt satır */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/png;base64,${logo.toString("base64")}`}
            width={paylasim ? 170 : 200}
            height={paylasim ? 49 : 58}
            alt=""
          />
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
      fonts: [
        { name: "Mazzard", data: yari, weight: 600, style: "normal" },
        { name: "Mazzard", data: orta, weight: 500, style: "normal" },
      ],
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" },
    }
  );
}
