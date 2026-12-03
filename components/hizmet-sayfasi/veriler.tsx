import type { ServiceData } from "./sablon";
import { PhotoVisual } from "./sablon";
import SiteVitrini from "./site-vitrini";
import KimlikSureci from "./kimlik-sureci";
import AsdemPanosu from "./asdem-panosu";
import SosyalKapsam from "./sosyal-kapsam";
import MetaRapor from "./meta-rapor";
import {
  BrandApplications,
  ContentCalendar,
  HarmonyLaptop,
  AkdoganBrowser,
  TargetingCard,
} from "./mockups";

/* ===================== Web sitesi tasarımı ===================== */
export const WEB: ServiceData = {
  slug: "web-sitesi-tasarimi",
  name: "Web sitesi tasarımı",
  features: [
    {
      eyebrow: "Kurumsal web sitesi",
      title: "Markanızı doğru temsil eden kurumsal web siteleri",
      desc: "Harmony Balaton Villa için geliştirdiğimiz site; İngilizce, Almanca, Macarca ve Türkçe olmak üzere dört dilde yayın yapmaktadır. Her projede tasarım, içerik ve kurulum süreçlerini tek ekip olarak yürütüyor, sitenizi hedef kitlenize uygun şekilde yapılandırıyoruz.",
      bullets: ["Tüm cihazlara uyumlu, özel tasarım", "Her dil için ayrı URL yapısı ve indeksleme", "Yayın öncesinde tamamlanan SEO altyapısı"],
      visual: <HarmonyLaptop />,
      fill: true,
    },
    {
      eyebrow: "Alan adından güncellemeye kadar",
      title: "Uçtan uca teknik yönetim",
      desc: "Alan adı tescili, sunucu kurulumu ve SSL sertifikası dahil tüm teknik süreçleri ekibimiz yürütür. Yayın sonrasında içerik güncellemeleri, yeni sayfa ve görsel eklemeleri için talebinizi iletmeniz yeterlidir.",
      bullets: ["Alan adı, sunucu ve SSL kurulumu", "Yayın sonrası içerik güncellemeleri", "Talep halinde içerik yönetim paneli"],
      visual: <AkdoganBrowser />,
    },
  ],
  results: [
    { title: "Dönüşüm odaklı yapı", desc: "Her sayfa; telefon araması, teklif formu, ön kayıt veya WhatsApp gibi net bir aksiyona yönlendirecek şekilde kurgulanır. Ziyaretçi size ulaşma yolunu her zaman görür." },
    { title: "Mobil öncelikli tasarım", desc: "Tasarım süreci mobil ekranlardan başlar ve masaüstüne uyarlanır. Görseller optimize edilerek mobil bağlantılarda da hızlı yükleme sağlanır." },
    { title: "Arama motoru uyumluluğu", desc: "Sayfa başlıkları, meta açıklamalar, site haritası ve yapılandırılmış veri, geliştirme sürecinin standart bir parçası olarak yayından önce hazırlanır." },
  ],
  showcase: <SiteVitrini />,
  packages: [
    {
      name: "Başlangıç",
      desc: "Faaliyet alanınızı açık ve etkili biçimde sunan, iletişim kanallarını öne çıkaran kurumsal bir site.",
      who: "Yeni kurulan işletmeler ve mevcut sitesini yenilemek isteyen firmalar",
      items: ["Sayfa planlaması ve içerik desteği", "Kurumsal kimliğinize uygun özel tasarım", "Mobil uyumlu ve hızlı altyapı", "İletişim formu, harita ve WhatsApp entegrasyonu", "Temel SEO ayarları ve KVKK uyumlu çerez yönetimi"],
    },
    {
      name: "Kapsamlı",
      desc: "Çok dilli yayın, rezervasyon veya başvuru süreçleri ve büyüyen içerik ihtiyacı olan kurumlar için tamamen özel geliştirilen bir site.",
      who: "Turizm, eğitim ve kurumsal hizmet sektöründeki işletmeler",
      items: ["Başlangıç paketinin tüm kapsamı", "Dil seçicili çok dilli yapı", "Rezervasyon, ön kayıt veya başvuru formları", "Blog ve içerik yönetim paneli", "Yayın sonrası bakım ve içerik güncellemeleri"],
      dark: true,
    },
  ],
  steps: [
    { t: "Ön görüşme", d: "İşletmenizi, hedef kitlenizi ve beklentilerinizi değerlendirir; proje kapsamını ve teslim takvimini yazılı olarak netleştiririz." },
    { t: "İçerik planlaması", d: "Site haritasını ve her sayfanın içeriğini planlar, metinleri sizinle birlikte hazırlarız." },
    { t: "Tasarım", d: "Ana sayfa ve örnek iç sayfalar mobil ve masaüstü için tasarlanır; onayınızın ardından tüm sayfalara uygulanır." },
    { t: "Geliştirme", d: "Site kodlanır ve önizleme bağlantısı paylaşılır; süreci eş zamanlı olarak takip edebilirsiniz." },
    { t: "Test ve yayın", d: "Cihaz uyumluluğu, formlar ve performans test edilir; alan adı bağlanarak site yayına alınır." },
  ],
  faqs: [
    { q: "Web sitelerini hangi altyapıyla geliştiriyorsunuz?", a: "Projelerimizin büyük bölümünü Next.js gibi modern bir altyapıyla, hazır tema kullanmadan özel olarak geliştiriyoruz. İçeriği sık güncellenecek sitelere içerik yönetim paneli entegre ediyoruz." },
    { q: "Site yayına alındıktan sonra içerikleri kendimiz düzenleyebilir miyiz?", a: "Talep etmeniz halinde blog yazılarını ve temel içerikleri düzenleyebileceğiniz bir yönetim paneli kuruyoruz. Dilerseniz güncellemeleri ekibimiz de üstlenebilir." },
    { q: "Yeni siteye geçişte arama motoru sıralamalarımız etkilenir mi?", a: "Geçiş öncesinde mevcut sitenizdeki adresleri tespit eder ve yeni sitedeki karşılıklarına yönlendiririz. Sayfa başlıkları ve açıklamaları da aktarılarak mevcut görünürlüğün korunması hedeflenir." },
    { q: "Siteler kaç dilde yayın yapabilir?", a: "İhtiyacınız olan dil sayısında. Harmony Balaton Villa'nın sitesi dört dilde yayındadır; her dil ayrı bir adres üzerinden arama motorlarına sunulmaktadır." },
    { q: "Yayın sonrasında destek sağlıyor musunuz?", a: "Evet. Yeni sayfa, duyuru veya görsel ekleme talepleriniz için ekibimizle iletişime geçmeniz yeterlidir." },
  ],
  cta: { title: "Web sitenizi birlikte planlayalım", desc: "30 dakikalık ön görüşmede ihtiyaçlarınızı değerlendirir, size uygun kapsamı ve proje planını birlikte belirleriz." },
};

