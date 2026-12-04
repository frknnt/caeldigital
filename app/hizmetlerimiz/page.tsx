import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ServicesHero from "@/components/hizmetlerimiz/services-hero";
import ServicesAccordion from "@/components/hizmetlerimiz/service-details";
import ServicesContact from "@/components/hizmetlerimiz/services-contact";
import { Metadata } from "next";
import { getAyarlar } from "@/lib/site-icerik";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description:
    "Web site kurulumu, sosyal medya yönetimi ve reklam yönetimi hizmetlerimizi inceleyin.",
  alternates: {
    canonical: "/hizmetlerimiz",
  },
};

export default async function ServicesPage() {
  const ayarlar = await getAyarlar();
  return (
    <div className="bg-[#f8f9fa] min-h-screen text-gray-900 font-sans selection:bg-[#093efe] selection:text-white">
      <Header />
      
      <main>
        {/* 1. Sayfanın en üstündeki devasa başlık alanı */}
        <ServicesHero />
        
        {/* 2. DÜZELTME 2: Az önce oluşturduğumuz Dünya Haritası ve Vizyon/Misyon bileşeni */}
        <ServicesAccordion />
        
        {/* 3. İletişim Formu (Contact) alanı */}
        <ServicesContact email={ayarlar.email} />
      </main>

      <Footer />
    </div>
  );
}