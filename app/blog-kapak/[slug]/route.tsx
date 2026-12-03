import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { createClient } from "@supabase/supabase-js";

/* Kapak görseli yüklenmemiş blog yazıları için başlık ve kategoriden otomatik kapak üretir.
   /blog-kapak/[slug]           → 1200x900 (kartlar, 4:3)
   /blog-kapak/[slug]?b=paylasim → 1200x630 (sosyal medya önizlemesi) */

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

/* Her kategori kendi rengini alır; yeni kategoriler bu listeden sırayla renk alır */
const RENKLER = ["#093efe", "#0f8a5f", "#e8590c", "#c2255c", "#1971c2", "#5f3dc4"];
const BILINEN: Record<string, string> = {
  "web tasarım": "#093efe",
  "sosyal medya": "#c2255c",
  "meta reklam": "#1971c2",
  "dijital pazarlama": "#0f8a5f",
  "grafik tasarım": "#e8590c",
};
function renk(kategori: string) {
  const k = kategori.toLocaleLowerCase("tr-TR").trim();
  for (const [ad, r] of Object.entries(BILINEN)) if (k.includes(ad)) return r;
  let h = 0;
  for (const ch of k) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return RENKLER[h % RENKLER.length];
}

/* Rengi beyazla karıştırarak çok açık bir zemin tonu üretir */
function acik(hex: string, oran: number) {
  const n = parseInt(hex.slice(1), 16);
  const k = (v: number) => Math.round(255 - (255 - v) * oran);
  return `rgb(${k((n >> 16) & 255)}, ${k((n >> 8) & 255)}, ${k(n & 255)})`;
}

const dosya = (yol: string) => readFile(join(process.cwd(), yol));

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

  const [yari, orta, logo] = await Promise.all([
    dosya("app/fonts/mazzard/MazzardH-SemiBold.otf"),
    dosya("app/fonts/mazzard/MazzardH-Medium.otf"),
    dosya("public/caeldigitallogok.png"),
  ]);

  const baslik: string = yazi.title ?? "";
  const kategori: string = yazi.category || "Blog";
  const r = renk(kategori);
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
          background: acik(r, 0.07),
          fontFamily: "Mazzard",
          position: "relative",
        }}
      >
        {/* Sağ üst köşede kategori renginde sade bir çeyrek daire */}
        <div
          style={{
            position: "absolute",
            top: -H * 0.32,
            right: -H * 0.32,
            width: H * 0.8,
            height: H * 0.8,
            borderRadius: 9999,
            background: r,
            opacity: 0.09,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -H * 0.12,
            right: -H * 0.12,
            width: H * 0.4,
            height: H * 0.4,
            borderRadius: 9999,
            background: r,
            opacity: 0.14,
          }}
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
              background: "#ffffff",
              color: "#1a1a1a",
              fontSize: paylasim ? 24 : 28,
              fontWeight: 500,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: r }} />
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
            color: "#111111",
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
          <div style={{ display: "flex", fontSize: paylasim ? 22 : 26, fontWeight: 500, color: "#6b6b6b" }}>
            caeldigital.com/blog
          </div>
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