/* ===================== Sosyal medya yönetimi ===================== */
export const SOSYAL: ServiceData = {
  slug: "sosyal-medya-yonetimi",
  name: "Sosyal medya yönetimi",
  features: [
    {
      eyebrow: "Instagram ve Facebook",
      title: "Planlı ve kurumsal kimliğinize uygun sosyal medya yönetimi",
      desc: "Her ay içerik planını birlikte belirliyor; gönderi, hikâye ve Reels içeriklerini ekibimizle hazırlıyoruz. Onayınızın ardından paylaşımlar planlanan tarih ve saatte yayınlanır.",
      bullets: ["Aylık içerik planlaması", "Kurumsal kimliğe uygun tasarım şablonları", "Metin yazımı, hashtag ve yayın planlaması"],
      visual: <PhotoVisual fill src="/sosyal-laptop-acik.webp" alt="Dizüstü bilgisayar ekranında Cael Digital Instagram profili ve paylaşım tasarımları" />,
      fill: true,
    },
    {
      eyebrow: "İçerik takvimi",
      title: "Önceden hazırlanan ve onayınızla yayınlanan içerikler",
      desc: "Kampanya dönemleri, sezonlar ve özel günler içerik takvimine önceden yerleştirilir. Tüm taslaklar yayından önce onayınıza sunulur; revizyon talepleriniz doğrultusunda son hâlini alır.",
      bullets: ["Gönderi, kaydırmalı, hikâye ve Reels dengesi", "Özel gün ve kampanya planlaması", "Taslak üzerinden onay ve revizyon"],
      visual: <ContentCalendar />,
    },
  ],
  results: [
    { title: "Tutarlı marka görünümü", desc: "Renk, tipografi ve görsel düzen tüm paylaşımlarda korunur; profiliniz bütünlüklü ve kurumsal bir görünüme kavuşur." },
    { title: "Özgün içerik üretimi", desc: "Her ay markanıza özel yeni tasarımlar ve kısa videolar hazırlanır; içerikler tekrara düşmez." },
    { title: "Düzenli raporlama", desc: "Ay sonunda içerik performansı, öne çıkan paylaşımlar ve bir sonraki ayın planı sade bir raporla sunulur." },
  ],
  showcase: <SosyalKapsam />,
  packages: [
    {
      name: "Sosyal medya yönetimi",
      desc: "Planlama, tasarım, video kurgusu, metin, yayın ve raporlamayı kapsayan bütünlüklü hesap yönetimi.",
      who: "Sosyal medyasını düzenli ve profesyonel biçimde yönetmek isteyen işletmeler",
      items: [
        "Aylık içerik takvimi",
        "Kurumsal kimliğe uygun gönderi ve hikâye tasarımları",
        "Reels ve kısa video kurgusu",
        "Gönderi metinleri ve hashtag planı",
        "Profil ve öne çıkanlar düzenlemesi",
        "Planlama ve yayın",
        "Aylık performans raporu",
        "Talep halinde Meta reklam yönetimi",
      ],
      dark: true,
    },
  ],
  steps: [
    { t: "Hesap analizi", d: "Mevcut paylaşımlarınızı, takipçi kitlenizi ve rakiplerinizi analiz ederek hedefleri ve iletişim dilini belirleriz." },
    { t: "İçerik stratejisi", d: "Paylaşım konularını ve formatlarını belirler, markanıza özel tasarım şablonları hazırlarız." },
    { t: "Planlama ve yayın", d: "Aylık takvim ve taslaklar onayınıza sunulur; onaylanan içerikler planlanarak yayınlanır." },
    { t: "Raporlama", d: "Ay sonunda sonuçları raporlar ve bir sonraki ayın planını elde edilen verilere göre güncelleriz." },
  ],
  faqs: [
    { q: "Paylaşımlar yayından önce onayımıza sunuluyor mu?", a: "Evet. Tüm içerikler yayından önce onayınıza sunulur; onaylanmayan hiçbir içerik yayınlanmaz." },
    { q: "Hangi platformlarda hizmet veriyorsunuz?", a: "Ağırlıklı olarak Instagram ve Facebook hesaplarını yönetiyoruz. Farklı platformlara yönelik ihtiyaçlarınızı ön görüşmede değerlendirebiliriz." },
    { q: "İçeriklerde kullanılan görseller nasıl sağlanıyor?", a: "Mevcut fotoğraf ve videolarınızı kurumsal kimliğinize uygun tasarımlara dönüştürüyoruz. Gerektiğinde grafik tasarım ve video kurgusuyla yeni içerik üretiyoruz." },
    { q: "Reklam bütçesi hizmet bedeline dahil mi?", a: "Hayır. Reklam bütçesi doğrudan sizin hesabınızdan Meta'ya ödenir; hizmet bedelimiz kampanyaların kurulumu ve yönetimini kapsar." },
    { q: "Performansı nasıl takip edebiliriz?", a: "Her ay erişim, etkileşim ve takipçi gelişimini içeren bir rapor paylaşıyor, sonraki ayın planını bu verilere göre şekillendiriyoruz." },
  ],
  cta: { title: "Sosyal medya planınızı birlikte oluşturalım", desc: "30 dakikalık ön görüşmede hesabınızı değerlendirir, size uygun içerik planını birlikte belirleriz." },
};

