/* Sitenin panelden düzenlenen verilerinin kodda kalan varsayılanları.
   Supabase tabloları (supabase-admin-panel.sql) henüz kurulmadıysa ya da okunamazsa site bunları gösterir.
   SQL dosyasındaki ilk kayıtlar da bu değerlerle aynıdır. */

export type Proje = {
  id: string;
  name: string;
  sector: string;
  home_sector: string;
  description: string;
  services: string[];
  image_url: string;
  image_alt: string;
  card_type: "site" | "logo";
  site_url: string | null;
  home_label: string;
  show_on_home: boolean;
  is_published: boolean;
  sort_order: number;
};

export type MusteriLogosu = {
  id: string;
  name: string;
  logo_url: string;
  logo_color_url: string;
  hero_height: number;
  about_height: number;
  is_published: boolean;
  sort_order: number;
};

export type Sss = {
  id: string;
  question: string;
  answer: string;
  is_published: boolean;
  sort_order: number;
};

export type SiteAyarlari = {
  email: string;
  phone: string;
  location: string;
  instagram_url: string;
  facebook_url: string;
};

/* Projelerde seçilebilen hizmet etiketleri ve ilgili hizmet sayfaları */
export const PROJE_HIZMETLERI: Record<string, string> = {
  "Web sitesi": "/hizmetlerimiz/web-sitesi-tasarimi",
  "UI tasarımı": "/hizmetlerimiz/web-sitesi-tasarimi",
  "Katalog tasarımı": "/hizmetlerimiz/grafik-tasarim",
  "Grafik tasarım": "/hizmetlerimiz/grafik-tasarim",
  "Sosyal medya yönetimi": "/hizmetlerimiz/sosyal-medya-yonetimi",
  "Meta reklam yönetimi": "/hizmetlerimiz/meta-reklam-yonetimi",
};

/* Etiketin (büyük/küçük harf fark etmeksizin) hizmet sayfası */
export function hizmetSayfasi(etiket: string | undefined): string | undefined {
  if (!etiket) return undefined;
  const aranan = etiket.toLocaleLowerCase("tr");
  const anahtar = Object.keys(PROJE_HIZMETLERI).find((k) => k.toLocaleLowerCase("tr") === aranan);
  return anahtar ? PROJE_HIZMETLERI[anahtar] : undefined;
}

/* Site adresinden "ornek.com" biçiminde alan adı */
export function alanAdi(url: string | null | undefined): string | undefined {
  if (!url) return undefined;
  return url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
}

