import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HakkimizdaSayfasi from "@/components/hakkimizda/hakkimizda-sayfasi";
import type { Metadata } from "next";
import { getLogolar } from "@/lib/site-icerik";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Cael Digital, İzmir merkezli bir dijital ajans. Web sitesi, sosyal medya, Meta reklamları ve grafik tasarımı tek ekipten, aynı marka diliyle yürütüyoruz.",
  alternates: {
    canonical: "/hakkimizda",
  },
};

export default async function AboutPage() {
  const logolar = await getLogolar();
  return (
    <div className="min-h-screen bg-white font-sans text-[#1a1a1a] selection:bg-[#093efe] selection:text-white">
      <Header />
      <main>
        <HakkimizdaSayfasi logolar={logolar} />
      </main>
      <Footer />
    </div>
  );
}
