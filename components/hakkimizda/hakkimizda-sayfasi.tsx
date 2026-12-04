import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Ear,
  Eye,
  Handshake,
  Layers,
  LifeBuoy,
  Megaphone,
  MessagesSquare,
  Monitor,
  PenTool,
  TrendingUp,
} from "lucide-react";
import { SERVICES } from "@/components/hizmet-sayfasi/sablon";
import Manifesto from "@/components/ana-sayfa/manifesto";

/* Hakkımızda sayfası. Düzen: geniş giriş kutusu, ince çizgilerle ayrılan sakin bölümler,
   etiket solda / içerik sağda iki sütun ve gradyan kapanış.
   Görseller yalnız gerçek müşteri işlerinden; stok fotoğraf yok.
   Renkler: metin #0a0a0a, ikincil #5f5f5f, çizgi #ececec, yumuşak zemin #f5f5f5. */

const WRAP = "mx-auto max-w-[1100px]";
const RULE = "mx-auto max-w-[1200px] border-t border-[#ececec]";
const SEC = "px-5 py-20 md:px-10 md:py-28";
const ETIKET = "text-[15px] text-[#5f5f5f]";
const H2 = "text-[28px] font-medium leading-[1.15] tracking-[-0.03em] text-[#0a0a0a] md:text-[32px]";
const ICON = { size: 16, strokeWidth: 1.75 } as const;
const MARKA_GRADYANI = "radial-gradient(120% 140% at 10% 0%, #3d63ff 0%, #1638c9 22%, #0b1f73 48%, #060c2a 78%, #05070f 100%)";

/* Ne yapıyoruz: blog kapaklarındaki dört gradyan (lib: app/blog-kapak/[slug]/route.tsx TEMALAR).
   Oranlar kapak SVG'sindeki elips yarıçapları ve merkezleriyle aynı; koyu: metin beyaz mı */
const HIZMET_KARTI: Record<string, { ikon: typeof Monitor; zemin: string; koyu: boolean; baslik: [string, string]; metin: string }> = {
  "web-sitesi-tasarimi": {
    baslik: ["Web Sitesi", "Tasarımı"],
    metin: "Mobil uyumlu, hızlı ve SEO altyapısı hazır kurumsal siteler. Çok dilli yapı, içerik yönetimi ve yayın sonrası bakımla birlikte, tasarımdan yayına kadar her adımı tek ekip yürütür.",
    ikon: Monitor,
    koyu: true,
    zemin: "radial-gradient(120% 140% at 10% 0%, #3d63ff 0%, #1638c9 22%, #0b1f73 48%, #060c2a 78%, #05070f 100%)",
  },
  "sosyal-medya-yonetimi": {
    baslik: ["Sosyal Medya", "Yönetimi"],
    metin: "Aylık içerik planı, post ve story tasarımları, Reels kurgusu ve düzenli paylaşım takvimi. Her ayın sonunda neyin işe yaradığını gösteren anlaşılır bir raporla profilinizi birlikte büyütürüz.",
    ikon: MessagesSquare,
    koyu: true,
    zemin:
      "radial-gradient(50% 40% at 55% 78%, rgba(66,84,145,0.85), rgba(66,84,145,0) 100%), radial-gradient(80% 100% at 30% 12%, #7d8b9b 0%, #56637a 28%, #333d5a 62%, #222a44 100%) #222a44",
  },
  "meta-reklam-yonetimi": {
    baslik: ["Meta Reklam", "Yönetimi"],
    metin: "Instagram ve Facebook reklamlarında doğru hedef kitle, test edilen kreatifler ve takip edilen bütçe. Kampanyaları ölçerek iyileştirir, sonuçları düzenli raporlarla şeffaf biçimde paylaşırız.",
    ikon: Megaphone,
    koyu: false,
    zemin:
      "radial-gradient(45% 40% at 50% 62%, rgba(208,203,228,0.85), rgba(208,203,228,0) 100%), radial-gradient(50% 50% at 95% 95%, rgba(166,186,210,0.9), rgba(166,186,210,0) 100%), radial-gradient(90% 110% at 25% 12%, #e9eef4 0%, #dae1ea 40%, #c9d2de 100%) #c9d2de",
  },
  "grafik-tasarim": {
    baslik: ["Grafik", "Tasarım"],
    metin: "Logodan kurumsal kimliğe, kartvizitten katalog ve ambalaja kadar basılı ve dijital tasarımlar. Markanızın her temas noktasında aynı renk, aynı ton ve aynı dille görünmesini sağlarız.",
    ikon: PenTool,
    koyu: true,
    zemin: "radial-gradient(110% 130% at 100% 100%, #093efe 0%, #0a2bb0 20%, #0a1650 48%, #070a1f 75%, #05070f 100%)",
  },
};