/* ===================== Meta reklam yönetimi ===================== */
export const META: ServiceData = {
  slug: "meta-reklam-yonetimi",
  name: "Meta reklam yönetimi",
  features: [
    {
      eyebrow: "Instagram ve Facebook reklamları",
      title: "Ölçülebilir sonuç odaklı reklam yönetimi",
      desc: "Kampanyalarınızı hedeflerinize göre yapılandırıyor, reklam görsellerini ve metinlerini hazırlıyor, performansı günlük olarak takip ediyoruz. Başarıyı; mesaj, form, web sitesi trafiği ve satış gibi somut sonuçlarla ölçüyoruz.",
      bullets: ["Hedefe uygun kampanya kurulumu", "Reklam görselleri ve metinleri", "Günlük takip ve bütçe optimizasyonu"],
      visual: <PhotoVisual fill src="/meta-laptop.webp" alt="Dizüstü bilgisayar ekranında örnek bir reklam kampanyası paneli" note="Görseldeki veriler örnek amaçlıdır" />,
      fill: true,
    },
    {
      eyebrow: "Hedefleme",
      title: "Doğru kitleye ulaşan reklamlar",
      desc: "Kitlenizi konum, yaş ve ilgi alanlarına göre oluşturur; web sitenizi ziyaret eden veya sizinle iletişime geçen kullanıcılara yeniden ulaşırız. Farklı reklam varyasyonlarını test ederek bütçeyi en iyi sonuç veren kampanyalara yönlendiririz.",
      bullets: ["Bölgesel ve ilgi alanı bazlı hedefleme", "Yeniden pazarlama kitleleri", "A/B testleriyle reklam karşılaştırması"],
      visual: <TargetingCard />,
    },
  ],
  results: [
    { title: "Verimli bütçe kullanımı", desc: "Performansı düşük reklamlar durdurulur, başarılı kampanyalara bütçe aktarılır; harcamalarınız şeffaf biçimde takip edilir." },
    { title: "Net hedefler", desc: "Kampanya amacı başlangıçta belirlenir; mesaj, form, satış veya arama gibi sonuçların birim maliyeti düzenli olarak izlenir." },
    { title: "Şeffaf raporlama", desc: "Harcama, elde edilen sonuçlar ve sonraki adımlar anlaşılır bir raporla düzenli olarak paylaşılır." },
  ],
  showcase: <MetaRapor />,
  packages: [
    {
      name: "Kampanya kurulumu",
      desc: "Lansman, sezon veya belirli bir kampanya için kurgulanan ve süresi boyunca takip edilen reklam yönetimi.",
      who: "İlk kez reklam verecek veya tek bir kampanya planlayan işletmeler",
      items: ["Hedef ve kitle analizi", "Reklam hesabı ve piksel kurulumu", "Reklam görselleri ve metinleri", "Kampanya süresince takip", "Kampanya sonu raporu"],
    },
    {
      name: "Sürekli yönetim",
      desc: "Reklamı düzenli bir müşteri kazanım kanalı olarak kullanmak isteyen işletmeler için aylık yönetim.",
      who: "Düzenli satış veya müşteri hedefi olan işletmeler",
      items: ["Kampanya kurulumunun tüm kapsamı", "Aylık reklam görseli yenileme", "Yeniden pazarlama ve benzer kitleler", "Haftalık optimizasyon", "Aylık performans raporu"],
      dark: true,
    },
  ],
  steps: [
    { t: "Hedef belirleme", d: "İşletmenizi, hedef kitlenizi ve kampanya beklentilerinizi değerlendirir; bütçeyi birlikte planlarız." },
    { t: "Kurulum", d: "Reklam hesabı, piksel ve hedef kitleler hazırlanır; kampanya hedefinize uygun şekilde yapılandırılır." },
    { t: "Reklam ve yayın", d: "Reklam görselleri ve metinleri onayınızla hazırlanır ve yayına alınır." },
    { t: "Takip ve raporlama", d: "Sonuçlar düzenli olarak izlenir, bütçe başarılı reklamlara aktarılır ve raporlanır." },
  ],
  faqs: [
    { q: "Reklam bütçesi size mi ödeniyor?", a: "Hayır. Reklam bütçesi doğrudan sizin reklam hesabınızdan Meta'ya ödenir; hizmet bedelimiz yalnızca kampanyaların kurulumu ve yönetimini kapsar." },
    { q: "Hangi bütçeyle başlamamız önerilir?", a: "Bütçe, hedeflerinize ve sektörünüze göre değişiklik gösterir. Ön görüşmede beklentilerinizi değerlendirerek uygun bir başlangıç bütçesi öneriyoruz." },
    { q: "Reklam görselleri tarafınızca mı hazırlanıyor?", a: "Evet. Reklam görselleri ve metinleri ekibimiz tarafından hazırlanır ve yayından önce onayınıza sunulur." },
    { q: "Sonuçlar ne zaman görülmeye başlanır?", a: "Kampanyalar yayına alındıktan kısa süre sonra ilk veriler oluşur. Meta'nın öğrenme süreci tamamlandıkça sonuçlar daha istikrarlı hâle gelir." },
    { q: "Raporlarda hangi veriler yer alıyor?", a: "Harcama, erişim ve tıklama verilerinin yanı sıra kampanya amacına göre mesaj, form veya satış sonuçları ve sonuç başına maliyet raporlanır." },
  ],
  cta: { title: "Reklam stratejinizi birlikte belirleyelim", desc: "30 dakikalık ön görüşmede hedeflerinizi ve bütçenizi değerlendirir, size uygun kampanya yapısını belirleriz." },
};

