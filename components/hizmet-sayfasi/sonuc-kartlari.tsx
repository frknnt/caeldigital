import { Check, MousePointer2, Search, TrendingUp } from "lucide-react";
import {
  ButceDagilimi,
  CizgiRapor,
  DosyaSeti,
  HalkaRapor,
  HedefHalkalari,
  LogoSistemi,
  ProfilIzgarasi,
  SablonSeti,
  VideoKarti,
} from "./sonuc-arayuzleri";
import KartListesi from "./kart-listesi";

/* "Kazanımlar" kartları: gri dokulu koyu zemin, üstünde buzlu cam pencere, altta ortalı başlık. */

type Sonuc = { title: string; desc: string };

const LINE = "h-[5px] rounded-full bg-white/40";

/* Animasyon gecikmesi için CSS değişkeni */
const gec = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/* Kumul benzeri gri zemin: yalnızca CSS ve satır içi SVG, dış görsel yok */
export function Zemin({ n }: { n: number | string }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_15%_0%,#dcdcdc_0%,transparent_55%),radial-gradient(90%_60%_at_90%_15%,#a9a9a9_0%,transparent_60%),linear-gradient(165deg,#c4c4c4_0%,#8a8a8a_38%,#454545_70%,#1a1a1a_100%)]" />
      <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 400 460" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`kumul-a${n}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#efefef" stopOpacity="0.55" />
            <stop offset="1" stopColor="#6e6e6e" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`kumul-b${n}`} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a2a2a" stopOpacity="0.5" />
            <stop offset="1" stopColor="#2a2a2a" stopOpacity="0" />
          </linearGradient>
          <filter id={`kumul-blur${n}`}><feGaussianBlur stdDeviation="14" /></filter>
        </defs>
        <g filter={`url(#kumul-blur${n})`}>
          <path d="M-40 120 C 80 40, 200 150, 440 70 L 440 0 L -40 0 Z" fill={`url(#kumul-a${n})`} />
          <path d="M-40 230 C 90 150, 230 260, 440 170 L 440 300 C 260 330, 120 250, -40 320 Z" fill={`url(#kumul-b${n})`} />
        </g>
      </svg>
      {/* İnce gren */}
      <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay [background-image:url(&quot;data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>&quot;)]" />
      {/* Alta doğru koyulaşan geçiş */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(84,84,84,0)_0%,#1a1a1a_71%)]" />
    </div>
  );
}

function Pencere({ children }: { children: React.ReactNode }) {
  return (
    <div aria-hidden className="sk-pencere relative mx-auto w-full max-w-[300px]">
      <div className="absolute inset-x-5 -bottom-3 h-full rounded-[16px] bg-white/10 ring-1 ring-white/15 backdrop-blur-[10px]" />
      <div className="relative overflow-hidden rounded-[16px] bg-white/10 ring-1 ring-white/25 backdrop-blur-[10px]">
        <div className="flex h-8 items-center gap-1 bg-white/20 px-3">
          <span className="h-[6px] w-[6px] rounded-full bg-white" />
          <span className="h-[6px] w-[6px] rounded-full bg-white" />
          <span className="h-[6px] w-[6px] rounded-full bg-white" />
          <Search size={12} strokeWidth={2} className="ml-auto text-white" />
        </div>
        <div className="p-3">{children}</div>
      </div>
    </div>
  );
}

/* Kart 1: liste, onay işaretleri ve imleç */
function Liste() {
  return (
    <div className="grid grid-cols-[1.25fr_1fr] gap-2">
      <div className="rounded-[4px] bg-white/20 p-3">
        <div className="h-[6px] w-16 rounded-full bg-white/70" />
        <div className="mt-3 space-y-2">
          {[0, 1].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <Check size={9} strokeWidth={3} className="sk-pop text-white" style={gec(0.3 + i * 0.35)} />
              <div className="space-y-1">
                <div className={`${LINE} sk-x w-14`} style={gec(0.4 + i * 0.35)} />
                {i === 1 && <div className={`${LINE} sk-x w-10`} style={gec(0.9)} />}
              </div>
            </div>
          ))}
        </div>
        <div className="sk-tik mt-4 h-4 rounded-full bg-white" />
      </div>
      <div className="relative space-y-2">
        <div className="sk-yukari flex items-center justify-between gap-2 bg-white/15 p-2" style={gec(0.2)}>
          <div className="space-y-1">
            <div className={`${LINE} w-8 !bg-white`} />
            <div className={`${LINE} w-10`} />
          </div>
          <div className="h-6 w-6 shrink-0 bg-[linear-gradient(135deg,#d6ff6b,#2bd4a7_45%,#093efe)]" />
        </div>
        <div className="sk-yukari flex items-center justify-between gap-2 bg-white/60 p-2" style={gec(0.5)}>
          <div className="h-6 w-6 shrink-0 bg-[linear-gradient(135deg,#c9b8ff,#5fc4b8)]" />
          <div className="space-y-1">
            <div className={`${LINE} w-9 !bg-white`} />
            <div className={`${LINE} w-7 !bg-white`} />
          </div>
        </div>
        <MousePointer2 size={16} strokeWidth={1.5} className="sk-imlec absolute -bottom-3 left-6 fill-white text-white" />
      </div>
    </div>
  );
}

