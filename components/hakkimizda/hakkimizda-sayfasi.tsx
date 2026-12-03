import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/components/hizmet-sayfasi/sablon";

/* Hakkımızda sayfasının içeriği. Metinler bu dosyada; düzen site geneliyle aynı (1100px, beyaz zemin, tek koyu bölüm).
   Renk rolleri: ana #1a1a1a, ikincil #5c5c5c, sönük #737373. Çizgiler #ececec.
   Köşeler: görsel ve kart 16px (rounded-2xl), büyük panel 32px. */

const WRAP = "mx-auto max-w-[1100px]";
const SECTION = "px-5 py-16 md:px-10 md:py-24";
const EYEBROW = "text-[14px] text-[#737373]";
const H2 = "mt-3 text-[30px] font-medium leading-[1.1] tracking-[-0.035em] text-[#1a1a1a] md:text-[38px]";
const ICON = { size: 16, strokeWidth: 1.75 } as const;

const MOZAIK = [
  { src: "/webhizmetleri.webp", alt: "Web sitesi tasarımı çalışması", label: "Web" },
  { src: "/sosyalmedyayonetimi.webp", alt: "Sosyal medya yönetimi çalışması", label: "Sosyal medya" },
  { src: "/metareklamyonetimi2.webp", alt: "Meta reklam yönetimi çalışması", label: "Reklam" },
  { src: "/grafiktasarim.webp", alt: "Grafik tasarım çalışması", label: "Tasarım" },
];

const ILKELER = [
  {
    t: "Önce dinliyoruz",
    d: "İşe tasarımla değil, sorularla başlıyoruz. Markanın kime, ne söylemek istediğini ve neyi değiştirmek istediğini anlamadan tek bir ekran çizmiyoruz.",
  },
  {
    t: "Tek dil, her yerde",
    d: "Web sitesi, sosyal medya, reklam ve basılı işler aynı markanın parçası. Hepsini aynı ekip yürüttüğü için renk, ton ve mesaj her temas noktasında tutarlı kalıyor.",
  },
  {
    t: "Ölçebildiğimizi söylüyoruz",
    d: "Tahmin yerine veriye bakıyoruz. Reklam sonuçlarını, site davranışlarını ve içerik performansını düzenli raporlarla paylaşıyor, kararları birlikte veriyoruz.",
  },
  {
    t: "Teslimden sonra da buradayız",
    d: "Yayına almak işin sonu değil. Güncelleme, düzeltme ve yeni ihtiyaçlar için ulaşabileceğiniz bir ekip olarak yanınızda kalıyoruz.",
  },
];

const KARSILASTIRMA = [
  { k: "Muhatap", a: "Her iş için ayrı kişi ya da ajans", b: "Tüm süreç için tek iletişim noktası" },
  { k: "Marka dili", a: "Kanaldan kanala değişen görünüm", b: "Site, sosyal medya ve reklamda aynı dil" },
  { k: "Raporlama", a: "Talep edildiğinde, dağınık", b: "Düzenli ve anlaşılır raporlar" },
  { k: "Süreç", a: "Brief, bekleme, sürpriz teslim", b: "Her adımda onayınızla ilerleyen plan" },
];

const VIZYON_MISYON = [
  {
    t: "Vizyonumuz",
    d: "İşletmelerin web sitesinden reklamlarına kadar dijital işlerini güvenle ve uzun yıllar emanet edebildiği bir ekip olmak.",
  },
  {
    t: "Misyonumuz",
    d: "Web tasarım, sosyal medya, reklam ve grafik tasarım çözümleriyle markaların hedef kitlesine doğru dille, ölçülebilir şekilde ulaşmasını sağlamak.",
  },
];

const ISLER = [
  { src: "/web-tasarim/ascw-masaustu.webp", name: "ASCW", tur: "Kurumsal web sitesi" },
  { src: "/web-tasarim/rdb-masaustu.webp", name: "RDB", tur: "Kurumsal web sitesi" },
  { src: "/web-tasarim/harmony-masaustu.webp", name: "Harmony Balaton Villa", tur: "Çok dilli tanıtım sitesi" },
];

