import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni ve Çerez Politikası",
  description:
    "Cael Digital olarak kişisel verilerinizi 6698 sayılı KVKK kapsamında nasıl işlediğimizi ve çerez kullanımımızı açıklıyoruz.",
  alternates: {
    canonical: "/kvkk",
  },
};

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "1. Veri Sorumlusu",
    body: (
      <p>
        6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;)
        uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla Cael Digital
        (&quot;Cael Digital&quot;) tarafından aşağıda açıklanan kapsamda
        işlenmektedir. Bize destek@caeldigital.com adresinden veya +90 (544)
        633 43 57 numaralı telefondan ulaşabilirsiniz.
      </p>
    ),
  },
  {
    title: "2. İşlenen Kişisel Veriler",
    body: (
      <ul>
        <li>
          <strong>Kimlik ve iletişim bilgileri:</strong> İletişim formlarında
          paylaştığınız ad soyad ve telefon numarası.
        </li>
        <li>
          <strong>Talep bilgileri:</strong> Formda seçtiğiniz konu ve
          mesajınızın içeriği.
        </li>
        <li>
          <strong>İşlem güvenliği ve pazarlama verileri:</strong> Onay vermeniz
          halinde, Meta Pixel çerezleri aracılığıyla toplanan sayfa
          görüntüleme ve form gönderimi gibi site kullanım bilgileri.
        </li>
      </ul>
    ),
  },
  {
    title: "3. İşleme Amaçları",
    body: (
      <ul>
        <li>Talebinize dönüş yapılması ve teklif hazırlanması,</li>
        <li>Hizmetlerimize ilişkin iletişim süreçlerinin yürütülmesi,</li>
        <li>
          Onay vermeniz halinde reklam kampanyalarımızın performansının
          ölçülmesi,
        </li>
        <li>Hukuki yükümlülüklerimizin yerine getirilmesi.</li>
      </ul>
    ),
  },
  {
    title: "4. Hukuki Sebepler ve Toplama Yöntemi",
    body: (
      <p>
        Form verileriniz, internet sitemizdeki formlar aracılığıyla elektronik
        ortamda; KVKK m.5/2-c &quot;bir sözleşmenin kurulması veya ifasıyla
        doğrudan ilgili olması&quot; ve m.5/2-f &quot;meşru menfaat&quot;
        hukuki sebeplerine dayanılarak toplanır. Pazarlama ve analiz
        çerezleri ise yalnızca KVKK m.5/1 uyarınca açık rızanıza dayanılarak
        kullanılır.
      </p>
    ),
  },
  {
    title: "5. Aktarım",
    body: (
      <p>
        Kişisel verileriniz; altyapı hizmeti aldığımız barındırma ve veri
        tabanı sağlayıcılarıyla (ör. Supabase, Vercel) ve yalnızca çerezlere
        onay vermeniz halinde Meta Platforms Ireland Ltd. ile, yukarıdaki
        amaçlarla sınırlı olarak paylaşılabilir. Bu sağlayıcıların sunucuları
        yurt dışında bulunabileceğinden aktarım, KVKK m.9 kapsamında
        gerçekleştirilir. Ayrıca yasal zorunluluk halinde yetkili kamu kurum
        ve kuruluşlarıyla paylaşılabilir.
      </p>
    ),
  },
  {
    title: "6. Saklama Süresi",
    body: (
      <p>
        İletişim formu kayıtları, talebinizin sonuçlanmasından itibaren
        makul bir süre ve her halükarda ilgili mevzuatta öngörülen süreler
        boyunca saklanır; süre sonunda silinir, yok edilir veya anonim hale
        getirilir.
      </p>
    ),
  },
  {
    title: "7. Çerez Politikası",
    body: (
      <>
        <p>
          Sitemizin çalışması için zorunlu olan tercihler (ör. çerez
          onayınızın kaydı) tarayıcınızın yerel depolama alanında tutulur.
          Meta Pixel gibi pazarlama ve ölçüm çerezleri yalnızca çerez
          banner&apos;ında &quot;Kabul Et&quot; seçeneğini işaretlemeniz
          halinde çalışır.
        </p>
        <p>
          Verdiğiniz onayı geri almak için tarayıcınızın site verilerini
          temizleyebilirsiniz; bir sonraki ziyaretinizde tercihiniz yeniden
          sorulur.
        </p>
      </>
    ),
  },
  {
    title: "8. Haklarınız",
    body: (
      <>
        <p>KVKK m.11 uyarınca; kişisel verilerinizin</p>
        <ul>
          <li>işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme,</li>
          <li>
            işlenme amacını ve amacına uygun kullanılıp kullanılmadığını
            öğrenme,
          </li>
          <li>aktarıldığı üçüncü kişileri bilme,</li>
          <li>eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
          <li>silinmesini veya yok edilmesini isteme,</li>
          <li>
            otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuca
            itiraz etme,
          </li>
          <li>
            kanuna aykırı işlenmesi sebebiyle zarara uğramanız halinde
            zararın giderilmesini talep etme
          </li>
        </ul>
        <p>
          haklarına sahipsiniz. Taleplerinizi destek@caeldigital.com adresine
          iletebilirsiniz; başvurunuz en geç 30 gün içinde ücretsiz olarak
          sonuçlandırılır.
        </p>
      </>
    ),
  },
];

export default function KvkkPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans text-gray-900 selection:bg-[#093efe] selection:text-white">
      <Header />

      <main className="px-5 pb-24 pt-40 sm:px-8 md:pt-44">
        <article className="mx-auto max-w-[860px] rounded-[28px] border border-zinc-200 bg-white p-7 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:p-12">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-[#093efe]">
            Yasal Bilgilendirme
          </p>
          <h1 className="text-[34px] font-black leading-tight tracking-[-0.04em] text-[#08080c] sm:text-[44px]">
            KVKK Aydınlatma Metni ve Çerez Politikası
          </h1>

          <div className="mt-10 space-y-10">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-4 text-[22px] font-black tracking-[-0.02em] text-[#08080c]">
                  {section.title}
                </h2>
                <div className="space-y-4 text-[16px] leading-7 text-zinc-700 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
                  {section.body}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
