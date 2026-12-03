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

// Son blog yazıları 5 dakikada bir yenilenir.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Cael Digital | Web Tasarım, Sosyal Medya ve Reklam Yönetimi",
  description:
    "Cael Digital; web site kurulumu, sosyal medya yönetimi ve reklam yönetimi hizmetleriyle markanızı dijitalde büyüten dijital ajans.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div className="bg-white min-h-screen text-[#1a1a1a] font-sans selection:bg-[#093efe] selection:text-white">
      <Header />
      
      <main>
        <Hero />
        <Manifesto />
        <HizmetVitrini />
        
        <Calismalar />
        
        <SssIletisim />
        <TanismaTakvimi />
        <SonRehberler />
      </main>

      <Footer />
    </div>
  );
}