export default function HakkimizdaSayfasi() {
  return (
    <>
      {/* 1) Giriş */}
      <section className="px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-36">
        <div className={WRAP}>
          <p className={EYEBROW}>Hakkımızda</p>
          <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16">
            <h1 className="text-[40px] font-medium leading-[1.04] tracking-[-0.045em] text-[#1a1a1a] md:text-[60px]">
              Markanızın dijitaldeki her işi,{" "}
              <span className="text-[#737373]">tek ekipten.</span>
            </h1>
            <div>
              <p className="text-[17px] leading-[1.6] text-[#5c5c5c]">
                Cael Digital, İzmir merkezli bir dijital ajans. Web sitesi, sosyal medya, Meta reklamları ve grafik tasarımı
                ayrı ayrı değil, aynı markanın parçaları olarak birlikte yürütüyoruz.
              </p>
              <Link
                href="/#tanisma"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#1a1a1a] px-5 py-3 text-[15px] text-white transition-colors hover:bg-black"
              >
                Tanışalım
                <ArrowRight {...ICON} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Dört hizmetten görseller */}
          <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-4 md:gap-4">
            {MOZAIK.map((m) => (
              <li key={m.src} className="relative overflow-hidden rounded-2xl bg-[#f4f4f5]">
                <img src={m.src} alt={m.alt} className="aspect-[4/5] w-full object-cover" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-[13px] text-[#1a1a1a]">
                  {m.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2) Hikâye */}
      <section className="px-5 pb-16 md:px-10 md:pb-24">
        <div className={`${WRAP} grid gap-8 border-t border-[#ececec] pt-16 md:pt-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}>
          <div>
            <p className={EYEBROW}>Neden varız</p>
            <h2 className={H2}>Dağınık dijital işlere tek bir çatı</h2>
          </div>
          <div className="space-y-5 text-[17px] leading-[1.7] text-[#5c5c5c]">
            <p>
              Birçok işletme web sitesini bir yerde, sosyal medyasını başka bir yerde, reklamlarını ise bambaşka bir kişiyle
              yürütüyor. Sonuç; her kanalda farklı görünen, kimin neyden sorumlu olduğu belirsiz bir dijital varlık.
            </p>
            <p>
              Cael Digital bu dağınıklığı toplamak için kuruldu. Markanızı bir kez dinliyor, ona uygun bir dil belirliyor ve
              bu dili sitenizden reklamlarınıza kadar her yerde aynı özenle uyguluyoruz.
            </p>
            <p className="text-[#1a1a1a]">
              Siz işinize odaklanırken dijitaldeki her şeyin tek elden, aynı dille yürümesini sağlıyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* 3) İlkeler */}
      <section className="px-5 pb-16 md:px-10 md:pb-24">
        <div className={WRAP}>
          <p className={EYEBROW}>Nasıl düşünüyoruz</p>
          <h2 className={H2}>Çalışırken bağlı kaldığımız dört ilke</h2>
          <ol className="mt-10 border-b border-[#ececec]">
            {ILKELER.map((il, i) => (
              <li
                key={il.t}
                className="grid gap-3 border-t border-[#ececec] py-8 md:grid-cols-[80px_minmax(0,0.9fr)_minmax(0,1.3fr)] md:gap-8 md:py-9"
              >
                <span className="text-[15px] tabular-nums text-[#737373]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[22px] font-medium leading-[1.2] tracking-[-0.025em] text-[#1a1a1a] md:text-[24px]">
                  {il.t}
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#5c5c5c]">{il.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4) Koyu bölüm: farkımız */}
      <section aria-labelledby="fark" className="bg-white px-3 py-6 lg:py-10">
        <div className="overflow-hidden rounded-[32px] bg-[#0c0c0d] px-5 py-16 text-white sm:px-8 lg:py-24">
          <div className={WRAP}>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
              <div>
                <p className="text-[14px] text-[#8ea8ff]">Farkımız</p>
                <h2 id="fark" className="mt-3 max-w-[560px] text-[32px] font-medium leading-[1.08] tracking-[-0.03em] lg:text-[44px]">
                  Parça parça değil, bütün olarak
                </h2>
              </div>
              <p className="max-w-md text-[17px] leading-relaxed text-white/70">
                Dijital işlerinizi tek ekibe verdiğinizde neyin değiştiğini en iyi yan yana koyunca görüyorsunuz.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-2xl border border-white/10">
              <div className="hidden grid-cols-[0.6fr_1fr_1fr] bg-white/[0.04] text-[14px] text-white/50 md:grid">
                <span className="px-6 py-4">Konu</span>
                <span className="px-6 py-4">Dağınık yapı</span>
                <span className="px-6 py-4 text-white">Cael Digital ile</span>
              </div>
              {KARSILASTIRMA.map((r) => (
                <div
                  key={r.k}
                  className="grid gap-2 border-t border-white/10 px-6 py-5 first:border-t-0 md:grid-cols-[0.6fr_1fr_1fr] md:gap-0 md:px-0 md:py-0 md:first:border-t"
                >
                  <span className="text-[15px] font-medium md:px-6 md:py-5">{r.k}</span>
                  <span className="text-[15px] text-white/50 md:px-6 md:py-5">{r.a}</span>
                  <span className="text-[15px] text-white md:bg-white/[0.04] md:px-6 md:py-5">{r.b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5) Vizyon ve misyon */}
      <section className={SECTION}>
        <div className={`${WRAP} grid gap-10 md:grid-cols-2 md:gap-16`}>
          {VIZYON_MISYON.map((v) => (
            <div key={v.t} className="border-t border-[#ececec] pt-8">
              <h2 className="text-[24px] font-medium tracking-[-0.03em] text-[#1a1a1a] md:text-[28px]">{v.t}</h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#5c5c5c]">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6) Hizmetler */}
      <section className="px-5 pb-16 md:px-10 md:pb-24">
        <div className={WRAP}>
          <p className={EYEBROW}>Ne yapıyoruz</p>
          <h2 className={H2}>Dört hizmet, tek ekip</h2>
          <ul className="mt-10 border-b border-[#ececec]">
            {SERVICES.map((s) => (
              <li key={s.slug} className="border-t border-[#ececec]">
                <Link
                  href={`/hizmetlerimiz/${s.slug}`}
                  className="group grid items-center gap-2 py-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)_40px] md:gap-8"
                >
                  <h3 className="text-[22px] font-medium tracking-[-0.025em] text-[#1a1a1a] md:text-[24px]">{s.name}</h3>
                  <p className="text-[15px] leading-[1.6] text-[#5c5c5c]">{s.desc}</p>
                  <span className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#e5e5e5] text-[#1a1a1a] transition-colors group-hover:border-[#1a1a1a] group-hover:bg-[#1a1a1a] group-hover:text-white md:flex">
                    <ArrowUpRight {...ICON} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7) Son işler */}
      <section className="px-5 pb-16 md:px-10 md:pb-24">
        <div className={WRAP}>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className={EYEBROW}>Son işlerimizden</p>
              <h2 className={H2}>Birlikte yayına aldıklarımız</h2>
            </div>
            <Link
              href="/portfolyo"
              className="group inline-flex w-max items-center gap-2 rounded-full border border-[#e5e5e5] px-4 py-2.5 text-[14px] text-[#1a1a1a] transition-colors hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white"
            >
              Tüm projeler
              <ArrowRight {...ICON} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {ISLER.map((p) => (
              <li key={p.name}>
                <div className="overflow-hidden rounded-2xl border border-[#ececec] bg-[#f7f7f7]">
                  <img src={p.src} alt={`${p.name} web sitesi`} className="aspect-[16/10] w-full object-cover object-top" />
                </div>
                <h3 className="mt-4 text-[17px] font-medium tracking-[-0.02em] text-[#1a1a1a]">{p.name}</h3>
                <p className="mt-1 text-[14px] text-[#737373]">{p.tur}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8) Kapanış: açık zemin, koyu footer'la üst üste binmesin */}
      <section className="px-5 pb-24 md:px-10 md:pb-32">
        <div className={`${WRAP} rounded-[32px] bg-[#f7f7f7] px-8 py-14 text-center md:py-20`}>
          <h2 className="mx-auto max-w-[620px] text-[30px] font-medium leading-[1.1] tracking-[-0.035em] text-[#1a1a1a] md:text-[42px]">
            Markanızı birlikte konuşalım
          </h2>
          <p className="mx-auto mt-4 max-w-[480px] text-[16px] leading-[1.6] text-[#5c5c5c]">
            30 dakikalık bir tanışma görüşmesinde ihtiyaçlarınızı dinleyelim, size uygun yolu birlikte belirleyelim.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/#tanisma" className="inline-flex h-11 items-center rounded-full bg-[#1a1a1a] px-6 text-[15px] text-white transition-colors hover:bg-black">
              Görüşme planlayın
            </Link>
            <Link href="/iletisim" className="inline-flex h-11 items-center rounded-full border border-[#dcdcdc] px-6 text-[15px] text-[#1a1a1a] transition-colors hover:border-[#1a1a1a]">
              Teklif alın
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
