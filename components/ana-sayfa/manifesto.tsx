"use client";

import { useEffect, useRef } from "react";

/* Kaydırdıkça kelimeler griden siyaha dolar.
   sayfaBasi: metin sayfanın en üstündeyse ilerleme sayfanın kaydırılmasına göre hesaplanır;
   böylece açılışta gri başlar, aşağı inildikçe dolar. */
const TEXT =
  "Müşterileriniz sizi önce ekranda tanır. Web sitenizden reklamınıza, her paylaşımınızdan her mesajınıza kadar markanız aynı özeni taşımalı.";

export default function Manifesto({
  metin = TEXT,
  sayfaBasi = false,
  baslik = false,
}: {
  metin?: string;
  sayfaBasi?: boolean;
  baslik?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const WORDS = metin.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-w]"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => (s.style.opacity = "1"));
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Metnin üstü ekranın %85'ine gelince başlar, altı %45'e gelince biter.
      const start = vh * 0.85;
      const end = vh * 0.45;
      const total = start - end + r.height;
      const progress = sayfaBasi
        ? Math.min(1, Math.max(0, window.scrollY / Math.max(200, r.height * 0.9)))
        : Math.min(1, Math.max(0, (start - r.top) / total));
      const filled = progress * spans.length;
      spans.forEach((s, i) => {
        const t = Math.min(1, Math.max(0, filled - i));
        s.style.opacity = String(0.4 + 0.6 * t);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // İlk ölçüm bir sonraki karede yapılır; yüklemede zorunlu yeniden düzenlemeyi önler

    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sayfaBasi]);

  const Etiket = baslik ? "h1" : "p";
  return (
    <section
      className={`bg-white px-5 md:px-10 ${sayfaBasi ? "pb-20 pt-36 md:pb-28 md:pt-44 desk:pt-52" : "py-24 md:py-32 desk:py-40"}`}
    >
      <Etiket
        ref={ref}
        className="mx-auto max-w-[920px] text-balance text-center text-[32px] font-medium leading-[1.15] tracking-[-0.035em] text-[#1a1a1a] md:text-[48px] desk:text-[56px]"
      >
        {WORDS.map((w, i) => (
          <span
            key={i}
            data-w
            className="transition-opacity duration-150"
            style={{ opacity: 0.4 }}
          >
            {w}
            {i < WORDS.length - 1 ? " " : ""}
          </span>
        ))}
      </Etiket>
    </section>
  );
}
