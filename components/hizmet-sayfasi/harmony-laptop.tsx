"use client";

import { useEffect, useState } from "react";

/* Harmony Balaton Villa sitesi laptopta; alttaki dil sırayla değişir, ekrandaki site de o dilde görünür. */
const DILLER = [
  { kod: "EN", dosya: "en" },
  { kod: "DE", dosya: "de" },
  { kod: "HU", dosya: "hu" },
  { kod: "TR", dosya: "tr" },
];

/* Küçük bayraklar: Windows emoji bayrak göstermediği için SVG */
function Bayrak({ kod }: { kod: string }) {
  const cls = "h-[10px] w-[15px] shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10";
  if (kod === "EN")
    return (
      <svg viewBox="0 0 60 30" className={cls} aria-hidden>
        <clipPath id="gb-c"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#gb-c)" stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </svg>
    );
  if (kod === "DE")
    return (
      <svg viewBox="0 0 5 3" className={cls} aria-hidden>
        <rect width="5" height="1" fill="#000" />
        <rect y="1" width="5" height="1" fill="#DD0000" />
        <rect y="2" width="5" height="1" fill="#FFCE00" />
      </svg>
    );
  if (kod === "HU")
    return (
      <svg viewBox="0 0 6 3" className={cls} aria-hidden>
        <rect width="6" height="1" fill="#CE2939" />
        <rect y="1" width="6" height="1" fill="#fff" />
        <rect y="2" width="6" height="1" fill="#477050" />
      </svg>
    );
  return (
    <svg viewBox="0 0 30 20" className={cls} aria-hidden>
      <rect width="30" height="20" fill="#E30A17" />
      <circle cx="11" cy="10" r="5" fill="#fff" />
      <circle cx="12.25" cy="10" r="4" fill="#E30A17" />
      <polygon points="14.40,10.00 16.13,9.44 16.13,7.62 17.20,9.09 18.92,8.53 17.85,10.00 18.92,11.47 17.20,10.91 16.13,12.38 16.13,10.56" fill="#fff" />
    </svg>
  );
}

export default function HarmonyLaptop() {
  const [aktif, setAktif] = useState(0);

  useEffect(() => {
    // Her dil değişiminde sayaç baştan başlar; tıklanan dil de tam süre ekranda kalır.
    const t = window.setTimeout(() => setAktif((i) => (i + 1) % DILLER.length), 2600);
    return () => window.clearTimeout(t);
  }, [aktif]);

  return (
    <div className="relative h-full overflow-hidden rounded-[24px] bg-[#f4f4f5]">
      <div className="relative aspect-[4/3] w-full md:h-full md:min-h-full md:aspect-auto">
        {DILLER.map((d, i) => (
          <img
            key={d.kod}
            src={`/web-tasarim/harmony-laptop-${d.dosya}.webp`}
            alt={
              i === aktif
                ? `Ahşap masada, Cael Digital tarafından tasarlanan Harmony Balaton Villa web sitesi ${d.kod} dilinde açık dizüstü bilgisayar`
                : ""
            }
            aria-hidden={i !== aktif}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${
              i === aktif ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <ul
        className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1 rounded-full bg-white/90 p-1 text-[12px] shadow-[0_8px_24px_-10px_rgba(0,0,0,0.35)] backdrop-blur"
        aria-label="Site dilleri"
      >
        {DILLER.map((d, i) => (
          <li key={d.kod}>
            <button
              type="button"
              aria-pressed={i === aktif}
              onClick={() => {
                setAktif(i);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition-colors ${
                i === aktif ? "bg-[#1a1a1a] text-white" : "text-[#1a1a1a] hover:bg-black/5"
              }`}
            >
              <Bayrak kod={d.kod} />
              {d.kod}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