export const VARSAYILAN_PROJELER: Proje[] = [
  {
    id: "harmony",
    name: "Harmony Balaton Villa",
    sector: "Konaklama, Macaristan",
    home_sector: "Konaklama",
    description: "Dört dilde yayın yapan, müsaitlik sorgulayıp rezervasyon talebi alan bir villa sitesi.",
    services: ["Web sitesi"],
    image_url: "/web-tasarim/harmony-vitrin.webp",
    image_alt: "Harmony Balaton Villa web sitesi dizüstü bilgisayar ekranında",
    card_type: "site",
    site_url: "https://harmonybalatonvilla.com",
    home_label: "Web Sitesi",
    show_on_home: true,
    is_published: true,
    sort_order: 1,
  },
  {
    id: "rdb",
    name: "Red Design Building",
    sector: "Ticari mekân tasarımı, İzmir",
    home_sector: "Ticari Mekân Tasarımı",
    description: "Kafe ve ticari mekân projelerini sergileyen, proje görüşmesine yönlendiren marka sitesinin arayüzünü tasarlayıp siteyi hayata geçirdik.",
    services: ["UI tasarımı", "Web sitesi"],
    image_url: "/web-tasarim/rdb-ui-kart.webp",
    image_alt: "Red Design Building web sitesi arayüzü",
    card_type: "site",
    site_url: "https://rdb.caeldigital.com",
    home_label: "Web Sitesi",
    show_on_home: false,
    is_published: true,
    sort_order: 2,
  },
  {
    id: "ascw",
    name: "Akdoğan Sürücü Kursu",
    sector: "Sürücü kursu, Buca",
    home_sector: "Sürücü Kursu",
    description: "Ehliyet sınıflarını ve eğitim sürecini anlatan, ön kayda yönlendiren bir kurum sitesi.",
    services: ["Web sitesi"],
    image_url: "/web-tasarim/ascw-vitrin.webp",
    image_alt: "Akdoğan Sürücü Kursu web sitesi dizüstü bilgisayar ekranında",
    card_type: "site",
    site_url: "https://ascw.caeldigital.com",
    home_label: "Web Sitesi",
    show_on_home: true,
    is_published: true,
    sort_order: 3,
  },
  {
    id: "mito",
    name: "Mito Gusto",
    sector: "Pasta ve Tatlı Ürünleri",
    home_sector: "Pasta & Tatlı",
    description: "Kullanıcı dostu arayüz ve güçlü görsel dil ile Mitogusto’nun dijital marka deneyimi güçlendirildi.",
    services: ["Web sitesi", "Katalog tasarımı"],
    image_url: "/web-tasarim/mito-vitrin-tam.webp",
    image_alt: "Mito Gusto web sitesi dizüstü bilgisayar ekranında",
    card_type: "site",
    site_url: "https://mitogusto.com.tr",
    home_label: "Web Sitesi",
    show_on_home: true,
    is_published: true,
    sort_order: 4,
  },
  {
    id: "asdem",
    name: "AS-DEM",
    sector: "Endüstriyel Mutfak Cihazları",
    home_sector: "Endüstriyel Mutfak",
    description: "Modern, mobil uyumlu ve kurumsal bir web sitesiyle Asdem’in dijitalde daha profesyonel görünmesi sağlandı.",
    services: ["Web sitesi", "Katalog tasarımı"],
    image_url: "/web-tasarim/asdem-katalog-kart.webp",
    image_alt: "AS-DEM endüstriyel mutfak cihazları kataloğunun ön ve arka kapağı",
    card_type: "site",
    site_url: null,
    home_label: "Katalog Tasarımı",
    show_on_home: true,
    is_published: true,
    sort_order: 5,
  },
  {
    id: "fistik",
    name: "Fıstık Besi&Tarım",
    sector: "Besi&Tarım",
    home_sector: "Besi & Tarım",
    description: "Doğal üretim kimliğini modern, sade ve güven veren bir kurumsal tasarım diliyle yansıtan kartvizit çalışması hazırlandı.",
    services: ["Grafik tasarım"],
    image_url: "/web-tasarim/fistik-kartvizit-kart.webp",
    image_alt: "Fıstık Besi&Tarım kartvizit tasarımı",
    card_type: "site",
    site_url: null,
    home_label: "Grafik Tasarım",
    show_on_home: false,
    is_published: true,
    sort_order: 6,
  },
];

export const VARSAYILAN_LOGOLAR: MusteriLogosu[] = [
  { id: "harmony", name: "Harmony Balaton Villa", logo_url: "/musteriler/harmony.png", logo_color_url: "/musteriler/renkli/harmony.png", hero_height: 30, about_height: 26, is_published: true, sort_order: 1 },
  { id: "akdogan", name: "Akdoğan Sürücü Kursu", logo_url: "/musteriler/akdogan.png", logo_color_url: "/musteriler/renkli/akdogan.png", hero_height: 40, about_height: 44, is_published: true, sort_order: 2 },
  { id: "mito", name: "Mito Gusto", logo_url: "/musteriler/mito-gusto.png", logo_color_url: "/musteriler/renkli/mito-gusto.png", hero_height: 38, about_height: 34, is_published: true, sort_order: 3 },
  { id: "asdem", name: "AS-DEM", logo_url: "/musteriler/asdem.png", logo_color_url: "/musteriler/renkli/asdem.png", hero_height: 34, about_height: 38, is_published: true, sort_order: 4 },
  { id: "rdb", name: "Red Design Building", logo_url: "/musteriler/red-design-building.png", logo_color_url: "/musteriler/renkli/red-design-building.png", hero_height: 30, about_height: 28, is_published: true, sort_order: 5 },
  { id: "fistik", name: "Fıstık Besi&Tarım", logo_url: "/musteriler/fistik-besitarim.png", logo_color_url: "/musteriler/renkli/fistik-besitarim.png", hero_height: 36, about_height: 38, is_published: true, sort_order: 6 },
];

