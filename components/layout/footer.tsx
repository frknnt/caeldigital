import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, Mail, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa6";
import { getAyarlar } from "@/lib/site-icerik";
import { telLinki } from "@/lib/site-varsayilan";

const COLUMNS = [
  {
    title: "Hizmetler",
    links: [
      { label: "Web sitesi tasarımı", href: "/hizmetlerimiz/web-sitesi-tasarimi" },
      { label: "Sosyal medya yönetimi", href: "/hizmetlerimiz/sosyal-medya-yonetimi" },
      { label: "Meta reklam yönetimi", href: "/hizmetlerimiz/meta-reklam-yonetimi" },
      { label: "Grafik tasarım", href: "/hizmetlerimiz/grafik-tasarim" },
    ],
  },
  {
    title: "Kurumsal",
    links: [
      { label: "Hakkımızda", href: "/hakkimizda" },
      { label: "İşlerimiz", href: "/portfolyo" },
      { label: "Blog", href: "/blog" },
      { label: "İletişim", href: "/iletisim" },
    ],
  },
  {
    title: "Destek",
    links: [
      { label: "Tanışma görüşmesi", href: "/#tanisma" },
      { label: "Sıkça sorulan sorular", href: "/#iletisim" },
      { label: "Teklif alın", href: "/iletisim" },
      { label: "KVKK Aydınlatma Metni", href: "/kvkk" },
    ],
  },
];

const linkCls = "min-h-6 text-white/80 transition-colors hover:text-white";

/* İletişim bilgileri ve sosyal medya adresleri admin panelinden gelir */
export default async function Footer() {
  const ayarlar = await getAyarlar();
  const SOCIAL = [
    { label: "Instagram", href: ayarlar.instagram_url, icon: FaInstagram },
    { label: "Facebook", href: ayarlar.facebook_url, icon: FaFacebookF },
  ].filter((s) => s.href);

  return (
    <footer className="bg-white px-3 pb-3">
      <div className="relative isolate overflow-hidden rounded-[20px] bg-[#0c0c0d] text-white">
        {/* Mavi ışık */}
        <span
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-[#093efe] opacity-25 blur-[140px]"
        />

        <div className="mx-auto max-w-[75rem] px-5 pb-10 pt-14 sm:px-8 lg:px-14 lg:pt-20">
          <div className="grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-14">
            {/* Sol: marka ve iletişim */}
            <div>
              <Link href="/" aria-label="Cael Digital ana sayfa" className="inline-flex">
                {/* Koyu zeminde kontrast için logo tamamen beyaz; görseldeki sol boşluk kadar sola kaydırılır */}
                <img src="/cael-logo.webp" alt="Cael Digital" width={480} height={139} loading="lazy" className="-ml-[4px] h-8 w-auto brightness-0 invert" />
              </Link>
              <p className="mt-5 max-w-xs text-[16px] leading-[26px] text-white/70">
                Web tasarım, sosyal medya, Meta reklam ve grafik tasarımı tek
                çatı altında toplayan dijital ajans.
              </p>
              <ul className="mt-6 space-y-2.5 text-[15px]">
                <li>
                  <a href={`mailto:${ayarlar.email}`} className={`inline-flex items-center gap-2.5 ${linkCls}`}>
                    <Mail size={16} strokeWidth={1.75} aria-hidden /> {ayarlar.email}
                  </a>
                </li>
                <li>
                  <a href={telLinki(ayarlar.phone)} className={`inline-flex items-center gap-2.5 ${linkCls}`}>
                    <Phone size={16} strokeWidth={1.75} aria-hidden /> {ayarlar.phone}
                  </a>
                </li>
                <li>
                  <Link href="/#tanisma" className={`inline-flex items-center gap-2.5 ${linkCls}`}>
                    <CalendarDays size={16} strokeWidth={1.75} aria-hidden /> Tanışma görüşmesi planlayın
                  </Link>
                </li>
              </ul>
              <ul className="mt-6 flex gap-1.5">
                {SOCIAL.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.12] text-white transition-colors hover:bg-white hover:text-[#0c0c0d]"
                    >
                      <Icon size={14} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sağ: link sütunları + görüşme kartı */}
            <nav aria-label="Alt menü">
              <div className="hidden gap-x-5 gap-y-10 md:grid md:grid-cols-3 xl:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.35fr)]">
                {COLUMNS.map((col) => (
                  <div key={col.title}>
                    <p className="text-[14px] text-[#8ea8ff]">{col.title}</p>
                    <ul className="mt-4 space-y-2.5">
                      {col.links.map((l) => (
                        <li key={l.label}>
                          <Link href={l.href} className={`text-[14.5px] ${linkCls}`}>
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <Link
                  href="/#tanisma"
                  className="group relative hidden min-h-[200px] flex-col justify-between overflow-hidden rounded-[20px] border border-white/10 bg-[radial-gradient(80%_80%_at_80%_0%,rgba(9,62,254,0.45),transparent_70%),#141416] p-5 xl:flex"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                    <CalendarDays size={18} strokeWidth={1.75} aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[17px] leading-snug text-white">30 dakikalık tanışma görüşmesi</span>
                    <span className="mt-1 inline-flex items-center gap-1 text-[14px] text-white/60 group-hover:text-white">
                      Takvimden gün seçin
                      <ArrowUpRight size={14} strokeWidth={1.75} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              </div>

              {/* Mobil: açılır listeler */}
              <div className="divide-y divide-white/10 border-y border-white/10 md:hidden">
                {COLUMNS.map((col, i) => (
                  <details key={col.title} className="group/acc" open={i === 0}>
                    <summary className="flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden">
                      <span className="text-[14px] text-[#8ea8ff]">{col.title}</span>
                      <ChevronDown size={16} className="text-white/60 transition-transform group-open/acc:rotate-180" aria-hidden />
                    </summary>
                    <ul className="space-y-1 pb-4">
                      {col.links.map((l) => (
                        <li key={l.label}>
                          <Link href={l.href} className={`block py-1.5 text-[16px] ${linkCls}`}>
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </nav>
          </div>

          <div className="mt-12 flex flex-col gap-6 border-t border-white/[0.12] pt-8 lg:mt-14 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-[26px] font-medium leading-[1.15] tracking-[-0.03em] text-white lg:whitespace-nowrap lg:text-[32px]">
              Markanız dijitalde hak ettiği özeni görsün.
            </p>
            <Link
              href="/iletisim"
              className="group inline-flex w-max items-center gap-3 rounded-full bg-white px-5 py-3 text-[15px] text-[#0c0c0d] transition-colors hover:bg-white/85"
            >
              Teklif alın
              <ArrowRight size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.12] pt-8 text-[13px] text-white/60 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Cael Digital. Tüm hakları saklıdır.</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              <li><Link href="/kvkk" className="inline-block py-1 hover:text-white">KVKK Aydınlatma Metni</Link></li>
              <li><Link href="/iletisim" className="inline-block py-1 hover:text-white">İletişim</Link></li>
              <li><Link href="/blog" className="inline-block py-1 hover:text-white">Blog</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
