import { BarChart3, Heart, MapPin, MessageCircle, Pause, Play, Power } from "lucide-react";

/* Kazanım kartlarının cam penceresindeki soyut arayüzler: sosyal medya, Meta reklam ve grafik tasarım için. */

const LINE = "h-[5px] rounded-full bg-white/40";
const PANEL = "rounded-[4px] bg-white/20 p-3";

/* Animasyon gecikmesi için CSS değişkeni */
const gec = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/* ---------- Sosyal medya ---------- */

/* Tutarlı profil: aynı dilde 3x3 gönderi ızgarası */
export function ProfilIzgarasi() {
  const tones = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (i === 4 ? "bg-white" : i % 2 === 0 ? "bg-white/70" : "bg-white/25"));
  return (
    <div>
      <div className="flex items-center gap-2.5">
        <span className="sk-nabiz h-9 w-9 shrink-0 rounded-full bg-white/70 ring-2 ring-white/30 ring-offset-2 ring-offset-transparent" />
        <div className="space-y-1.5">
          <div className={`${LINE} w-20 !bg-white/80`} />
          <div className={`${LINE} w-14`} />
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1">
        {tones.map((t, i) => (
          <span key={i} className={`sk-pop relative h-[30px] rounded-[2px] ${t}`} style={gec(i * 0.09)}>
            {i === 4 && <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#1a1a1a]/25" />}
          </span>
        ))}
      </div>
    </div>
  );
}

/* Özgün içerik: dikey video kartı ve etkileşim düğmeleri */
export function VideoKarti() {
  return (
    <div className="flex items-end justify-center gap-3">
      <div className="sk-suzul relative h-[150px] w-[88px] overflow-hidden" style={gec(-1.9)}>
      <div className="relative h-full w-full overflow-hidden rounded-[10px] bg-[linear-gradient(160deg,rgba(255,255,255,0.55),rgba(255,255,255,0.12))] ring-1 ring-white/40">
        <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white">
          <Play size={12} strokeWidth={2.5} className="ml-0.5 fill-[#1a1a1a] text-[#1a1a1a]" />
        </span>
        <div className="absolute inset-x-2 bottom-2 space-y-1">
          <div className={`${LINE} w-12 !bg-white`} />
          <div className={`${LINE} w-8`} />
        </div>
        <div className="absolute inset-x-0 top-0 h-[3px] bg-white/30">
          <div className="sk-ilerle h-full w-full bg-white" />
        </div>
      </div>
      </div>
      <div className="flex flex-col gap-2 pb-1">
        {/* Beğeni: halka dolar, kalp büyüyüp koyulaşır, dışa doğru bir dalga yayılır */}
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full ring-1 ring-white/60">
          <span className="sk-begen-zemin absolute inset-0 rounded-full bg-white" />
          <span className="sk-patla absolute inset-0 rounded-full ring-2 ring-white" />
          <Heart size={11} strokeWidth={2} className="sk-begen relative text-white" />
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full ring-1 ring-white/60">
          <MessageCircle size={11} strokeWidth={2} className="text-white" />
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white">
          <BarChart3 size={11} strokeWidth={2.25} className="text-[#1a1a1a]" />
        </span>
      </div>
      <div className="sk-suzul mb-1 h-[110px] w-[64px] rounded-[10px] bg-white/15 ring-1 ring-white/25" />
    </div>
  );
}

/* Aylık rapor: yükselen çizgi grafik ve iki özet kutusu */
export function CizgiRapor() {
  return (
    <div className={PANEL}>
      <div className="grid grid-cols-2 gap-2">
        {[0, 1].map((i) => (
          <div key={i} className="rounded-[3px] bg-white/15 p-2">
            <div className={`${LINE} w-8`} />
            <div className={`sk-x mt-1.5 h-[7px] rounded-full ${i ? "w-10 bg-white/70" : "w-12 bg-white"}`} style={gec(0.2 + i * 0.2)} />
          </div>
        ))}
      </div>
      <svg viewBox="0 0 200 60" className="mt-3 h-[60px] w-full" preserveAspectRatio="none">
        <path d="M0 52 L28 46 L56 48 L84 34 L112 38 L140 22 L170 18 L200 6 L200 60 L0 60 Z" fill="rgba(255,255,255,0.18)" className="sk-alan" />
        <path d="M0 52 L28 46 L56 48 L84 34 L112 38 L140 22 L170 18 L200 6" fill="none" stroke="#fff" strokeWidth="2" vectorEffect="non-scaling-stroke" pathLength={1} className="sk-cizgi" />
        <circle cx="200" cy="6" r="3.5" fill="#fff" className="sk-pop [transform-box:fill-box] [transform-origin:center]" style={gec(1.6)} />
      </svg>
    </div>
  );
}

