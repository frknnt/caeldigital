import Header from "../components/layout/header";
import Footer from "../components/layout/footer";
import Hero from "../components/ana-sayfa/hero";
import Manifesto from "../components/ana-sayfa/manifesto";
import HizmetVitrini from "../components/ana-sayfa/hizmet-vitrini";
import Calismalar from "../components/ana-sayfa/calismalar";
import SssIletisim from "../components/ana-sayfa/sss-iletisim";
import TanismaTakvimi from "../components/ana-sayfa/tanisma-takvimi";
import SonRehberler from "../components/ana-sayfa/son-rehberler";
import type { Metadata } from "next";
import { getAyarlar, getLogolar, getProjeler, getSss } from "@/lib/site-icerik";

// Son blog yazıları ve panelden gelen içerik 5 dakikada bir yenilenir (panelden kayıtta hemen).
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Cael Digital | Web Tasarım, Sosyal Medya ve Reklam Yönetimi",
  description:
    "Cael Digital; web site kurulumu, sosyal medya yönetimi ve reklam yönetimi hizmetleriyle markanızı dijitalde büyüten dijital ajans.",
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const [projeler, logolar, sss, ayarlar] = await Promise.all([getProjeler(), getLogolar(), getSss(), getAyarlar()]);

  return (
    <div className="bg-white min-h-screen text-[#1a1a1a] font-sans selection:bg-[#093efe] selection:text-white">
      <Header />
      
      <main>
        <Hero logolar={logolar} />
        <Manifesto />
        <HizmetVitrini />
        
        <Calismalar projeler={projeler} />
        
        <SssIletisim
          faqs={sss.map((s) => ({ q: s.question.split("\n"), a: s.answer }))}
          email={ayarlar.email}
        />
        <TanismaTakvimi />
        <SonRehberler />
      </main>

      <Footer />
    </div>
  );
}