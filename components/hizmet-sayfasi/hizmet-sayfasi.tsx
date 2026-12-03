import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HizmetSablonu, { faqJsonLd, type ServiceData } from "./sablon";

/* Hizmet detay sayfalarının ortak sarmalayıcısı: header, şablon, footer ve SSS verisi. */
export default function HizmetSayfasi({ data }: { data: ServiceData }) {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1a1a1a] selection:bg-[#093efe] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(data.faqs)) }}
      />
      <Header />
      <main>
        <HizmetSablonu data={data} />
      </main>
      <Footer />
    </div>
  );
}
