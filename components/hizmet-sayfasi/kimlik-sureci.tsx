import { Check, FileText, X } from "lucide-react";

/* Grafik tasarım: kurumsal kimliğin nasıl oluştuğunu ve neler teslim edildiğini anlatan bölüm.
   Gerçek marka gösterilmez; tüm görseller soyut örneklerdir. Beyaz zemin üzerinde açık gri kartlar. */

const KOYU = "#1a1a1a";
const CAM = "rounded-[20px] bg-[#f2f4f7] p-5";
const LINE = "h-[5px] rounded-full bg-[#1a1a1a]/20";
const gec = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

function Baslik({ no, title, desc }: { no: string; title: string; desc: string }) {
  return (
    <div className="mt-5">
      <p className="text-[12px] font-medium text-[#1a1a1a]/50">{no}</p>
      <h3 className="mt-1 text-[19px] font-medium tracking-[-0.02em] text-[#1a1a1a]">{title}</h3>
      <p className="mt-2 text-[14px] leading-[1.6] text-[#1a1a1a]/65">{desc}</p>
    </div>
  );
}

/* Soyut logo işaretleri: üç farklı tasarım yönü. `acik`: koyu zemin üzerinde beyaz çizilir */
function Isaret({ tip, acik = false }: { tip: number; acik?: boolean }) {
  const c = acik ? "#fff" : KOYU;
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden>
      {tip === 0 && <circle cx="16" cy="16" r="11" fill="none" stroke={c} strokeWidth="4" />}
      {tip === 1 && (
        <>
          <rect x="5" y="5" width="13" height="22" rx="3" fill={c} />
          <circle cx="22" cy="16" r="6" fill={c} opacity=".55" />
        </>
      )}
      {tip === 2 && <path d="M16 4 L28 27 H4 Z" fill="none" stroke={c} strokeWidth="3.5" strokeLinejoin="round" />}
    </svg>
  );
}

/* 1) Tasarım yönleri: üç seçenek, biri seçilmiş */
function Yonler() {
  return (
    <div className="grid grid-cols-3 gap-2.5">
      {[0, 1, 2].map((i) => {
        const secili = i === 1;
        return (
          <div
            key={i}
            className={`sk-yukari relative flex h-[118px] flex-col items-center justify-center gap-2.5 rounded-[12px] ${secili ? "bg-[#1a1a1a] text-white" : "bg-white"}`}
            style={gec(i * 0.15)}
          >
            {secili && (
              <span className="sk-pop absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-white" style={gec(0.8)}>
                <Check size={11} strokeWidth={3} className="text-[#1a1a1a]" />
              </span>
            )}
            <Isaret tip={i} acik={secili} />
            <span className={`h-[5px] w-12 rounded-full ${secili ? "bg-white/60" : "bg-[#1a1a1a]/20"}`} />
            <span className={`text-[10px] font-medium ${secili ? "text-white/60" : "text-[#1a1a1a]/50"}`}>Yön {["A", "B", "C"][i]}</span>
          </div>
        );
      })}
    </div>
  );
}

/* 2) Renk ve tipografi */
function RenkTipo() {
  return (
    <div className="flex h-[118px] gap-3">
      <div className="flex flex-1 flex-col justify-between rounded-[12px] bg-white p-3">
        <span className="text-[38px] font-medium leading-none tracking-[-0.04em] text-[#1a1a1a]">Aa</span>
        <div className="space-y-1.5">
          <div className={`${LINE} sk-x w-16 !bg-[#1a1a1a]/70`} />
          <div className={`${LINE} sk-x w-10`} style={gec(0.2)} />
        </div>
      </div>
      <div className="grid w-[46%] grid-cols-2 gap-1.5">
        {["bg-white", "bg-[#bdbdbd]", "bg-[#6b6b6b]", "bg-[#093efe]"].map((c, i) => (
          <span key={c} className={`sk-pop rounded-[8px] ring-1 ring-black/5 ${c}`} style={gec(i * 0.12)} />
        ))}
      </div>
    </div>
  );
}

/* 3) Uygulamalar: kartvizit ve sosyal medya gönderisi */
function Uygulamalar() {
  return (
    <div className="relative h-[118px]">
      <div className="sk-suzul absolute left-1 top-3 flex h-[64px] w-[112px] -rotate-6 flex-col justify-between rounded-[6px] bg-white p-2.5 shadow-[0_10px_24px_rgba(0,0,0,0.12)]">
        <Isaret tip={1} />
        <div className="space-y-1">
          <span className="block h-[4px] w-12 rounded-full bg-[#1a1a1a]/60" />
          <span className="block h-[4px] w-8 rounded-full bg-[#1a1a1a]/30" />
        </div>
      </div>
      <div className="sk-suzul absolute right-1 top-0 h-[112px] w-[92px] overflow-hidden rounded-[8px] bg-[#1a1a1a] shadow-[0_10px_24px_rgba(0,0,0,0.15)]" style={gec(-1.8)}>
        <div className="flex h-[62%] items-center justify-center bg-white/10">
          <Isaret tip={1} acik />
        </div>
        <div className="space-y-1 p-2">
          <span className="block h-[4px] w-12 rounded-full bg-white/70" />
          <span className="block h-[4px] w-8 rounded-full bg-white/40" />
        </div>
      </div>
    </div>
  );
}