/* ---------- Meta reklam ---------- */

/* Bütçe: reklamlar arasında dağılım, biri kapalı */
export function ButceDagilimi() {
  const rows = [
    { w: "w-[85%]", on: true, hi: true },
    { w: "w-[55%]", on: true },
    { w: "w-[22%]", on: false },
  ];
  return (
    <div className={`${PANEL} space-y-3`}>
      {rows.map((r, i) => (
        <div key={i} className="flex items-center gap-2.5">
          <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${r.on ? "bg-white" : "ring-1 ring-white/50"} ${r.hi ? "sk-nabiz" : ""}`}>
            {r.on ? (
              <Pause size={9} strokeWidth={3} className="fill-[#1a1a1a] text-[#1a1a1a]" />
            ) : (
              <Power size={10} strokeWidth={2.25} className="text-white/70" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <div className={`${LINE} mb-1.5 w-12`} />
            <div className="h-2 rounded-full bg-white/15">
              <div style={gec(i * 0.2)} className={`sk-x h-full rounded-full ${r.w} ${r.hi ? "bg-white" : r.on ? "bg-white/55" : "bg-white/25"}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* Hedef: iç içe halkalar, konum işareti ve kitle etiketleri */
export function HedefHalkalari() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-[124px] w-[124px] shrink-0">
        <span className="absolute inset-0 rounded-full ring-1 ring-white/35" />
        <span className="sk-dalga absolute inset-[18%] rounded-full ring-1 ring-white/70" />
        <span className="sk-dalga absolute inset-[18%] rounded-full ring-1 ring-white/70" style={gec(1.4)} />
        <span className="absolute inset-[18%] rounded-full bg-white/10 ring-1 ring-white/45" />
        <span className="absolute inset-[36%] rounded-full bg-white/25 ring-1 ring-white/60" />
        <span className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white">
          <MapPin size={12} strokeWidth={2.25} className="text-[#1a1a1a]" />
        </span>
        <span className="sk-pop absolute right-[12%] top-[14%] h-2 w-2 rounded-full bg-white" style={gec(0.5)} />
        <span className="sk-pop absolute bottom-[20%] left-[10%] h-1.5 w-1.5 rounded-full bg-white/70" style={gec(0.9)} />
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        {["w-14", "w-10", "w-12"].map((w, i) => (
          <span key={i} style={gec(0.3 + i * 0.25)} className={`sk-yukari flex h-6 items-center gap-1.5 rounded-full px-2 ${i === 0 ? "bg-white" : "ring-1 ring-white/50"}`}>
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${i === 0 ? "bg-[#1a1a1a]" : "bg-white"}`} />
            <span className={`h-[4px] rounded-full ${w} ${i === 0 ? "bg-[#1a1a1a]/60" : "bg-white/60"}`} />
          </span>
        ))}
      </div>
    </div>
  );
}

/* Rapor: halka grafik ve açıklama satırları */
export function HalkaRapor() {
  return (
    <div className={`${PANEL} flex items-center gap-4`}>
      <svg viewBox="0 0 42 42" className="h-[96px] w-[96px] shrink-0 -rotate-90">
        <circle cx="21" cy="21" r="15.9" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="6" />
        <circle cx="21" cy="21" r="15.9" fill="none" stroke="#fff" strokeWidth="6" strokeDasharray="52 48" pathLength={100} className="sk-donut" style={{ "--dash": "52 48" } as React.CSSProperties} />
        <circle cx="21" cy="21" r="15.9" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="6" strokeDasharray="28 72" strokeDashoffset="-52" pathLength={100} className="sk-donut" style={{ "--dash": "28 72", "--d": "0.5s" } as React.CSSProperties} />
      </svg>
      <div className="min-w-0 flex-1 space-y-3">
        {["bg-white", "bg-white/55", "bg-white/15"].map((c, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className={`h-2 w-2 shrink-0 rounded-[2px] ${c}`} />
            <div style={gec(0.3 + i * 0.2)} className={`${LINE} sk-x ${i === 0 ? "w-14 !bg-white/80" : i === 1 ? "w-10" : "w-12"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Grafik tasarım ---------- */

function Isaret({ dark = false, size = 22 }: { dark?: boolean; size?: number }) {
  const c = dark ? "#1a1a1a" : "#fff";
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <circle cx="9" cy="12" r="7" fill="none" stroke={c} strokeWidth="2.5" />
      <rect x="12" y="5" width="9" height="14" rx="2" fill={c} />
    </svg>
  );
}

/* Logo sistemi: ana logo, ters kullanım, sembol ve yatay versiyon */
export function LogoSistemi() {
  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="sk-yukari flex h-[62px] items-center justify-center gap-1.5 rounded-[4px] bg-white">
        <Isaret dark />
        <span className="h-[6px] w-10 rounded-full bg-[#1a1a1a]/70" />
      </div>
      <div className="sk-yukari flex h-[62px] items-center justify-center gap-1.5 rounded-[4px] bg-white/20" style={gec(0.2)}>
        <Isaret />
        <span className="h-[6px] w-10 rounded-full bg-white/80" />
      </div>
      <div className="sk-yukari flex h-[62px] items-center justify-center rounded-[4px] bg-white/20" style={gec(0.4)}>
        <span className="sk-don inline-flex"><Isaret size={30} /></span>
      </div>
      <div className="sk-yukari flex h-[62px] flex-col items-center justify-center gap-1.5 rounded-[4px] bg-white/60" style={gec(0.6)}>
        <Isaret dark size={18} />
        <span className="h-[4px] w-8 rounded-full bg-[#1a1a1a]/60" />
      </div>
    </div>
  );
}

/* Şablonlar: gönderi ve hikâye şablonları yan yana */
export function SablonSeti() {
  return (
    <div className="flex items-end justify-center gap-2">
      {[
        { h: "h-[96px] w-[76px]", img: "h-[52%]" },
        { h: "h-[132px] w-[76px]", img: "h-[60%]", on: true },
        { h: "h-[96px] w-[76px]", img: "h-[52%]" },
      ].map((t, i) => (
        <div key={i} style={gec(i * -0.6)} className={`sk-suzul flex flex-col overflow-hidden rounded-[6px] ${t.h} ${t.on ? "bg-white" : "bg-white/20 ring-1 ring-white/30"}`}>
          <div className={`${t.img} ${t.on ? "bg-[linear-gradient(140deg,#d9d9d9,#9a9a9a)]" : "bg-white/25"}`} />
          <div className="flex flex-1 flex-col justify-center gap-1 px-2">
            <span className={`h-[4px] w-10 rounded-full ${t.on ? "bg-[#1a1a1a]/70" : "bg-white/70"}`} />
            <span className={`h-[4px] w-7 rounded-full ${t.on ? "bg-[#1a1a1a]/35" : "bg-white/40"}`} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* Teslim dosyaları: format listesi ve renk kodları */
export function DosyaSeti() {
  return (
    <div className={PANEL}>
      <div className="space-y-1.5">
        {["AI", "PDF", "SVG", "PNG"].map((f, i) => (
          <div key={f} className="sk-yukari flex items-center gap-2" style={gec(i * 0.15)}>
            <span className={`w-9 rounded-[3px] py-0.5 text-center text-[9px] font-semibold tracking-[0.04em] ${i === 0 ? "bg-white text-[#1a1a1a]" : "bg-white/20 text-white"}`}>
              {f}
            </span>
            <div className={`${LINE} ${["w-20", "w-16", "w-24", "w-14"][i]}`} />
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-1.5">
        {["bg-white", "bg-[#d4d4d4]", "bg-[#8a8a8a]", "bg-[#3a3a3a]", "bg-[#093efe]"].map((c, i) => (
          <span key={c} style={gec(0.7 + i * 0.1)} className={`sk-pop h-5 flex-1 rounded-[3px] ring-1 ring-white/30 ${c}`} />
        ))}
      </div>
    </div>
  );
}
