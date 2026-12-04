import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HizmetSablonu, { faqJsonLd } from "./sablon";
import { hizmetVerisi } from "./veriler";
import { getAyarlar, getHizmetMetni } from "@/lib/site-icerik";

/* Hizmet detay sayfalarının ortak sarmalayıcısı: header, şablon, footer ve SSS verisi.
   Metinler admin panelinden (yoksa koddaki varsayılandan), görseller koddan gelir. */
export default async function HizmetSayfasi({ slug }: { slug: string }) {
  const [metin, ayarlar] = await Promise.all([getHizmetMetni(slug), getAyarlar()]);
  const data = hizmetVerisi(metin);
  return (
    <div className="min-h-screen bg-white font-sans text-[#1a1a1a] selection:bg-[#093efe] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(data.faqs)) }}
      />
      <Header />
      <main>
        <HizmetSablonu data={data} email={ayarlar.email} />
      </main>
      <Footer />
    </div>
  );
}
