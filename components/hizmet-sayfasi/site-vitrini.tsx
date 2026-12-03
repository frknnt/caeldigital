"use client";

import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { Zemin } from "./sonuc-kartlari";

const SITES = [
  {
    key: "harmony",
    tab: "Harmony Balaton Villa",
    domain: "harmonybalatonvilla.com",
    url: "https://harmonybalatonvilla.com",
    sector: "Konaklama · Macaristan",
    desc: "Oda ya da villanın tamamı için müsaitlik sorgulayan, rezervasyon talebi alan ve dört dilde yayın yapan bir konaklama sitesi.",
    tags: ["Rezervasyon talebi", "EN · DE · HU · TR", "Oda ve galeri", "Blog"],
  },
  {
    key: "ascw",
    tab: "Akdoğan Sürücü Kursu",
    domain: "akdogansurucukursu.com.tr",
    url: "https://www.akdogansurucukursu.com.tr",
    sector: "Eğitim · Buca, İzmir",
    desc: "Ehliyet sınıflarını, eğitim sürecini ve e-sınav bilgilerini tek yerde anlatan; ziyaretçiyi ön kayda yönlendiren bir kurum sitesi.",
    tags: ["Ön kayıt akışı", "Kurs ve sınıf sayfaları", "Sürüş rehberi", "Mobil uyum"],
  },
  {
    key: "mito",
    tab: "Mito Gusto",
    domain: "mitogusto.com.tr",
    url: "https://mitogusto.com.tr",
    sector: "Pastacılık",
    desc: "Tatlı çeşitlerini kategorilere ayırarak sergileyen; marka hikâyesini ve iletişim bilgilerini bir araya getiren bir pastane sitesi.",
    tags: ["Ürün kataloğu", "Kategori filtreleri", "Marka sayfası", "Mobil uyum"],
  },
];

export default function SiteVitrini() {
  const [active, setActive] = useState(0);
  const site = SITES[active];

  return (
    <section aria-labelledby="vitrin-baslik" className="bg-white px-5 pb-20 md:px-10 md:pb-28">
      <div className="relative isolate mx-auto max-w-[1100px] overflow-hidden rounded-[28px] bg-[#1a1a1a] px-5 py-14 text-white sm:px-8 lg:px-12 lg:py-20">
        <Zemin n="vitrin" />
        {/* Grafik tasarım bölümüyle aynı ton: üst kısım hafifçe koyulaştırılır */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(20,20,20,0.45)_0%,rgba(20,20,20,0.15)_35%,transparent_60%)]" />
        <div className="mx-auto max-w-[1100px]">
          <div className="mx-auto max-w-[640px] text-center">
            <h2 id="vitrin-baslik" className="text-[32px] font-medium leading-[1.08] tracking-[-0.03em] lg:text-[44px]">
              Öne çıkan web sitesi projelerimiz
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-white/75">
              Konaklama, eğitim ve pastacılık sektörlerinden üç proje. Her biri hedef kitlesine göre kurgulandı ve tüm cihazlarda aynı kalitede çalışacak şekilde geliştirildi.
            </p>
          </div>

          {/* Sekmeler */}
          <div role="tablist" aria-label="Web siteleri" className="mx-auto mt-12 flex max-w-full gap-1 overflow-x-auto rounded-full bg-white/10 p-1.5 ring-1 ring-white/25 backdrop-blur-[10px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:w-max">
            {SITES.map((s, i) => (
              <button
                key={s.key}
                role="tab"
                type="button"
                id={`vt-${s.key}`}
                aria-selected={active === i}
                aria-controls="vt-panel"
                onClick={() => setActive(i)}
                className={`shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-[14px] transition-colors ${
                  active === i ? "bg-white text-[#0c0c0d]" : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {s.tab}
              </button>
            ))}
          </div>

          <div id="vt-panel" role="tabpanel" aria-labelledby={`vt-${site.key}`} className="mt-10">
            <div className="relative sm:pb-10 sm:pr-24 lg:pr-40">
              {/* Masaüstü: buzlu cam tarayıcı çerçevesi */}
              <div className="relative">
              <span aria-hidden className="absolute inset-x-8 -bottom-4 h-full rounded-[20px] bg-white/10 ring-1 ring-white/15 backdrop-blur-[10px]" />
              <div className="relative overflow-hidden rounded-[20px] bg-white/10 ring-1 ring-white/25 backdrop-blur-[10px]">
                <div className="flex items-center gap-3 bg-white/20 px-4 py-2.5">
                  <span className="flex gap-1.5" aria-hidden>
                    <span className="h-2 w-2 rounded-full bg-white" />
                    <span className="h-2 w-2 rounded-full bg-white" />
                    <span className="h-2 w-2 rounded-full bg-white" />
                  </span>
                  <span className="mx-auto truncate rounded-full bg-white/15 px-4 py-1 text-[12px] text-white/85">
                    {site.domain}
                  </span>
                  <Search size={14} strokeWidth={2} className="text-white" aria-hidden />
                </div>
                <div className="p-3">
                <img
                  key={`${site.key}-d`}
                  src={`/web-tasarim/${site.key}-masaustu.webp`}
                  alt={`${site.tab} web sitesinin masaüstü görünümü`}
                  className="vt-fade aspect-[2/1] w-full rounded-[8px] object-cover object-top"
                />
                </div>
              </div>
              </div>

              {/* Telefon çerçevesi */}
              <div className="absolute bottom-0 right-0 hidden w-[150px] rounded-[30px] bg-white/10 p-[6px] ring-1 ring-white/25 backdrop-blur-[10px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] sm:block lg:w-[210px] lg:rounded-[38px] lg:p-2">
                <div className="overflow-hidden rounded-[24px] lg:rounded-[31px]">
                  <img
                    key={`${site.key}-m`}
                    src={`/web-tasarim/${site.key}-mobil.webp`}
                    alt={`${site.tab} web sitesinin telefon görünümü`}
                    className="vt-fade aspect-[1/2] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="mx-auto mt-12 flex max-w-[680px] flex-col items-center text-center">
              <div>
                <p className="text-[14px] text-white/60">{site.sector}</p>
                <p className="mx-auto mt-2 max-w-[620px] text-[18px] leading-[1.5] text-white/85">{site.desc}</p>
                <ul className="mt-5 flex flex-wrap justify-center gap-2">
                  {site.tags.map((t) => (
                    <li key={t} className="rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] text-white/85 ring-1 ring-white/20">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex w-max items-center gap-2 rounded-full bg-white px-5 py-3 text-[15px] text-[#0c0c0d] transition-colors hover:bg-white/85"
              >
                Siteyi ziyaret et
                <ArrowUpRight size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