const DEGERLER = [
  { ikon: Ear, t: "Önce dinliyoruz", d: "Markanın kime, ne söylemek istediğini anlamadan tek bir ekran çizmiyoruz." },
  { ikon: Layers, t: "Tek dil, her kanalda", d: "Site, sosyal medya, reklam ve basılı işler aynı renk, ton ve mesajla ilerliyor." },
  { ikon: TrendingUp, t: "Ölçerek karar veriyoruz", d: "Reklam, site ve içerik sonuçlarını düzenli raporlarla paylaşıyoruz." },
  { ikon: Eye, t: "Açık süreç", d: "Kapsamı, takvimi ve her adımı baştan konuşuyor, onayınızla ilerliyoruz." },
  { ikon: Handshake, t: "Gerçekçi söz", d: "Yapamayacağımız işi üstlenmiyor, ölçemeyeceğimiz sonucu vaat etmiyoruz." },
  { ikon: LifeBuoy, t: "Teslimden sonra da", d: "Güncelleme, düzeltme ve yeni ihtiyaçlar için ulaşabileceğiniz bir ekip olarak kalıyoruz." },
];

const KARSILASTIRMA = [
  { k: "Muhatap", a: "Her iş için ayrı kişi ya da ajans", b: "Tüm süreç için tek iletişim noktası" },
  { k: "Marka dili", a: "Kanaldan kanala değişen görünüm", b: "Site, sosyal medya ve reklamda aynı dil" },
  { k: "Raporlama", a: "Talep edildiğinde, dağınık", b: "Düzenli ve anlaşılır raporlar" },
  { k: "Süreç", a: "Brief, bekleme, sürpriz teslim", b: "Her adımda onayınızla ilerleyen plan" },
];

/* Müşteri logolarının renkli sürümleri (public/musteriler/renkli). Akdoğan ve AS-DEM beyaz zeminli
   olduğu için şerit beyaz zemin üzerinde durur. */
const LOGOLAR = [
  { src: "/musteriler/renkli/harmony.png", ad: "Harmony Balaton Villa", h: "h-[26px]" },
  { src: "/musteriler/renkli/akdogan.png", ad: "Akdoğan Sürücü Kursu", h: "h-[44px]" },
  { src: "/musteriler/renkli/mito-gusto.png", ad: "Mito Gusto", h: "h-[34px]" },
  { src: "/musteriler/renkli/asdem.png", ad: "AS-DEM", h: "h-[38px]" },
  { src: "/musteriler/renkli/red-design-building.png", ad: "Red Design Building", h: "h-[28px]" },
  { src: "/musteriler/renkli/fistik-besitarim.png", ad: "Fıstık Besi&Tarım", h: "h-[38px]" },
];

/* Referans görselleri: üstte iki büyük (Harmony, Akdoğan), altta iki geniş (Mito Gusto, Red Design Building).
   alan: kartın oranı; büyükler mobilde de tam genişlik */
const ISLER = [
  { src: "/web-tasarim/harmony-vitrin.webp", marka: "Harmony Balaton Villa", is: "Çok dilli web sitesi", alan: "col-span-2 aspect-[5/4] md:col-span-1" },
  { src: "/web-tasarim/ascw-vitrin.webp", marka: "Akdoğan Sürücü Kursu", is: "Web sitesi", alan: "col-span-2 aspect-[5/4] md:col-span-1" },
  { src: "/web-tasarim/mito-vitrin-tam.webp", marka: "Mito Gusto", is: "Web sitesi", alan: "aspect-square md:aspect-[16/10]" },
  { src: "/web-tasarim/rdb-ui-kart.webp", marka: "Red Design Building", is: "Kurumsal web sitesi", alan: "aspect-square md:aspect-[16/10]" },
];