/* Kart 2: önce telefon tasarlanır, sonra tablet ve masaüstüne genişler */
function Cihazlar() {
  return (
    <div className="flex items-end justify-center gap-3">
      <div className="sk-suzul relative h-[132px] w-[72px] shrink-0 rounded-[12px] bg-white/25 p-1.5 ring-1 ring-white/70">
        <span className="mx-auto block h-[3px] w-5 rounded-full bg-white/80" />
        <div className="mt-2 space-y-1.5">
          <div className="sk-pop h-9 rounded-[4px] bg-white" style={gec(0.2)} />
          <div className={`${LINE} sk-x w-12 !bg-white/80`} style={gec(0.5)} />
          <div className={`${LINE} sk-x w-9`} style={gec(0.7)} />
          <div className="sk-pop h-3.5 rounded-full bg-white" style={gec(1)} />
        </div>
      </div>
      <div className="space-y-2 pb-1">
        <div className="sk-yukari h-[58px] w-[96px] rounded-[8px] bg-white/10 p-1.5 ring-1 ring-white/35" style={gec(1.3)}>
          <div className="grid h-full grid-cols-2 gap-1.5">
            <span className="rounded-[3px] bg-white/35" />
            <span className="space-y-1 pt-1">
              <span className={`${LINE} block w-8 !bg-white/70`} />
              <span className={`${LINE} block w-6`} />
              <span className="mt-2 block h-2.5 w-9 rounded-full bg-white/60" />
            </span>
          </div>
        </div>
        <div className="sk-yukari h-[58px] w-[128px] rounded-[6px] bg-white/10 p-1.5 ring-1 ring-white/25" style={gec(1.6)}>
          <div className="grid h-full grid-cols-3 gap-1.5">
            <span className="col-span-2 rounded-[3px] bg-white/25" />
            <span className="space-y-1 pt-1">
              <span className={`${LINE} block w-7 !bg-white/60`} />
              <span className={`${LINE} block w-5`} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Kart 3: yükselen çubuk grafik */
function Grafik() {
  const bars = [28, 40, 34, 52, 46, 64, 78];
  return (
    <div className="rounded-[4px] bg-white/20 p-3">
      <div className="flex items-start justify-between">
        <div className="space-y-1.5">
          <div className={`${LINE} w-16 !bg-white/80`} />
          <div className={`${LINE} w-10`} />
        </div>
        <span className="sk-pop flex items-center gap-1 rounded-full bg-white px-2 py-0.5" style={gec(0.7)}>
          <TrendingUp size={10} strokeWidth={2.25} className="text-[#1a1a1a]" />
          <span className="h-[4px] w-4 rounded-full bg-[#1a1a1a]/60" />
        </span>
      </div>
      <div className="mt-3 flex h-[78px] items-end gap-1.5">
        {bars.map((h, i) => (
          <span
            key={i}
            style={{ height: `${h}px`, ...gec(i * 0.08) }}
            className={`sk-y flex-1 rounded-t-[3px] ${i === bars.length - 1 ? "bg-white" : "bg-white/35"}`}
          />
        ))}
      </div>
    </div>
  );
}

/* Her hizmet sayfası kendi konusuna uygun üç arayüz gösterir */
const ARAYUZ: Record<string, (() => React.ReactElement)[]> = {
  "web-sitesi-tasarimi": [Liste, Cihazlar, Grafik],
  "sosyal-medya-yonetimi": [ProfilIzgarasi, VideoKarti, CizgiRapor],
  "meta-reklam-yonetimi": [ButceDagilimi, HedefHalkalari, HalkaRapor],
  "grafik-tasarim": [LogoSistemi, SablonSeti, DosyaSeti],
};

export default function SonucKartlari({ items, slug }: { items: Sonuc[]; slug: string }) {
  const set = ARAYUZ[slug] ?? ARAYUZ["web-sitesi-tasarimi"];
  return (
    <KartListesi className="mt-10 grid gap-4 md:grid-cols-3">
      {items.map((r, i) => {
        const Arayuz = set[i % set.length];
        return (
          <li
            key={r.title}
            style={{ "--sk-gecikme": `${i * 0.12}s` } as React.CSSProperties}
            className="sk-kart relative isolate flex min-h-[420px] flex-col overflow-hidden rounded-[20px] bg-[#1a1a1a] text-white"
          >
            <Zemin n={i} />
            <div className="px-6 pt-10">
              <Pencere>
                <Arayuz />
              </Pencere>
            </div>
            <div className="mt-auto px-6 pb-8 pt-10 text-center">
              <h3 className="text-[22px] font-medium tracking-[-0.02em]">{r.title}</h3>
              <p className="mx-auto mt-3 max-w-[320px] text-[15px] leading-[1.6] text-white/75">{r.desc}</p>
            </div>
          </li>
        );
      })}
    </KartListesi>
  );
}
