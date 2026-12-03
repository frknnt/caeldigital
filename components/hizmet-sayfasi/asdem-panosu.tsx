/* Grafik tasarım sayfa başı görseli: Asdem kurumsal kimlik panosu.
   Sade ve animasyonsuz; logo, kartvizit ve renk paleti bir arada gösterilir.
   Logo dosyasından yalnızca kırmızı işaret kırpılarak kullanılır; "AS-DEM" yazısı geniş,
   geometrik ve yatay çizgisiz A'lı bir yazı stiliyle SVG olarak çizilir. */

const LOGO = "/asdemlogo.jpeg";
const KIRMIZI = "#e31e24";

/* asdemlogo.jpeg (1088x944) içinde işaretin bulunduğu alan */
const KIRP = { x: 190, y: 180, w: 700, h: 385, W: 1088, H: 944 };

/* ton: renkli (asıl), siyah (tek renk) ya da beyaz (koyu zeminde negatif) */
function Isaret({ className = "", ton = "renkli" }: { className?: string; ton?: "renkli" | "siyah" | "beyaz" }) {
  return (
    <span
      className={`block bg-no-repeat ${ton === "beyaz" ? "mix-blend-screen" : "mix-blend-multiply"} ${className}`}
      style={{
        filter: ton === "siyah" ? "grayscale(1) contrast(3)" : ton === "beyaz" ? "grayscale(1) contrast(3) invert(1)" : undefined,
        aspectRatio: `${KIRP.w} / ${KIRP.h}`,
        backgroundImage: `url(${LOGO})`,
        backgroundSize: `${(KIRP.W / KIRP.w) * 100}% auto`,
        backgroundPosition: `${(KIRP.x / (KIRP.W - KIRP.w)) * 100}% ${(KIRP.y / (KIRP.H - KIRP.h)) * 100}%`,
      }}
    />
  );
}

/* AS-DEM yazısı: kalın, geniş ve geometrik harfler */
function Yazi({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 378 60" className={className} aria-hidden>
      <g fill="currentColor">
        {/* A: yatay çizgisiz */}
        <path d="M0 60 L28 0 H36 L64 60 H52 L32 18 L12 60 Z" />
        {/* tire */}
        <rect x="144" y="25" width="20" height="10" />
        {/* M */}
        <path d="M308 60 V0 H318 L343 28 L368 0 H378 V60 H368 V16 L343 44 L318 16 V60 Z" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="10">
        {/* S */}
        <path d="M132 5 H90 Q81 5 81 14 V21 Q81 30 90 30 H118 Q127 30 127 39 V46 Q127 55 118 55 H76" />
        {/* D */}
        <path d="M181 5 H214 Q229 5 229 20 V40 Q229 55 214 55 H181 Z" />
        {/* E */}
        <path d="M296 5 H251 V55 H296 M251 30 H290" />
      </g>
    </svg>
  );
}

function Kutu({ baslik, aciklama, children }: { baslik: string; aciklama: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5 rounded-[16px] bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
      <div>
        <p className="text-[13px] font-medium text-[#1a1a1a]">{baslik}</p>
        <p className="mt-0.5 text-[11px] leading-[1.4] text-[#1a1a1a]/55">{aciklama}</p>
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
}

const VARYASYON = [
  { ad: "Ana logo", zemin: "bg-white ring-1 ring-black/[0.07]", ton: "renkli" as const },
  { ad: "Tek renk", zemin: "bg-[#f2f2f2]", ton: "siyah" as const },
  { ad: "Negatif", zemin: "bg-[#1a1a1a]", ton: "beyaz" as const },
];

const RENKLER = [
  { ad: "Kırmızı", rol: "Ana renk", stil: { backgroundColor: KIRMIZI } },
  { ad: "Siyah", rol: "Metin", stil: { backgroundColor: "#1a1a1a" } },
  { ad: "Gri", rol: "Zemin", stil: { backgroundColor: "#d9d9d9" } },
];

export default function AsdemPanosu() {
  return (
    <div
      role="img"
      aria-label="Asdem kurumsal kimlik çalışması: logo, logo varyasyonları, renk paleti ve yazı karakteri"
      className="grid gap-3 rounded-[24px] bg-[#efefef] p-3 sm:grid-cols-2 sm:p-4 md:h-full"
    >
      {/* Ana logo: işaret ve yazı aynı genişlikte */}
      <div className="flex min-h-[220px] items-center justify-center rounded-[16px] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.06)] sm:row-span-2">
        <div className="flex w-[78%] max-w-[230px] flex-col items-center gap-4">
          <Isaret className="w-full" />
          <Yazi className="w-[97%] text-[#1a1a1a]" />
        </div>
      </div>

      {/* Logo varyasyonları */}
      <Kutu baslik="Logo varyasyonları" aciklama="Her zemin ve kullanım alanı için ayrı versiyon">
        <div className="grid grid-cols-3 gap-1.5">
          {VARYASYON.map((v) => (
            <div key={v.ad}>
              <div className={`flex h-11 items-center justify-center rounded-[8px] ${v.zemin}`}>
                <Isaret className="w-[58%]" ton={v.ton} />
              </div>
              <p className="mt-1 text-center text-[10px] text-[#1a1a1a]/55">{v.ad}</p>
            </div>
          ))}
        </div>
      </Kutu>

      {/* Renk ve tipografi */}
      <Kutu baslik="Renk ve tipografi" aciklama="Markanın tüm mecralarda kullanacağı palet ve yazı stili">
        <div className="flex items-end justify-between gap-3">
          <div className="grid grid-cols-3 gap-3">
            {RENKLER.map((c) => (
              <div key={c.ad} className="w-12">
                <span className="block h-7 w-7 rounded-full ring-1 ring-black/[0.07]" style={c.stil} />
                <p className="mt-1 text-[10px] font-medium text-[#1a1a1a]">{c.ad}</p>
                <p className="whitespace-nowrap text-[9px] text-[#1a1a1a]/50">{c.rol}</p>
              </div>
            ))}
          </div>
          <div className="flex w-max flex-col">
            <Yazi className="w-0 min-w-full text-[#1a1a1a]" />
            <p className="mt-1.5 whitespace-nowrap text-[10px] text-[#1a1a1a]/50">Başlık yazısı</p>
          </div>
        </div>
      </Kutu>
    </div>
  );
}
