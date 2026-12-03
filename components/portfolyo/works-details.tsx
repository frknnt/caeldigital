import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createClient } from "@supabase/supabase-js";
import WorksGrid, { type Marka, type Work } from "./works-grid";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

/* Yayındaki web siteleri: tanıtım fotoğrafları public/web-tasarim altında */
const SITES: Marka[] = [
  {
    id: "harmony",
    ad: "Harmony Balaton Villa",
    url: "https://harmonybalatonvilla.com",
    alan: "harmonybalatonvilla.com",
    sektor: "Konaklama, Macaristan",
    aciklama: "Dört dilde yayın yapan, müsaitlik sorgulayıp rezervasyon talebi alan bir villa sitesi.",
    hizmetler: ["Web sitesi"],
    gorsel: "/web-tasarim/harmony-vitrin.webp",
    tip: "site",
  },
  {
    id: "rdb",
    ad: "Red Design Building",
    url: "https://rdb.caeldigital.com",
    alan: "rdb.caeldigital.com",
    sektor: "Ticari mekân tasarımı, İzmir",
    aciklama: "Kafe ve ticari mekân projelerini sergileyen, proje görüşmesine yönlendiren marka sitesinin arayüzünü tasarlayıp siteyi hayata geçirdik.",
    hizmetler: ["UI tasarımı", "Web sitesi"],
    gorsel: "/web-tasarim/rdb-ui-kart.webp",
    tip: "site",
  },
  {
    id: "ascw",
    ad: "Akdoğan Sürücü Kursu",
    url: "https://ascw.caeldigital.com",
    alan: "ascw.caeldigital.com",
    sektor: "Sürücü kursu, Buca",
    aciklama: "Ehliyet sınıflarını ve eğitim sürecini anlatan, ön kayda yönlendiren bir kurum sitesi.",
    hizmetler: ["Web sitesi"],
    gorsel: "/web-tasarim/ascw-vitrin.webp",
    tip: "site",
  },
];

/* Veritabanındaki hizmet adlarını sayfadaki etiketlere çevirir */
const ETIKET: Record<string, string> = {
  "Web Site Kurulumu": "Web sitesi",
  "Katalog Tasarımı": "Katalog tasarımı",
  "Grafik Tasarım": "Grafik tasarım",
};

/* Veritabanındaki bazı markalar için hazırlanan tanıtım görseli ve canlı site adresi */
const VITRIN: { ad: RegExp; gorsel: string; url?: string; alan?: string }[] = [
  { ad: /^mito gusto/i, gorsel: "/web-tasarim/mito-vitrin-tam.webp", url: "https://mitogusto.com.tr", alan: "mitogusto.com.tr" },
  /* Canlı sitesi yok: kart ilgili hizmet sayfasına yönlenir */
  { ad: /^as-?dem/i, gorsel: "/web-tasarim/asdem-katalog-kart.webp" },
  { ad: /^f(ı|i)st(ı|i)k/i, gorsel: "/web-tasarim/fistik-kartvizit-kart.webp" },
];

/* Aynı markaya ait işleri tek kartta toplar */
function markalaraAyir(works: Work[]): Marka[] {
  const harita = new Map<string, Marka>();
  for (const w of works) {
    const hizmet = ETIKET[w.service] ?? w.service;
    const m = harita.get(w.brand_name);
    if (m) {
      if (!m.hizmetler.includes(hizmet)) m.hizmetler.push(hizmet);
      continue;
    }
    const vitrin = VITRIN.find((v) => v.ad.test(w.brand_name));
    harita.set(w.brand_name, {
      id: w.id,
      ad: w.brand_name,
      sektor: w.sector,
      aciklama: w.description,
      hizmetler: [hizmet],
      gorsel: vitrin?.gorsel ?? (w.image_url || "/mitogustologo.png"),
      tip: vitrin ? "site" : "logo",
      url: vitrin?.url,
      alan: vitrin?.alan,
    });
  }
  return [...harita.values()];
}

const WRAP = "mx-auto max-w-[1100px]";

export default async function WorksDetails() {
  const { data, error } = await supabase
    .from("portfolios")
    .select("id,image_url,brand_name,description,service,sector")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Portfolio fetch error:", error.message);
  }

  const markalar = [...SITES, ...markalaraAyir((data || []) as Work[])];

  return (
    <>
      {/* Giriş ve işler */}
      <section className="px-5 pb-20 pt-28 md:px-10 md:pb-28 md:pt-36">
        <div className={WRAP}>
          <WorksGrid markalar={markalar} />
        </div>
      </section>

      {/* Kapanış: hizmet sayfalarıyla aynı geçişli kutu */}
      <section className="px-5 pb-24 md:px-10 md:pb-32">
        <div
          className={`${WRAP} flex flex-col gap-8 overflow-hidden rounded-[28px] px-7 py-10 text-white md:flex-row md:items-end md:justify-between md:px-14 md:py-16`}
          style={{ background: "radial-gradient(120% 140% at 10% 0%, #3d63ff 0%, #1638c9 22%, #0b1f73 48%, #060c2a 78%, #05070f 100%)" }}
        >
          <div>
            <p className="text-[14px] text-white/65">Birlikte başlayalım</p>
            <h2 className="mt-3 max-w-[560px] text-[30px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[42px]">
              Sıradaki iş sizin markanız olsun
            </h2>
            <p className="mt-4 max-w-[500px] text-[16px] leading-[1.6] text-white/75">
              30 dakikalık tanışma görüşmesinde ihtiyacınızı dinleyip size uygun kapsamı netleştirelim.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link href="/#tanisma" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[15px] text-[#0c0c0d] transition-colors hover:bg-white/85">
              Görüşme planlayın
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
            <Link href="/iletisim" className="inline-flex h-11 items-center rounded-full bg-white/10 px-6 text-[15px] text-white ring-1 ring-white/20 transition-colors hover:bg-white/15">
              Teklif alın
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