/* 4) Kullanım kılavuzu: doğru ve yanlış kullanım */
function Kilavuz() {
  return (
    <div className="grid h-[118px] grid-cols-2 gap-2.5">
      {[true, false].map((dogru) => (
        <div key={String(dogru)} className="relative flex items-center justify-center rounded-[12px] bg-white">
          <span className={dogru ? "" : "scale-x-[1.6] opacity-50"}>
            <Isaret tip={1} />
          </span>
          <span className={`absolute bottom-2 right-2 flex h-5 w-5 items-center justify-center rounded-full ${dogru ? "bg-[#1a1a1a]" : "ring-1 ring-[#1a1a1a]/30"}`}>
            {dogru ? <Check size={11} strokeWidth={3} className="text-white" /> : <X size={11} strokeWidth={2.5} className="text-[#1a1a1a]/60" />}
          </span>
        </div>
      ))}
    </div>
  );
}

/* 5) Teslim dosyaları */
function Dosyalar() {
  return (
    <div className="grid h-[118px] grid-cols-4 gap-2">
      {["AI", "PDF", "SVG", "PNG"].map((f, i) => (
        <div
          key={f}
          className={`sk-yukari flex flex-col items-center justify-center gap-2 rounded-[12px] ${i === 0 ? "bg-[#1a1a1a] text-white" : "bg-white text-[#1a1a1a]"}`}
          style={gec(i * 0.12)}
        >
          <FileText size={18} strokeWidth={1.75} />
          <span className="text-[11px] font-semibold tracking-[0.04em]">{f}</span>
        </div>
      ))}
    </div>
  );
}

const ADIMLAR = ["Ön görüşme", "Marka tanımı", "Tasarım yönleri", "Geliştirme", "Teslim"];

export default function KimlikSureci() {
  return (
    <section aria-labelledby="grafik-surec" className="px-5 pb-20 md:px-10 md:pb-28">
      <div className="mx-auto max-w-[620px] text-center text-[#1a1a1a]">
        <p className="text-[14px] text-[#1a1a1a]/55">Hizmet kapsamı</p>
        <h2 id="grafik-surec" className="mt-3 text-[30px] font-medium leading-[1.1] tracking-[-0.03em] md:text-[40px]">
          Kurumsal kimliğiniz nasıl oluşur?
        </h2>
        <p className="mt-4 text-[16px] leading-relaxed text-[#1a1a1a]/70">
          Markanızı tanımakla başlayan süreç, tüm mecralarda kullanılabilecek eksiksiz bir kimlik sistemiyle tamamlanır.
        </p>
      </div>

      <ol className="mx-auto mt-8 flex max-w-[860px] flex-wrap justify-center gap-2">
        {ADIMLAR.map((a, i) => (
          <li key={a} className="flex items-center gap-2 rounded-full bg-[#f2f4f7] py-1.5 pl-1.5 pr-4 text-[14px] text-[#1a1a1a]">
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[12px] font-semibold ${i === ADIMLAR.length - 1 ? "bg-[#1a1a1a] text-white" : "bg-white text-[#1a1a1a]"}`}>
              {i + 1}
            </span>
            {a}
          </li>
        ))}
      </ol>

      {/* Kapsam kutuları */}
      <div className="mx-auto mt-10 grid max-w-[1100px] gap-4 md:grid-cols-2 lg:grid-cols-6">
        <div className={`${CAM} lg:col-span-3`}>
          <Yonler />
          <Baslik no="01" title="Tasarım yönleri" desc="Markanızın değerlerine göre birkaç farklı logo yönü geliştirir, en doğru olanını sizinle birlikte seçeriz." />
        </div>
        <div className={`${CAM} lg:col-span-3`}>
          <RenkTipo />
          <Baslik no="02" title="Renk ve tipografi" desc="Ana ve yardımcı renkler ile yazı karakterleri, markanın karakterini her ekranda ve baskıda aynı şekilde yansıtır." />
        </div>
        <div className={`${CAM} lg:col-span-2`}>
          <Uygulamalar />
          <Baslik no="03" title="Uygulamalar" desc="Kartvizitten sosyal medya gönderisine kadar kimliğin gerçek kullanım örnekleri hazırlanır." />
        </div>
        <div className={`${CAM} lg:col-span-2`}>
          <Kilavuz />
          <Baslik no="04" title="Kullanım kılavuzu" desc="Logonun doğru ve yanlış kullanımları, boşluk ve renk kuralları tek bir belgede toplanır." />
        </div>
        <div className={`${CAM} md:col-span-2 lg:col-span-2`}>
          <Dosyalar />
          <Baslik no="05" title="Kaynak dosyalar" desc="Tüm dosyalar baskı ve dijital kullanım için teslim edilir; hakları tamamen size aittir." />
        </div>
      </div>
    </section>
  );
}