export default function HakkimizdaSayfasi() {
  return (
    <>
      {/* 0) Giriş: ana sayfadaki gibi kaydırdıkça dolan yazı; sayfanın başlığı */}
      <Manifesto
        sayfaBasi
        baslik
        metin="Cael Digital, markaların dijitaldeki her işini tek ekipten yürütür. Web sitesinden reklama, tasarımdan sosyal medyaya kadar her işte aynı özen, aynı dil."
      />

      <div className={RULE} />

      {/* 1) Farkımız: satır satır karşılaştırma */}
      <section className={SEC}>
        <div className={WRAP}>
          <p className={ETIKET}>Farkımız</p>
          <h2 className={`${H2} mt-2`}>Parça parça değil, bütün olarak</h2>
          <p className="mt-3 text-[17px] text-[#5f5f5f]">Dijital işlerinizi tek ekibe verdiğinizde neyin değiştiğini yan yana görün.</p>
          <div className="mt-10">
            <div className="hidden grid-cols-[0.6fr_1fr_1fr] gap-6 pb-3 text-[14px] text-[#5f5f5f] md:grid">
              <span>Konu</span>
              <span>Dağınık yapı</span>
              <span className="text-[#0a0a0a]">Cael Digital ile</span>
            </div>
            <ul className="border-b border-[#ececec]">
              {KARSILASTIRMA.map((r) => (
                <li key={r.k} className="grid gap-1.5 border-t border-[#ececec] py-5 md:grid-cols-[0.6fr_1fr_1fr] md:gap-6">
                  <span className="text-[16px] font-medium text-[#0a0a0a]">{r.k}</span>
                  <span className="text-[15px] text-[#8a8a8a] line-through decoration-[#1638c9] decoration-[1.5px] md:no-underline">{r.a}</span>
                  <span className="text-[15px] text-[#0a0a0a]">{r.b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className={RULE} />

      {/* 2) Ne yapıyoruz: blog kapaklarındaki dört gradyanla kartlar */}
      <section className={SEC}>
        <div className={WRAP}>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 className={H2}>Ne yapıyoruz</h2>
            <p className="text-[17px] text-[#5f5f5f]">Dört alanda, tek bir ekip olarak çalışıyoruz.</p>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => {
              const k = HIZMET_KARTI[s.slug];
              const Ikon = k?.ikon ?? Monitor;
              const koyu = k?.koyu ?? true;
              return (
                <li key={s.slug}>
                  <Link
                    href={`/hizmetlerimiz/${s.slug}`}
                    className={`group flex h-full min-h-[380px] flex-col rounded-[20px] p-6 transition-transform duration-300 hover:-translate-y-1 ${koyu ? "text-white" : "text-[#0c0c0d]"}`}
                    style={{ background: k?.zemin ?? MARKA_GRADYANI }}
                  >
                    <div className="flex items-start justify-between">
                      <span className={`flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur ${koyu ? "border-white/20 bg-white/10" : "border-black/10 bg-white/60"}`}>
                        <Ikon {...ICON} aria-hidden />
                      </span>
                      <span className={`text-[13px] tabular-nums ${koyu ? "text-white/70" : "text-black/55"}`}>{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="mt-10">
                      <div className="flex items-end justify-between gap-3">
                        <h3 className="text-[24px] font-medium leading-[1.12] tracking-[-0.03em]">
                          {k ? (
                            <>
                              {k.baslik[0]}
                              <br />
                              {k.baslik[1]}
                            </>
                          ) : (
                            s.name
                          )}
                        </h3>
                        <ArrowUpRight
                          {...ICON}
                          aria-hidden
                          className={`shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${koyu ? "text-white/70" : "text-black/55"}`}
                        />
                      </div>
                      <p className={`mt-3 text-[14.5px] leading-[1.6] ${koyu ? "text-white/75" : "text-black/65"}`}>{k?.metin ?? s.desc}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div className={RULE} />

      {/* 5) Değerlerimiz: üç sütunlu ızgara */}
      <section className={SEC}>
        <div className={WRAP}>
          <h2 className={H2}>Değerlerimiz</h2>
          <p className="mt-3 text-[17px] text-[#5f5f5f]">Nasıl çalıştığımızı ve hangi işleri üstlendiğimizi bu ilkeler belirliyor.</p>
          <ul className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {DEGERLER.map((d) => (
              <li key={d.t} className="border-t border-[#ececec] pb-10 pt-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0a0a0a] shadow-[0_0_0_.5px_#00000021,0_2px_6px_#0000000f]">
                  <d.ikon size={15} strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className="mt-5 text-[18px] font-medium tracking-[-0.02em] text-[#0a0a0a]">{d.t}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-[#5f5f5f]">{d.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className={RULE} />

      {/* 8) Birlikte çalıştığımız markalar ve işlerinden örnekler */}
      <section className={SEC}>
        <div className={WRAP}>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className={ETIKET}>Referanslar</p>
              <h2 className={`${H2} mt-2`}>Birlikte çalıştığımız markalar</h2>
            </div>
            <Link
              href="/portfolyo"
              className="group inline-flex w-max items-center gap-2 rounded-full border border-[#e5e5e5] bg-white px-4 py-2.5 text-[14px] text-[#0a0a0a] transition-colors hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white"
            >
              Tüm projeler
              <ArrowRight {...ICON} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Logolar: ana sayfa hero'sundaki gibi sola kayan tek şerit (sp-ticker, globals.css) */}
          <div className="mt-10 rounded-[20px] border border-[#ececec] bg-white py-6">
          <div className="sp-ticker overflow-hidden">
            <ul className="sp-ticker-track flex w-max items-center">
              {[0, 1, 2, 3].flatMap((kopya) =>
                LOGOLAR.map((l) => (
                  <li
                    key={`${kopya}-${l.src}`}
                    aria-hidden={kopya > 0}
                    className="flex h-[52px] w-[170px] shrink-0 items-center justify-center md:w-[200px]"
                  >
                    <img
                      src={l.src}
                      alt={kopya === 0 ? l.ad : ""}
                      decoding="async"
                      className={`${l.h} w-auto max-w-[140px] object-contain`}
                    />
                  </li>
                )),
              )}
            </ul>
          </div>
          </div>

          <ul className="mt-3 grid grid-cols-2 gap-3">
            {ISLER.map((k) => (
              <li
                key={k.src}
                className={`group relative overflow-hidden rounded-[20px] bg-[#f5f5f5] ${k.alan}`}
              >
                <img
                  src={k.src}
                  alt={`${k.marka}: ${k.is}`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] flex-col rounded-xl bg-white/90 px-3 py-2 backdrop-blur">
                  <span className="truncate text-[13px] font-medium text-[#0a0a0a]">{k.marka}</span>
                  <span className="truncate text-[12px] text-[#5f5f5f]">{k.is}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9) Kapanış: ortalanmış gradyan kutu */}
      <section className="px-5 pb-24 md:px-10 md:pb-32">
        <div
          className={`${WRAP} overflow-hidden rounded-[28px] px-7 py-16 text-center text-white md:py-24`}
          style={{ background: MARKA_GRADYANI }}
        >
          <h2 className="mx-auto max-w-[620px] text-[30px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[42px]">
            Markanızı birlikte konuşalım
          </h2>
          <p className="mx-auto mt-4 max-w-[460px] text-[16px] leading-[1.6] text-white/75">
            30 dakikalık bir tanışma görüşmesinde ihtiyaçlarınızı dinleyelim, size uygun yolu birlikte belirleyelim.
          </p>
          <Link
            href="/#tanisma"
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-[#0c0c0d] transition-colors hover:bg-white/85"
          >
            Görüşme planlayın
            <ArrowRight {...ICON} aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
