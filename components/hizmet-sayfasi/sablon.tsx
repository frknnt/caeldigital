import Link from "next/link";
import SonucKartlari, { Zemin } from "./sonuc-kartlari";
import SssIletisim from "@/components/ana-sayfa/sss-iletisim";
import type { ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";

/* Dört hizmet sayfasının ortak iskeleti (Workly Up hizmet sayfası düzeni). */

export type Feature = {
  eyebrow: string;
  title: string;
  desc: string;
  bullets: string[];
  visual: ReactNode;
  cta?: boolean;
  /** Görsel, masaüstünde yazı bloğuyla aynı yüksekliğe uzar */
  fill?: boolean;
};

export type Package = {
  name: string;
  desc: string;
  who: string;
  items: string[];
  dark?: boolean;
};

export type Faq = { q: string; a: string };

export type ServiceData = {
  slug: string;
  name: string;
  features: [Feature, ...Feature[]];
  results: { title: string; desc: string }[];
  showcase?: ReactNode;
  packages: Package[];
  steps: { t: string; d: string }[];
  faqs: Faq[];
  cta: { title: string; desc: string };
};

export const SERVICES = [
  {
    slug: "web-sitesi-tasarimi",
    name: "Web sitesi tasarımı",
    desc: "Mobil uyumlu, çok dilli ve SEO altyapısı hazır kurumsal siteler; tasarımdan yayına tek ekipten.",
  },
  {
    slug: "sosyal-medya-yonetimi",
    name: "Sosyal medya yönetimi",
    desc: "İçerik planı, post ve story tasarımları, Reels ve aylık raporlama ile düzenli bir profil.",
  },
  {
    slug: "meta-reklam-yonetimi",
    name: "Meta reklam yönetimi",
    desc: "Instagram ve Facebook reklamlarıyla doğru kitleye, ölçülebilir sonuçlarla ulaşın.",
  },
  {
    slug: "grafik-tasarim",
    name: "Grafik tasarım",
    desc: "Logodan kurumsal kimliğe, her temas noktasında aynı dili konuşan tasarımlar.",
  },
];

const WRAP = "mx-auto max-w-[1100px]";
const H2 = "mt-3 text-[30px] font-semibold leading-[1.1] tracking-[-0.035em] text-[#1a1a1a] md:text-[38px]";
const EYEBROW = "text-[14px] text-[#6b6b6b]";


function CheckList({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="space-y-3 text-[15px]">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3">
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
              dark ? "bg-white text-[#0c0c0d]" : "bg-[#1a1a1a] text-white"
            }`}
          >
            <Check size={12} strokeWidth={2.5} />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export default function HizmetSablonu({ data }: { data: ServiceData }) {

  return (
    <>
      {/* 1) Görselli özellik blokları; ilk blok sayfanın ana başlığını taşır */}
      <section className="px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-36">
        <div className={`${WRAP} space-y-20 md:space-y-28`}>
          {data.features.map((f, i) => {
            const Heading = i === 0 ? "h1" : "h2";
            return (
              <div key={f.title} className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
                <div className={`min-w-0 ${i % 2 ? "md:order-2" : ""} ${f.fill ? "md:self-stretch" : ""}`}>{f.visual}</div>
                <div className={`min-w-0 ${i % 2 ? "md:order-1" : ""}`}>
                  <p className={EYEBROW}>{f.eyebrow}</p>
                  <Heading
                    className={`mt-3 font-semibold tracking-[-0.035em] text-[#1a1a1a] ${
                      i === 0 ? "text-[34px] leading-[1.08] md:text-[44px]" : "text-[30px] leading-[1.1] md:text-[38px]"
                    }`}
                  >
                    {f.title}
                  </Heading>
                  <p className="mt-5 text-[17px] leading-[1.6] text-[#4a4a4a]">{f.desc}</p>
                  <div className="mt-6 text-[#1a1a1a]">
                    <CheckList items={f.bullets} />
                  </div>
                  {f.cta && (
                    <Link
                      href="/#tanisma"
                      className="group mt-8 inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] px-4 py-2.5 text-[14px] text-[#1a1a1a] transition-colors hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white"
                    >
                      Bunu konuşalım
                      <ArrowRight size={15} strokeWidth={1.75} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2) Sonuç */}
      <section className="px-5 pb-20 md:px-10 md:pb-28">
        <div className={WRAP}>
          <p className={EYEBROW}>Kazanımlar</p>
          <h2 className={`${H2} max-w-[560px]`}>İşletmenize sağladığı katkılar</h2>
          <SonucKartlari items={data.results} slug={data.slug} />
        </div>
      </section>

      {/* 3) Koyu vitrin / uygulamada */}
      {data.showcase}

      {/* 8) Sorular: ana sayfadaki SSS ile aynı yapı */}
      <SssIletisim faqs={data.faqs} jsonLd={false} tanismaHref="/#tanisma" sectionId="sss" />

      {/* 9) Kapanış: marka mavisinden koyu laciverte geçişli kutu */}
      <section className="px-5 pb-24 md:px-10 md:pb-32">
        <div
          className={`${WRAP} flex flex-col gap-8 overflow-hidden rounded-[28px] px-7 py-10 text-white md:flex-row md:items-end md:justify-between md:px-14 md:py-16`}
          style={{ background: "radial-gradient(120% 140% at 10% 0%, #3d63ff 0%, #1638c9 22%, #0b1f73 48%, #060c2a 78%, #05070f 100%)" }}
        >
          <div>
            <p className="text-[14px] text-white/65">Birlikte başlayalım</p>
            <h2 className="mt-3 max-w-[560px] text-[30px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[42px]">{data.cta.title}</h2>
            <p className="mt-4 max-w-[500px] text-[16px] leading-[1.6] text-white/75">{data.cta.desc}</p>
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

/* Koyu "Uygulamada" bölümünün ortak çerçevesi */
export function DarkShowcase({
  eyebrow,
  title,
  desc,
  note,
  children,
  id,
  modern = false,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  note?: string;
  children: ReactNode;
  id: string;
  /* Web vitrini gibi: gri dokulu zemin ve ortalı başlık */
  modern?: boolean;
}) {
  if (modern) {
    return (
      <section aria-labelledby={id} className="bg-white px-3 py-6 lg:py-10">
        <div className="relative isolate overflow-hidden rounded-[32px] bg-[#1a1a1a] px-5 py-16 text-white sm:px-8 lg:py-24 xl:rounded-[44px]">
          <Zemin n={id} />
          <div className={WRAP}>
            <div className="mx-auto max-w-[640px] text-center">
              <p className="text-[14px] text-white/65">{eyebrow}</p>
              <h2 id={id} className="mt-3 text-[32px] font-medium leading-[1.08] tracking-[-0.03em] lg:text-[44px]">
                {title}
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-white/75">{desc}</p>
            </div>
            <div className="mt-12">{children}</div>
            {note && <p className="mt-6 text-center text-[13px] text-white/50">{note}</p>}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby={id} className="bg-white px-3 py-6 lg:py-10">
      <div className="relative isolate overflow-hidden rounded-[32px] bg-[#0c0c0d] px-5 py-16 text-white sm:px-8 lg:py-24 xl:rounded-[44px]">
        <span aria-hidden className="pointer-events-none absolute -left-40 top-20 -z-10 h-[480px] w-[480px] rounded-full bg-[#093efe] opacity-20 blur-[140px]" />
        <div className={WRAP}>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
            <div>
              <p className="text-[14px] text-[#8ea8ff]">{eyebrow}</p>
              <h2 id={id} className="mt-3 max-w-[560px] text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] lg:text-[44px]">
                {title}
              </h2>
            </div>
            <p className="max-w-md text-[17px] leading-relaxed text-white/70">{desc}</p>
          </div>
          <div className="mt-12">{children}</div>
          {note && <p className="mt-6 text-[13px] text-white/45">{note}</p>}
        </div>
      </div>
    </section>
  );
}

/* Özellik bloklarında kullanılan görsel kutusu */
export function PhotoVisual({ src, alt, fill = false, note }: { src: string; alt: string; fill?: boolean; note?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[24px] bg-[#f4f4f5] ${fill ? "md:h-full" : ""}`}>
      {/* fill: masaüstünde yazı sütununun yüksekliğini alır, görsel satırı uzatmaz */}
      <img src={src} alt={alt} className={`aspect-[4/3] w-full object-cover ${fill ? "md:absolute md:inset-0 md:aspect-auto md:h-full" : ""}`} />
      {note && (
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] text-[#1a1a1a]/70 backdrop-blur-sm">{note}</span>
      )}
    </div>
  );
}
