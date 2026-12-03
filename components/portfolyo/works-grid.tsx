"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/* Supabase'deki tek bir iş kaydı */
export type Work = {
  id: string;
  image_url: string | null;
  brand_name: string;
  description: string;
  service: string;
  sector: string;
};

/* Sayfada gösterilen marka: aynı markanın işleri tek kartta toplanır */
export type Marka = {
  id: string;
  ad: string;
  sektor: string;
  aciklama: string;
  hizmetler: string[];
  gorsel: string;
  /* site: canlı sitenin ekran görüntüsü, logo: logo veya tasarım görseli */
  tip: "site" | "logo";
  url?: string;
  alan?: string;
};

const HEPSI = "Tümü";

/* Canlı sitesi olmayan işler, ilgili hizmet sayfasına yönlenir */
const HIZMET_SAYFASI: Record<string, string> = {
  "Web sitesi": "/hizmetlerimiz/web-sitesi-tasarimi",
  "UI tasarımı": "/hizmetlerimiz/web-sitesi-tasarimi",
  "Katalog tasarımı": "/hizmetlerimiz/grafik-tasarim",
  "Grafik tasarım": "/hizmetlerimiz/grafik-tasarim",
};
const hizmetSayfasi = (m: Marka) => HIZMET_SAYFASI[m.hizmetler[0]] ?? "/hizmetlerimiz";

/* Bazı filtrelerde büyük kartta gösterilecek iş */
const ONE_CIKAN: Record<string, RegExp> = {
  "Katalog tasarımı": /^as-?dem/i,
};

/* Üzerine gelince görselin üstüne bulanık bir katman ve ortada beyaz ok düğmesi gelir */
function Gorsel({ m, className = "" }: { m: Marka; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[20px] bg-[#f2f4f7] ${className}`}>
      {m.tip === "site" ? (
        <img
          src={m.gorsel}
          alt={`${m.ad} için hazırladığımız çalışma`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src={m.gorsel}
            alt={`${m.ad} için hazırlanan çalışma`}
            loading="lazy"
            className="max-h-[48%] w-auto max-w-[50%] object-contain mix-blend-multiply"
          />
        </div>
      )}
      <span
        aria-hidden
        className="absolute inset-0 flex items-center justify-center opacity-0 backdrop-blur-[5px] transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
      >
        <span className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-white text-[#1d2029] md:h-[100px] md:w-[100px]">
          <ArrowUpRight className="h-7 w-7 md:h-[35px] md:w-[35px]" strokeWidth={1.5} />
        </span>
      </span>
    </div>
  );
}

/* Canlı site yeni sekmede, diğerleri ilgili hizmet sayfasında açılır */
function Kapsayici({ m, className, children }: { m: Marka; className: string; children: React.ReactNode }) {
  const odak = `${className} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#093efe]`;
  return m.url ? (
    <a href={m.url} target="_blank" rel="noopener noreferrer" className={odak}>
      {children}
    </a>
  ) : (
    <Link href={hizmetSayfasi(m)} className={odak}>
      {children}
    </Link>
  );
}

/* En üstte büyük kart: en son iş */
function OneCikan({ m }: { m: Marka }) {
  return (
    <Kapsayici
      m={m}
      className="group grid gap-6 rounded-[28px] bg-[#f2f4f7] p-3 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 md:p-4"
    >
      <Gorsel m={m} className="aspect-[4/3] md:aspect-auto md:min-h-[380px]" />
      <div className="flex flex-col justify-between gap-8 px-3 pb-4 md:py-6 md:pl-0 md:pr-8">
        <div>
          <p className="text-[14px] text-[#6b6b6b]">
            Son işimiz · {m.sektor}
          </p>
          <h2 className="mt-3 text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#1a1a1a] md:text-[34px]">{m.ad}</h2>
          <p className="mt-4 text-[16px] leading-[1.6] text-[#1a1a1a]/70">{m.aciklama}</p>
          <p className="mt-5 text-[14px] text-[#1a1a1a]/55">{m.hizmetler.join(" · ")}</p>
        </div>
        <span className="inline-flex h-11 w-max items-center gap-2 rounded-full bg-[#1a1a1a] px-5 text-[15px] text-white transition-colors group-hover:bg-[#1a1a1a]/85">
          {m.url ? "Siteyi ziyaret edin" : "Hizmeti inceleyin"}
          <ArrowUpRight size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Kapsayici>
  );
}

/* Diğer işler: blogdaki yazı kartlarıyla aynı yapı */
function Kart({ m }: { m: Marka }) {
  return (
    <Kapsayici m={m} className="group block rounded-[20px]">
      <Gorsel m={m} className="aspect-[4/3]" />
      <p className="mt-5 text-[14px] text-[#6b6b6b]">
        {m.hizmetler.join(" · ")}
      </p>
      <h3 className="mt-2 text-[19px] font-medium leading-[1.35] tracking-[-0.03em] text-[#1a1a1a] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
        {m.ad}
      </h3>
      <p className="mt-2 line-clamp-2 text-[15px] leading-[1.55] text-[#6b6b6b]">{m.aciklama}</p>
    </Kapsayici>
  );
}

/* Sayfa başı, hizmet filtresi, öne çıkan son iş ve diğer işlerin ızgarası */
export default function WorksGrid({ markalar }: { markalar: Marka[] }) {
  const sekmeler = useMemo(() => [HEPSI, ...Array.from(new Set(markalar.flatMap((m) => m.hizmetler)))], [markalar]);
  const [aktif, setAktif] = useState(HEPSI);
  const filtreli = aktif === HEPSI ? markalar : markalar.filter((m) => m.hizmetler.includes(aktif));
  const secili = ONE_CIKAN[aktif];
  const liste = secili ? [...filtreli.filter((m) => secili.test(m.ad)), ...filtreli.filter((m) => !secili.test(m.ad))] : filtreli;
  const [one, ...digerleri] = liste;

  return (
    <>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-[520px]">
          <p className="text-[14px] text-[#6b6b6b]">İşlerimiz</p>
          <h1 className="mt-3 text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#1a1a1a] md:text-[52px]">
            Birlikte çalıştığımız markalar
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-[#1a1a1a]/70 md:text-[17px]">
            Web sitesi, arayüz, katalog ve kurumsal kimlik çalışmalarımız.
          </p>
        </div>

        {sekmeler.length > 2 && (
          <div role="group" aria-label="Hizmete göre filtrele" className="flex flex-wrap gap-2 md:shrink-0 md:justify-end">
            {sekmeler.map((s) => {
              const on = s === aktif;
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setAktif(s)}
                  className={`inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#093efe] ${
                    on ? "bg-[#1a1a1a] text-white" : "bg-[#f2f4f7] text-[#1a1a1a] hover:bg-[#e6e9ee]"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {liste.length} marka gösteriliyor
      </p>

      {!one ? (
        <p className="mt-16 rounded-[20px] bg-[#f2f4f7] px-6 py-16 text-center text-[16px] text-[#1a1a1a]/60">
          Henüz yayınlanmış bir iş bulunmuyor.
        </p>
      ) : (
        <>
          <div className="mt-12 md:mt-16">
            <OneCikan m={one} />
          </div>

          {digerleri.length > 0 && (
            <ul className="mt-12 grid gap-x-5 gap-y-12 sm:grid-cols-2 md:mt-16">
              {digerleri.map((m) => (
                <li key={m.id} className="works-card">
                  <Kart m={m} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </>
  );
}
