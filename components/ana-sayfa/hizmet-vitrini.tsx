"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

/* Her hizmetin ekranda kalma süresi (ms) */
const DURATION = 7000;
const ACCENT = "#093efe";

type Service = {
  name: string;
  desc: string;
  href: string;
  image: string;
  alt: string;
  /* Dosyanın gerçek boyutu */
  w: number;
  h: number;
  /* Görselde örnek veri varsa kartta küçük bir not gösterilir */
  note?: string;
  tags: string[];
};

const SERVICES: Service[] = [
  {
    name: "Web sitesi tasarımı",
    desc: "Markanızı doğru anlatan, hızlı ve mobil uyumlu siteler.",
    href: "/hizmetlerimiz/web-sitesi-tasarimi",
    image: "/webhizmetleri-harmony.webp",
    w: 1080,
    h: 805,
    alt: "Ahşap masada, Cael Digital tarafından tasarlanan bir villa web sitesi açık dizüstü bilgisayar",
    tags: ["Kurumsal site", "E-ticaret", "Mobil uyum", "SEO altyapısı"],
  },
  {
    name: "Sosyal medya yönetimi",
    desc: "Ay ay planlanan, düzenli ve özenli bir sosyal medya varlığı.",
    href: "/hizmetlerimiz/sosyal-medya-yonetimi",
    image: "/sosyal-laptop-acik.webp",
    w: 1400,
    h: 933,
    alt: "Dizüstü bilgisayar ekranında Cael Digital Instagram profili ve paylaşım tasarımları",
    tags: ["İçerik planı", "Post ve story", "Metin yazımı", "Aylık rapor"],
  },
  {
    name: "Meta reklam yönetimi",
    desc: "Doğru kitle, doğru kreatif ve doğru bütçeyle kurulan kampanyalar.",
    href: "/hizmetlerimiz/meta-reklam-yonetimi",
    image: "/meta-laptop.webp",
    w: 1400,
    h: 933,
    alt: "Dizüstü bilgisayar ekranında örnek bir reklam kampanyası paneli",
    note: "Görseldeki veriler örnek amaçlıdır",
    tags: ["Instagram", "Facebook", "Hedef kitle", "Bütçe takibi"],
  },
  {
    name: "Grafik tasarım",
    desc: "Postlardan kurumsal kimliğe, markanın her temas noktası için tasarım.",
    href: "/hizmetlerimiz/grafik-tasarim",
    image: "/web-tasarim/asdem-katalog-kart.webp",
    w: 1000,
    h: 800,
    alt: "AS-DEM için tasarlanan endüstriyel mutfak cihazları kataloğu",
    tags: ["Kurumsal kimlik", "Kampanya", "Sosyal medya", "Baskı"],
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function HizmetVitrini() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [cycle, setCycle] = useState(0); // aynı hizmete tıklanınca çubuğu yeniden başlatmak için

  const paused = !inView || hovered;

  /* Görünürlük + kaydırdıkça arka planın hafifçe büyümesi */
  useEffect(() => {
    const el = sectionRef.current;
    const bg = bgRef.current;
    if (!el || !bg) return;

    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => io.disconnect();

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.6)));
      bg.style.transform = `scale(${0.95 + 0.05 * p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    // İlk ölçüm bir sonraki karede yapılır; yüklemede zorunlu yeniden düzenlemeyi önler
    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const select = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  const next = () => setActive((a) => (a + 1) % SERVICES.length);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const n = (i + dir + SERVICES.length) % SERVICES.length;
    select(n);
    document.getElementById(`sv-t-${n}`)?.focus();
  };

  return (
    <section ref={sectionRef} aria-labelledby="sv-baslik" className="relative bg-white px-3 py-6 lg:py-10">
      <div
        ref={bgRef}
        aria-hidden
        className="absolute inset-x-3 inset-y-6 origin-top overflow-hidden rounded-[32px] bg-[#0c0c0d] will-change-transform lg:inset-y-10 xl:rounded-[44px]"
      >
        {/* Sağ üstte hafif marka mavisi ışıması */}
        <div className="absolute -right-40 -top-40 size-[520px] rounded-full bg-[#093efe] opacity-[0.18] blur-[120px]" />
      </div>

      <div className="relative mx-auto w-full max-w-[75rem] px-5 py-16 text-white sm:px-8 lg:px-14 lg:py-24">
        {/* Üst: etiket, başlık, açıklama */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <h2
            id="sv-baslik"
            className="max-w-[640px] text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-white lg:text-[46px]"
          >
            Dijitalde ihtiyacınız olan her şey, tek çatı altında.
          </h2>
          <p className="max-w-md text-[17px] leading-relaxed text-white/70">
            Site, sosyal medya, reklam ve tasarım aynı ekipten çıkar; farklı ajanslar
            arasında hiçbir bilgi kaybolmaz. Markanız sitede, akışta ve reklamda aynı okunur.
          </p>
        </div>

        {/* Masaüstü: solda görsel, sağda hizmetler */}
        <div className="mt-16 hidden grid-cols-[minmax(0,1fr)_minmax(0,400px)] gap-10 lg:grid">
          <div
            className="relative min-h-[540px]"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            {SERVICES.map((s, i) => {
              const on = i === active;
              return (
                <div
                  key={s.name}
                  id={`sv-p-${i}`}
                  role="tabpanel"
                  aria-labelledby={`sv-t-${i}`}
                  inert={!on}
                  className={`sv-panel absolute inset-0 ${on ? "is-active" : ""}`}
                >
                  <div className="relative h-full overflow-hidden rounded-[28px] bg-white/5 ring-1 ring-white/10">
                    <img
                      src={s.image}
                      alt={s.alt}
                      width={s.w}
                      height={s.h}
                      loading="lazy"
                      decoding="async"
                      className="sv-img absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                    {s.note && (
                      <span className="absolute left-5 top-5 rounded-full bg-black/40 px-3 py-1 text-[12px] text-white/80 backdrop-blur">
                        {s.note}
                      </span>
                    )}

                    <span className="absolute right-5 top-5 rounded-full bg-black/40 px-3 py-1 text-[12px] tabular-nums text-white/80 backdrop-blur">
                      {pad(i + 1)} / {pad(SERVICES.length)}
                    </span>

                    <div className="sv-card absolute inset-x-6 bottom-6 flex items-end justify-between gap-6">
                      <ul className="flex flex-wrap gap-2">
                        {s.tags.map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[13px] text-white backdrop-blur"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={s.href}
                        aria-label={`${s.name} hizmetini inceleyin`}
                        className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-[#0c0c0d] transition-transform duration-300 hover:rotate-45"
                      >
                        <ArrowUpRight size={20} strokeWidth={1.75} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col justify-between">
            <div
              role="tablist"
              aria-label="Hizmetler"
              aria-orientation="vertical"
              className="flex flex-col gap-2"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              {SERVICES.map((s, i) => {
                const on = i === active;
                return (
                  <button
                    key={s.name}
                    type="button"
                    role="tab"
                    id={`sv-t-${i}`}
                    aria-controls={`sv-p-${i}`}
                    aria-selected={on}
                    tabIndex={on ? 0 : -1}
                    onClick={() => select(i)}
                    onKeyDown={(e) => onTabKey(e, i)}
                    className={`group relative flex gap-4 overflow-hidden rounded-2xl py-4 pl-5 pr-4 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${on ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"}`}
                  >
                    {/* Dikey ilerleme çizgisi */}
                    <span aria-hidden className="absolute inset-y-4 left-0 w-0.5 overflow-hidden rounded-full bg-white/10">
                      {on && (
                        <span
                          key={`${active}-${cycle}`}
                          onAnimationEnd={next}
                          className="sv-fill-y block h-full w-full origin-top"
                          style={{
                            background: ACCENT,
                            animationDuration: `${DURATION}ms`,
                            animationPlayState: paused ? "paused" : "running",
                          }}
                        />
                      )}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-3">
                        <span
                          className={`text-[20px] font-medium leading-7 tracking-[-0.02em] transition-colors duration-300 ${on ? "text-white" : "text-white/45 group-hover:text-white/80"}`}
                        >
                          {s.name}
                        </span>
                        <span className="text-[12px] tabular-nums text-white/60">{pad(i + 1)}</span>
                      </span>
                      <span
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                      >
                        <span className="min-h-0 overflow-hidden">
                          <span className="block pt-1.5 text-[15px] leading-6 text-white/60">{s.desc}</span>
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/hizmetlerimiz"
              className="group mt-10 inline-flex h-12 items-center justify-between gap-3 rounded-full bg-white pl-6 pr-1.5 text-[15px] font-medium text-[#0c0c0d] transition-colors hover:bg-white/90"
            >
              Tüm hizmetleri gör
              <span className="flex size-9 items-center justify-center rounded-full bg-[#0c0c0d] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
              </span>
            </Link>
          </div>
        </div>

        {/* Mobil: kartlar */}
        <ul className="mt-12 flex flex-col gap-3 lg:hidden">
          {SERVICES.map((s, i) => {
            return (
              <li key={s.name}>
                <Link
                  href={s.href}
                  className="group flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:bg-white/[0.07]"
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-[19px] font-medium leading-6 tracking-[-0.02em]">{s.name}</span>
                      <ArrowUpRight size={18} strokeWidth={1.75} className="shrink-0 text-white/50 transition-colors group-hover:text-white" aria-hidden />
                    </span>
                    <span className="mt-1 block text-[14px] leading-[1.55] text-white/55">{s.desc}</span>
                    <span className="mt-3 block text-[12px] tabular-nums text-white/60">{pad(i + 1)}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/hizmetlerimiz"
          className="mt-8 inline-flex h-12 w-full items-center justify-between gap-3 rounded-full bg-white pl-6 pr-1.5 text-[15px] font-medium text-[#0c0c0d] lg:hidden"
        >
          Tüm hizmetleri gör
          <span className="flex size-9 items-center justify-center rounded-full bg-[#0c0c0d] text-white">
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
          </span>
        </Link>
      </div>
    </section>
  );
}