/* Soru metnindeki ilk satır koyu, ikinci satır gri görünür */
export const VARSAYILAN_SSS: Sss[] = [
  {
    id: "1",
    question: "Bir proje süreci\nnasıl ilerliyor?",
    answer: "Önce kısa bir tanışma görüşmesiyle markanızı ve hedeflerinizi dinliyoruz. Ardından kapsamı ve takvimi netleştiren bir teklif hazırlıyoruz; onayınızla tasarım, geliştirme ve yayın adımlarına geçiyoruz. Her aşamada sizden onay alarak ilerliyoruz.",
    is_published: true,
    sort_order: 1,
  },
  {
    id: "2",
    question: "Web sitem\nne kadar sürede hazır olur?",
    answer: "Süre, sayfa sayısına ve istenen özelliklere göre değişir. Tanışma görüşmesinden sonra size net bir takvim veriyoruz ve süreç boyunca nerede olduğumuzu düzenli olarak paylaşıyoruz.",
    is_published: true,
    sort_order: 2,
  },
  {
    id: "3",
    question: "Sosyal medya yönetimine\nneler dahil?",
    answer: "İçerik planlama, post ve story tasarımları, metin yazımı, paylaşım takvimi ve aylık raporlama. Profilinizin bütün görünümünü markanızın diliyle uyumlu hale getiriyoruz.",
    is_published: true,
    sort_order: 3,
  },
  {
    id: "4",
    question: "Meta reklam bütçesini\nkim yönetiyor?",
    answer: "Reklam bütçesi sizin hesabınızdan harcanır; biz hedef kitleyi, kreatifleri ve bütçe dağılımını yönetiyoruz. Sonuçları düzenli olarak raporluyor, performansa göre kampanyaları optimize ediyoruz.",
    is_published: true,
    sort_order: 4,
  },
  {
    id: "5",
    question: "İşten memnun kalmazsam\nne oluyor?",
    answer: "Her teslimden önce sizin onayınızı alıyoruz ve geri bildirimlerinize göre revizyon yapıyoruz. Amacımız, ortaya çıkan işin markanızı gerçekten temsil etmesi.",
    is_published: true,
    sort_order: 5,
  },
  {
    id: "6",
    question: "Sadece tek bir hizmet\nalabilir miyim?",
    answer: "Elbette. Web sitesi, sosyal medya, reklam veya grafik tasarım hizmetlerimizi ayrı ayrı da alabilirsiniz. Birlikte alındığında ise tüm kanallarda aynı dil ve aynı özenle ilerliyoruz.",
    is_published: true,
    sort_order: 6,
  },
];

export const VARSAYILAN_AYARLAR: SiteAyarlari = {
  email: "destek@caeldigital.com",
  phone: "+90 544 633 43 57",
  location: "Türkiye, İzmir",
  instagram_url: "https://instagram.com/caeldigitalcom",
  facebook_url: "https://www.facebook.com/profile.php?id=61574537097317",
};

/* "+90 544 633 43 57" → "tel:+905446334357" */
export function telLinki(telefon: string): string {
  return `tel:${telefon.replace(/[^\d+]/g, "")}`;
}
