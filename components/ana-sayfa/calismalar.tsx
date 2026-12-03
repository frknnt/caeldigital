import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/* url: canlı site (yeni sekmede açılır), href: site içi sayfa */
const PROJECTS: {
  name: string;
  work: string;
  sector: string;
  image: string;
  alt: string;
  url?: string;
  href?: string;
}[] = [
  {
    name: "Harmony Balaton Villa",
    work: "Web Sitesi",
    sector: "Konaklama",
    url: "https://harmonybalatonvilla.com",
    image: "/web-tasarim/harmony-kart.webp",
    alt: "Harmony Balaton Villa web sitesi dizüstü bilgisayar ekranında",
  },
  {
    name: "Akdoğan Sürücü Kursu",
    work: "Web Sitesi",
    sector: "Sürücü Kursu",
    url: "https://ascw.caeldigital.com",
    image: "/web-tasarim/ascw-kart.webp",
    alt: "Akdoğan Sürücü Kursu web sitesi dizüstü bilgisayar ekranında",
  },
  {
    name: "Mito Gusto",
    work: "Web Sitesi",
    sector: "Pasta & Tatlı",
    url: "https://mitogusto.com.tr",
    image: "/web-tasarim/mito-kart.webp",
    alt: "Mito Gusto web sitesi dizüstü bilgisayar ekranında",
  },
  {
    name: "AS-DEM",
    work: "Katalog Tasarımı",
    sector: "Endüstriyel Mutfak",
    href: "/hizmetlerimiz/grafik-tasarim",
    image: "/web-tasarim/asdem-katalog-kart.webp",
    alt: "AS-DEM endüstriyel mutfak cihazları kataloğunun ön ve arka kapağı",
  },
];

function AllProjectsLink() {
  return (
    <Link
      href="/portfolyo"
      className="group inline-flex flex-col gap-2.5 text-[#1d2029]"
    >
      <span className="flex items-center gap-7 whitespace-nowrap text-[18px] leading-6 md:text-[20px]">
        Tüm Projeleri Görüntüle
        <ArrowUpRight
          size={24}
          strokeWidth={2}
          className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
      <span className="flex items-center gap-[3px]" aria-hidden>
        <span className="h-[2px] w-[2px] rounded-full bg-current" />
        <span className="h-[2px] w-[34px] rounded-full bg-current transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-[calc(100%-5px)]" />
      </span>
    </Link>
  );
}

export default function Calismalar() {
  return (
    <section
      id="works"
      aria-labelledby="cl-baslik"
      className="bg-white px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1100px]">
        {/* Üst kısım */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="cl-baslik"
              className="text-[34px] font-medium leading-[1.1] tracking-[-0.04em] text-[#1d2029] md:text-[48px] lg:text-[58px]"
            >
              Öne Çıkan Çalışmalarımız
            </h2>
            <p className="mt-4 max-w-[560px] text-[16px] leading-[1.4] text-[#1d2029] md:text-[18px]">
              Her projeye kendi markamız gibi bakıyoruz. Burada bazılarını sizin
              için seçtik.
            </p>
          </div>

          <div className="hidden shrink-0 lg:block">
            <AllProjectsLink />
          </div>
        </div>

        {/* Proje kartları */}
        <ul className="mt-12 grid gap-x-6 gap-y-10 md:mt-16 md:grid-cols-2">
          {PROJECTS.map((p) => {
            const Kart = p.url ? "a" : Link;
            return (
              <li key={p.name}>
                <Kart
                  href={p.url ?? p.href ?? "/portfolyo"}
                  {...(p.url
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group block"
                >
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[20px] bg-[#f2f4f7]">
                    <img
                      src={p.image}
                      alt={p.alt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    {/* Üzerine gelince bulanık katman ve ortada beyaz ok düğmesi (İşlerimiz sayfasıyla aynı) */}
                    <span
                      aria-hidden
                      className="absolute inset-0 flex items-center justify-center opacity-0 backdrop-blur-[5px] transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                    >
                      <span className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-white text-[#1d2029] md:h-[100px] md:w-[100px]">
                        <ArrowUpRight
                          className="h-7 w-7 md:h-[35px] md:w-[35px]"
                          strokeWidth={1.5}
                        />
                      </span>
                    </span>
                  </div>
                  <div className="mt-4 px-1 text-[16px] leading-[21px]">
                    <p className="font-medium text-[#1d2029]">{p.name}</p>
                    <p className="mt-1 text-[#49505d]">
                      {p.work} · {p.sector}
                    </p>
                  </div>
                </Kart>
              </li>
            );
          })}
        </ul>

        <div className="mt-16 flex justify-center md:mt-24">
          <AllProjectsLink />
        </div>
      </div>
    </section>
  );
}
