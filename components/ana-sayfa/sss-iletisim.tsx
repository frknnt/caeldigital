"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Mail, Plus } from "lucide-react";

/* Sorular soldan sağa koyudan griye açılır. */
type Soru = { q: string | string[]; a: string };

const FAQS: Soru[] = [
  {
    q: ["Bir proje süreci", "nasıl ilerliyor?"],
    a: "Önce kısa bir tanışma görüşmesiyle markanızı ve hedeflerinizi dinliyoruz. Ardından kapsamı ve takvimi netleştiren bir teklif hazırlıyoruz; onayınızla tasarım, geliştirme ve yayın adımlarına geçiyoruz. Her aşamada sizden onay alarak ilerliyoruz.",
  },
  {
    q: ["Web sitem", "ne kadar sürede hazır olur?"],
    a: "Süre, sayfa sayısına ve istenen özelliklere göre değişir. Tanışma görüşmesinden sonra size net bir takvim veriyoruz ve süreç boyunca nerede olduğumuzu düzenli olarak paylaşıyoruz.",
  },
  {
    q: ["Sosyal medya yönetimine", "neler dahil?"],
    a: "İçerik planlama, post ve story tasarımları, metin yazımı, paylaşım takvimi ve aylık raporlama. Profilinizin bütün görünümünü markanızın diliyle uyumlu hale getiriyoruz.",
  },
  {
    q: ["Meta reklam bütçesini", "kim yönetiyor?"],
    a: "Reklam bütçesi sizin hesabınızdan harcanır; biz hedef kitleyi, kreatifleri ve bütçe dağılımını yönetiyoruz. Sonuçları düzenli olarak raporluyor, performansa göre kampanyaları optimize ediyoruz.",
  },
  {
    q: ["İşten memnun kalmazsam", "ne oluyor?"],
    a: "Her teslimden önce sizin onayınızı alıyoruz ve geri bildirimlerinize göre revizyon yapıyoruz. Amacımız, ortaya çıkan işin markanızı gerçekten temsil etmesi.",
  },
  {
    q: ["Sadece tek bir hizmet", "alabilir miyim?"],
    a: "Elbette. Web sitesi, sosyal medya, reklam veya grafik tasarım hizmetlerimizi ayrı ayrı da alabilirsiniz. Birlikte alındığında ise tüm kanallarda aynı dil ve aynı özenle ilerliyoruz.",
  },
];

const EMAIL = "destek@caeldigital.com";

/* Hizmet sayfaları kendi sorularını verir; JSON-LD orada ayrıca basıldığı için kapatılabilir. */
export default function SssIletisim({
  faqs = FAQS,
  jsonLd: withJsonLd = true,
  tanismaHref = "#tanisma",
  sectionId = "iletisim",
}: {
  faqs?: Soru[];
  jsonLd?: boolean;
  tanismaHref?: string;
  sectionId?: string;
} = {}) {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: [f.q].flat().join(" "),
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section
      id={sectionId}
      aria-labelledby="sss-baslik"
      className="bg-white px-5 py-20 text-[#1a1a1a] md:px-10 md:py-28"
    >
      {withJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      <div className="mx-auto grid max-w-[1100px] gap-14 lg:grid-cols-[minmax(0,370px)_minmax(0,1fr)] lg:items-start lg:gap-28">
        {/* Sol: tanışma görüşmesi kartı */}
        <div className="relative overflow-hidden rounded-[28px] bg-[#d4d4d4] p-8 shadow-[inset_0_0_28px_6px_rgba(255,255,255,0.55),0_20px_40px_-24px_rgba(0,0,0,0.25)] lg:sticky lg:top-28">
          <span className="flex h-[46px] w-[46px] items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.08)]">
            <img src="/cael-ikon.webp" alt="" width={96} height={96} loading="lazy" className="h-7 w-7 object-contain" />
          </span>
          <h2 className="mt-5 text-[32px] font-medium leading-[1.1] tracking-[-0.045em] text-[#3a3a3a] md:text-[34px]">
            Bir tanışma{" "}
            <span className="text-[#3a3a3a]">görüşmesi yapalım</span>
          </h2>
          <p className="mt-5 text-[15px] leading-[1.45] tracking-[-0.01em] text-[#484848]">
            Markanızı tanıyalım, Cael Digital olarak nasıl yardımcı
            olabileceğimizi birlikte konuşalım.
          </p>
          <Link
            href={tanismaHref}
            className="group mt-7 inline-flex h-10 items-center gap-2 rounded-full bg-[#f7f7f7] px-[18px] text-[13px] font-medium text-[#1a1a1a] shadow-[0_6px_14px_-6px_rgba(0,0,0,0.18),inset_0_1px_0_#fff] transition-[transform,box-shadow] duration-300 hover:-translate-y-px hover:shadow-[0_10px_20px_-8px_rgba(0,0,0,0.25),inset_0_1px_0_#fff]"
          >
            Görüşme Planla
            <ArrowRight
              size={14}
              strokeWidth={2}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </Link>

          <a href={`mailto:${EMAIL}`} className="group mt-9 flex items-center gap-3">
            <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#f7f7f7] text-[#1a1a1a] shadow-[0_4px_10px_-4px_rgba(0,0,0,0.18),inset_0_1px_0_#fff]">
              <Mail size={14} strokeWidth={2} />
            </span>
            <span className="text-[11px] leading-[1.35]">
              <span className="block text-[#5c5c5c]">E-postayla yazmayı mı tercih edersiniz?</span>
              <span className="block font-medium">{EMAIL}</span>
            </span>
          </a>
        </div>

        {/* Sağ: sıkça sorulan sorular */}
        <div>
          <h2
            id="sss-baslik"
            className="text-[32px] font-medium leading-[1.05] tracking-[-0.045em] text-[#3a3a3a] md:text-[36px]"
          >
            Sıkça
            <span className="block text-[#a3a3a3]">sorulan sorular</span>
          </h2>

          <ul className="mt-10 border-b border-[#1a1a1a]/[0.08] md:mt-14">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              const btnId = `${baseId}-b${i}`;
              const panelId = `${baseId}-p${i}`;
              return (
                <li key={i} className="border-t border-[#1a1a1a]/[0.08]">
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-2.5 text-left text-[16px] leading-[1.35] tracking-[-0.02em] md:text-[17px]"
                    >
                      <span className="bg-[linear-gradient(90deg,#2a2a2a_0%,#2a2a2a_30%,#9a9a9a_75%,#a6a6a6_100%)] bg-clip-text text-transparent">
                        {[f.q].flat().join(" ")}
                      </span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_35%,#e6e6e6,#cfcfcf)] text-[#3a3a3a] shadow-[0_2px_4px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.7)] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                      >
                        <Plus size={16} strokeWidth={1.5} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <p className="max-w-[560px] pb-5 pr-10 text-[15px] leading-[1.55] text-[#8c8c8c]">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