/* ===================== Grafik tasarım ===================== */
export const GRAFIK: ServiceData = {
  slug: "grafik-tasarim",
  name: "Grafik tasarım",
  features: [
    {
      eyebrow: "Kurumsal kimlik",
      title: "Markanızın görsel kimliğini birlikte oluşturalım",
      desc: "Logo, renk paleti ve yazı karakterlerinizi sizinle birlikte belirliyoruz. Bu unsurların kartvizit, sosyal medya, reklam ve web sitesinde nasıl kullanılacağını kurumsal kimlik kılavuzuyla teslim ediyoruz.",
      bullets: ["Logo ve kurumsal kimlik tasarımı", "Renk paleti ve tipografi seçimi", "Kullanım kılavuzu ve kaynak dosyalar"],
      visual: <AsdemPanosu />,
      fill: true,
    },
    {
      eyebrow: "Tüm iletişim kanalları",
      title: "Her mecrada tutarlı marka görünümü",
      desc: "Logo, renk ve tipografi tüm mecralarda aynı kurallarla uygulanır. Böylece markanız basılı materyallerden dijital kanallara kadar her temas noktasında kolayca tanınır.",
      bullets: ["Kartvizit, antetli kâğıt ve kırtasiye", "Sosyal medya gönderi ve hikâye şablonları", "Reklam ve kampanya görselleri"],
      visual: <BrandApplications />,
    },
  ],
  results: [
    { title: "Bütünlüklü logo sistemi", desc: "Ana logo, yatay ve dikey versiyonlar ile sembol; her biri kullanım alanına ve zemine göre ayrı olarak hazırlanır." },
    { title: "Kullanıma hazır şablonlar", desc: "Sosyal medya ve sunum şablonlarıyla ekibiniz yeni çalışmalarda kurumsal kimlikten ödün vermeden üretim yapabilir." },
    { title: "Baskı ve dijitale hazır dosyalar", desc: "Baskı ve dijital kullanım için gerekli tüm dosya formatları ve renk kodları eksiksiz olarak teslim edilir." },
  ],
  showcase: <KimlikSureci />,
  packages: [
    {
      name: "Temel kimlik",
      desc: "Yeni kurulan veya büyüyen markalar için kısa sürede kullanıma alınabilecek temel kurumsal kimlik.",
      who: "Yeni markalar ve logosunu yenilemek isteyen işletmeler",
      items: ["Logo tasarımı ve versiyonları", "Renk paleti ve yazı karakterleri", "Kartvizit tasarımı", "Sosyal medya profil görselleri", "Tüm formatlarda kaynak dosyalar"],
    },
    {
      name: "Kapsamlı kimlik",
      desc: "Markasını tüm mecralarda tutarlı biçimde kullanmak isteyen işletmeler için eksiksiz kurumsal kimlik.",
      who: "Kurumsal firmalar ve kimliğini yenileyen markalar",
      items: ["Temel kimlik paketinin tüm kapsamı", "Marka kullanım kılavuzu", "Kırtasiye setinin tamamı", "Sosyal medya ve sunum şablonları", "Reklam ve kampanya görselleri"],
      dark: true,
    },
  ],
  steps: [
    { t: "Ön görüşme", d: "İşletmenizi, hedef kitlenizi ve referans aldığınız markaları değerlendiririz." },
    { t: "Marka tanımı", d: "Tasarıma başlamadan önce markanın temsil ettiği değerleri ve iletmesi gereken algıyı netleştiririz." },
    { t: "Tasarım yönleri", d: "Sınırlı sayıda, özenle geliştirilmiş tasarım yönü sunar ve sizinle birlikte birini seçeriz." },
    { t: "Geliştirme", d: "Seçilen yön; logo, renk, tipografi ve uygulama örnekleriyle bütünlüklü bir kimliğe dönüştürülür." },
    { t: "Teslim", d: "Kaynak dosyalar, renk kodları ve kullanım kuralları eksiksiz olarak teslim edilir." },
  ],
  faqs: [
    { q: "Logo ve tasarım dosyalarının hakları kime ait olur?", a: "Teslimin ardından logo ve tüm tasarım dosyalarının hakları size aittir; kaynak dosyalar da teslim edilir." },
    { q: "Kaç revizyon hakkımız bulunuyor?", a: "Revizyon kapsamı teklifte açıkça belirtilir. Süreç boyunca geri bildirimleriniz doğrultusunda ilerliyoruz." },
    { q: "Mevcut logomuzu yenileyebilir misiniz?", a: "Evet. Bazı durumlarda sıfırdan bir kimlik yerine mevcut logonun sadeleştirilmesi ve tutarlı bir sisteme dönüştürülmesi yeterli olabilir; en doğru yaklaşımı birlikte değerlendiriyoruz." },
    { q: "Hangi dosya formatlarında teslim ediyorsunuz?", a: "Baskı ve dijital kullanım için AI, PDF, SVG ve PNG gibi tüm formatları renk kodlarıyla birlikte teslim ediyoruz." },
    { q: "Sosyal medya tasarımı da yapıyor musunuz?", a: "Evet. Kurumsal kimliğinize uygun gönderi ve hikâye şablonları hazırlıyor, talep halinde sosyal medya yönetimini de üstleniyoruz." },
  ],
  cta: { title: "Kurumsal kimliğinizi birlikte oluşturalım", desc: "30 dakikalık ön görüşmede markanızı değerlendirir, size uygun kimlik kapsamını birlikte belirleriz." },
};
