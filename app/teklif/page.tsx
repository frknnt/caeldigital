import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Mail, Phone } from "lucide-react";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import TeklifFormu from "@/components/teklif/teklif-formu";
import { getAyarlar } from "@/lib/site-icerik";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Teklif Alın",
  description:
    "Web sitesi, sosyal medya, Meta reklam ve grafik tasarım ihtiyaçlarınızı paylaşın; size özel teklifimizi hazırlayalım.",
  alternates: { canonical: "/teklif" },
};

const adimlar = [
  { baslik: "Talebinizi inceliyoruz", metin: "Formdaki bilgilerle ihtiyacınızı ve hedeflerinizi anlıyoruz." },
  { baslik: "Kısa bir görüşme yapıyoruz", metin: "Eksik kalan noktaları telefonda birlikte netleştiriyoruz." },
  { baslik: "Teklifinizi gönderiyoruz", metin: "Kapsamı, takvimi ve ücreti açıkça yazılı olarak iletiyoruz." },
];

export default async function TeklifSayfasi() {
  const ayarlar = await getAyarlar();
  const telefonLink = `tel:${ayarlar.phone.replace(/[^\d+]/g, "")}`;

  return (
    <div className="min-h-screen bg-white font-sans text-[#1a1a1a] selection:bg-[#093efe] selection:text-white">
      <Header />

      <main className="px-5 pb-24 pt-28 md:px-10 md:pb-32 md:pt-32">
        <div className="mx-auto max-w-[1200px]">
          <nav aria-label="Sayfa yolu" className="text-[13px] text-[#6b6b6b]">
            <ol className="flex flex-wrap items-center gap-1">
              <li className="inline-flex items-center gap-1">
                <Link href="/" className="transition-colors hover:text-[#1a1a1a]">
                  Ana sayfa
                </Link>
                <ChevronRight size={13} strokeWidth={1.5} aria-hidden />
              </li>
              <li aria-current="page">Teklif alın</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-0">
            {/* Sol üst: başlık ve kısa açıklama */}
            <div className="lg:col-start-1 lg:row-start-1">
              <p className="text-[14px] text-[#6b6b6b]">Teklif alın</p>
              <h1 className="mt-4 text-[34px] font-normal leading-[1.08] tracking-[-0.04em] md:text-[52px]">
                Projenizi anlatın, size özel teklif hazırlayalım.
              </h1>
              <p className="mt-5 max-w-[440px] text-[16px] leading-relaxed text-[#6b6b6b]">
                İhtiyacınızı birkaç adımda seçin. Talebinizi inceleyip sizinle iletişime geçiyoruz.
              </p>
            </div>

            {/* Sağ: form (mobilde başlığın hemen altında) */}
            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <TeklifFormu />
            </div>

            {/* Sol alt: süreç ve iletişim */}
            <div className="lg:col-start-1 lg:row-start-2 lg:pt-14">
              <p className="text-[14px] text-[#6b6b6b]">Sonrasında</p>
              <ol className="mt-4 border-t border-[#ebebeb]">
                {adimlar.map((adim, i) => (
                  <li key={adim.baslik} className="flex gap-5 border-b border-[#ebebeb] py-5">
                    <span className="w-6 shrink-0 pt-px text-[13px] tabular-nums text-[#9a9a9a]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[15px] tracking-[-0.01em]">{adim.baslik}</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-[#6b6b6b]">{adim.metin}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-col gap-3 text-[14px] text-[#6b6b6b]">
                <a href={telefonLink} className="inline-flex w-max items-center gap-2.5 transition-colors hover:text-[#1a1a1a]">
                  <Phone size={15} strokeWidth={1.5} aria-hidden />
                  {ayarlar.phone}
                </a>
                <a href={`mailto:${ayarlar.email}`} className="inline-flex w-max items-center gap-2.5 transition-colors hover:text-[#1a1a1a]">
                  <Mail size={15} strokeWidth={1.5} aria-hidden />
                  {ayarlar.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
