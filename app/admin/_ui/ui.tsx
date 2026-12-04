"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from "react";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Check,
  ImagePlus,
  Loader2,
  Plus,
  Trash2,
  X,
  type LucideIcon,
} from "lucide-react";
import { gorselYukle } from "./supabase";

/* Admin panelinin ortak arayüz parçaları. Sitenin müşteri tarafıyla aynı dil:
   beyaz zemin, #1a1a1a yazı, #6b6b6b ikincil yazı, #f2f4f7 gri kutular, siyah hap butonlar. */

export const IKON = { size: 18, strokeWidth: 1.75 } as const;

/* ---------- Butonlar ---------- */
type ButonVaryant = "siyah" | "gri" | "beyaz" | "tehlike";
const BUTON: Record<ButonVaryant, string> = {
  siyah: "bg-[#1a1a1a] text-white hover:bg-[#1a1a1a]/85",
  gri: "bg-[#f2f4f7] text-[#1a1a1a] hover:bg-[#e6e9ee]",
  beyaz: "bg-white text-[#1a1a1a] ring-1 ring-inset ring-[#e4e7ec] hover:bg-[#f7f8fa]",
  tehlike: "bg-[#fdecec] text-[#b42318] hover:bg-[#fadcdc]",
};

export function butonSinifi(varyant: ButonVaryant = "siyah", kucuk = false) {
  return `inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
    kucuk ? "h-9 px-4 text-[14px]" : "h-11 px-5 text-[15px]"
  } ${BUTON[varyant]}`;
}

export function Buton({
  varyant = "siyah",
  kucuk,
  ikon: Ikon,
  yukleniyor,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & { varyant?: ButonVaryant; kucuk?: boolean; ikon?: LucideIcon; yukleniyor?: boolean }) {
  return (
    <button
      type="button"
      {...props}
      disabled={props.disabled || yukleniyor}
      className={`${butonSinifi(varyant, kucuk)} ${className}`}
    >
      {yukleniyor ? <Loader2 {...IKON} size={16} className="animate-spin" aria-hidden /> : Ikon && <Ikon {...IKON} size={16} aria-hidden />}
      {children}
    </button>
  );
}

export function ButonLink({
  varyant = "siyah",
  kucuk,
  ikon: Ikon,
  children,
  className = "",
  ...props
}: ComponentProps<typeof Link> & { varyant?: ButonVaryant; kucuk?: boolean; ikon?: LucideIcon }) {
  return (
    <Link {...props} className={`${butonSinifi(varyant, kucuk)} ${className}`}>
      {Ikon && <Ikon {...IKON} size={16} aria-hidden />}
      {children}
    </Link>
  );
}

/* Sadece ikonlu yuvarlak buton (sırala, sil vb.) */
export function IkonButon({
  ikon: Ikon,
  etiket,
  tehlike,
  className = "",
  ...props
}: ComponentProps<"button"> & { ikon: LucideIcon; etiket: string; tehlike?: boolean }) {
  return (
    <button
      type="button"
      aria-label={etiket}
      title={etiket}
      {...props}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#6b6b6b] transition-colors disabled:opacity-30 disabled:hover:bg-transparent ${
        tehlike ? "hover:bg-[#fdecec] hover:text-[#b42318]" : "hover:bg-[#e6e9ee] hover:text-[#1a1a1a]"
      } ${className}`}
    >
      <Ikon {...IKON} size={17} aria-hidden />
    </button>
  );
}

/* ---------- Sayfa başı ---------- */
export function SayfaBasi({
  ust,
  baslik,
  aciklama,
  children,
}: {
  ust?: ReactNode;
  baslik: string;
  aciklama?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-[640px]">
        {ust && <div className="text-[14px] text-[#6b6b6b]">{ust}</div>}
        <h1 className="mt-2 text-[30px] font-semibold leading-[1.1] tracking-[-0.035em] text-[#1a1a1a] md:text-[38px]">{baslik}</h1>
        {aciklama && <p className="mt-3 text-[15px] leading-[1.6] text-[#6b6b6b] md:text-[16px]">{aciklama}</p>}
      </div>
      {children && <div className="flex shrink-0 flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}

/* ---------- Kutular ---------- */
export function Kutu({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[20px] bg-[#f2f4f7] p-5 md:p-6 ${className}`}>{children}</div>;
}

export function Bolum({ baslik, aciklama, children, sag }: { baslik: string; aciklama?: ReactNode; children: ReactNode; sag?: ReactNode }) {
  return (
    <section className="rounded-[24px] bg-[#f2f4f7] p-5 md:p-7">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[18px] font-medium tracking-[-0.02em] text-[#1a1a1a]">{baslik}</h2>
          {aciklama && <p className="mt-1 text-[14px] leading-[1.55] text-[#6b6b6b]">{aciklama}</p>}
        </div>
        {sag}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function Rozet({ children, ton = "gri" }: { children: ReactNode; ton?: "gri" | "siyah" | "yesil" | "mavi" }) {
  const renk = {
    gri: "bg-white text-[#6b6b6b] ring-1 ring-inset ring-[#e4e7ec]",
    siyah: "bg-[#1a1a1a] text-white",
    yesil: "bg-[#e7f6ec] text-[#16794a]",
    mavi: "bg-[#e8eeff] text-[#093efe]",
  }[ton];
  return <span className={`inline-flex h-6 items-center gap-1 rounded-full px-2.5 text-[12.5px] ${renk}`}>{children}</span>;
}

export function Bos({ ikon: Ikon, baslik, aciklama, children }: { ikon: LucideIcon; baslik: string; aciklama?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-[24px] bg-[#f2f4f7] px-6 py-16 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#1a1a1a]">
        <Ikon {...IKON} aria-hidden />
      </span>
      <p className="mt-4 text-[17px] font-medium text-[#1a1a1a]">{baslik}</p>
      {aciklama && <p className="mt-1 max-w-[420px] text-[15px] leading-[1.55] text-[#6b6b6b]">{aciklama}</p>}
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}

export function Uyari({ children, ton = "sari" }: { children: ReactNode; ton?: "sari" | "kirmizi" }) {
  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-[16px] px-4 py-3.5 text-[14.5px] leading-[1.55] ${
        ton === "kirmizi" ? "bg-[#fdecec] text-[#b42318]" : "bg-[#fff6e5] text-[#8a5300]"
      }`}
    >
      <AlertTriangle {...IKON} size={17} className="mt-0.5 shrink-0" aria-hidden />
      <div>{children}</div>
    </div>
  );
}

export function Yukleniyor({ satir = 4 }: { satir?: number }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Yükleniyor">
      {Array.from({ length: satir }, (_, i) => (
        <div key={i} className="h-[76px] animate-pulse rounded-[20px] bg-[#f2f4f7]" />
      ))}
    </div>
  );
}

/* ---------- Form alanları ---------- */
export const GIRDI =
  "w-full rounded-[12px] border border-[#e4e7ec] bg-white px-4 text-[15px] text-[#1a1a1a] outline-none transition-colors placeholder:text-[#9a9a9a] focus:border-[#1a1a1a]";

export function Alan({
  etiket,
  ipucu,
  sayac,
  children,
  className = "",
}: {
  etiket: string;
  ipucu?: ReactNode;
  sayac?: { deger: number; sinir: number };
  children: (id: string) => ReactNode;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[14px] font-medium text-[#1a1a1a]">
          {etiket}
        </label>
        {sayac && (
          <span className={`text-[12.5px] tabular-nums ${sayac.deger > sayac.sinir ? "text-[#b42318]" : "text-[#9a9a9a]"}`}>
            {sayac.deger}/{sayac.sinir}
          </span>
        )}
      </div>
      {children(id)}
      {ipucu && <p className="mt-1.5 text-[13px] leading-[1.5] text-[#6b6b6b]">{ipucu}</p>}
    </div>
  );
}

export function Girdi({ className = "", ...props }: ComponentProps<"input">) {
  return <input {...props} className={`${GIRDI} h-11 ${className}`} />;
}

export function MetinAlani({ className = "", ...props }: ComponentProps<"textarea">) {
  return <textarea {...props} className={`${GIRDI} block min-h-[96px] resize-y py-3 leading-[1.6] ${className}`} />;
}

/* Açık/kapalı anahtarı */
export function Anahtar({
  acik,
  degisti,
  etiket,
  aciklama,
}: {
  acik: boolean;
  degisti: (v: boolean) => void;
  etiket: string;
  aciklama?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={acik}
      onClick={() => degisti(!acik)}
      className="flex w-full items-center justify-between gap-4 rounded-[14px] bg-white px-4 py-3 text-left ring-1 ring-inset ring-[#e4e7ec]"
    >
      <span>
        <span className="block text-[15px] text-[#1a1a1a]">{etiket}</span>
        {aciklama && <span className="mt-0.5 block text-[13px] text-[#6b6b6b]">{aciklama}</span>}
      </span>
      <span className={`relative h-6 w-10 shrink-0 rounded-full transition-colors ${acik ? "bg-[#1a1a1a]" : "bg-[#d0d5dd]"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${acik ? "translate-x-[18px]" : "translate-x-0.5"}`} />
      </span>
    </button>
  );
}

/* Hap seçenekler (tek ya da çoklu seçim) */
export function Secenekler({
  secenekler,
  secili,
  degisti,
}: {
  secenekler: string[];
  secili: string[];
  degisti: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {secenekler.map((s) => {
        const aktif = secili.includes(s);
        return (
          <button
            key={s}
            type="button"
            aria-pressed={aktif}
            onClick={() => degisti(s)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[14px] transition-colors ${
              aktif ? "bg-[#1a1a1a] text-white" : "bg-white text-[#1a1a1a] ring-1 ring-inset ring-[#e4e7ec] hover:bg-[#f7f8fa]"
            }`}
          >
            {aktif && <Check {...IKON} size={14} aria-hidden />}
            {s}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Görsel alanı: yükle ya da adres yapıştır ---------- */
export function GorselAlani({
  deger,
  degisti,
  klasor,
  koyu,
  oran = "aspect-[16/10]",
  kucuk,
}: {
  deger: string;
  degisti: (v: string) => void;
  klasor: string;
  /** Beyaz logolar koyu zeminde önizlenir */
  koyu?: boolean;
  oran?: string;
  kucuk?: boolean;
}) {
  const girdi = useRef<HTMLInputElement>(null);
  const [yukleniyor, setYukleniyor] = useState(false);
  const [hata, setHata] = useState("");

  const sec = async (dosya: File | undefined) => {
    if (!dosya) return;
    if (!dosya.type.startsWith("image/")) return setHata("Sadece görsel dosyası yükleyebilirsiniz.");
    if (dosya.size > 5 * 1024 * 1024) return setHata("Görsel en fazla 5 MB olabilir.");
    setHata("");
    setYukleniyor(true);
    try {
      degisti(await gorselYukle(dosya, klasor));
    } catch (e) {
      setHata(e instanceof Error ? e.message : "Görsel yüklenemedi.");
    } finally {
      setYukleniyor(false);
      if (girdi.current) girdi.current.value = "";
    }
  };

  return (
    <div>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          sec(e.dataTransfer.files[0]);
        }}
        className={`relative flex ${oran} items-center justify-center overflow-hidden rounded-[16px] ring-1 ring-inset ring-[#e4e7ec] ${
          koyu ? "bg-[#0c0c0d]" : "bg-white"
        }`}
      >
        {deger ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={deger} alt="" className={kucuk ? "max-h-[60%] max-w-[70%] object-contain" : "h-full w-full object-cover"} />
        ) : (
          <span className={`flex flex-col items-center gap-2 text-[14px] ${koyu ? "text-white/60" : "text-[#6b6b6b]"}`}>
            <ImagePlus {...IKON} size={22} aria-hidden />
            Görseli sürükleyip bırakın
          </span>
        )}
        {yukleniyor && (
          <span className="absolute inset-0 flex items-center justify-center bg-white/70">
            <Loader2 {...IKON} className="animate-spin" aria-hidden />
          </span>
        )}
      </div>
      <div className="mt-2.5 flex flex-wrap gap-2">
        <Buton varyant="beyaz" kucuk ikon={ImagePlus} yukleniyor={yukleniyor} onClick={() => girdi.current?.click()}>
          {deger ? "Değiştir" : "Görsel yükle"}
        </Buton>
        {deger && (
          <Buton varyant="beyaz" kucuk ikon={X} onClick={() => degisti("")}>
            Kaldır
          </Buton>
        )}
      </div>
      <input ref={girdi} type="file" accept="image/*" className="hidden" onChange={(e) => sec(e.target.files?.[0])} />
      <Girdi
        className="mt-2.5 !h-10 text-[13.5px]"
        value={deger}
        onChange={(e) => degisti(e.target.value)}
        placeholder="ya da görsel adresi: /klasor/gorsel.webp veya https://…"
        aria-label="Görsel adresi"
      />
      {hata && <p className="mt-1.5 text-[13px] text-[#b42318]">{hata}</p>}
    </div>
  );
}

/* ---------- Liste düzenleyiciler ---------- */
export function tasi<T>(liste: T[], i: number, yon: -1 | 1): T[] {
  const j = i + yon;
  if (j < 0 || j >= liste.length) return liste;
  const yeni = [...liste];
  [yeni[i], yeni[j]] = [yeni[j], yeni[i]];
  return yeni;
}

/* Satır satır metin listesi (madde işaretleri, paket kapsamı vb.) */
export function MetinListesi({
  degerler,
  degisti,
  ekleEtiketi = "Madde ekle",
  yerTutucu,
}: {
  degerler: string[];
  degisti: (v: string[]) => void;
  ekleEtiketi?: string;
  yerTutucu?: string;
}) {
  return (
    <div className="space-y-2">
      {degerler.map((d, i) => (
        <div key={i} className="flex items-center gap-1">
          <Girdi value={d} placeholder={yerTutucu} onChange={(e) => degisti(degerler.map((x, k) => (k === i ? e.target.value : x)))} />
          <IkonButon ikon={ArrowUp} etiket="Yukarı taşı" disabled={i === 0} onClick={() => degisti(tasi(degerler, i, -1))} />
          <IkonButon ikon={ArrowDown} etiket="Aşağı taşı" disabled={i === degerler.length - 1} onClick={() => degisti(tasi(degerler, i, 1))} />
          <IkonButon ikon={Trash2} etiket="Sil" tehlike onClick={() => degisti(degerler.filter((_, k) => k !== i))} />
        </div>
      ))}
      <Buton varyant="beyaz" kucuk ikon={Plus} onClick={() => degisti([...degerler, ""])}>
        {ekleEtiketi}
      </Buton>
    </div>
  );
}

/* Nesne listesi: her öğe beyaz bir kartta, sırala/sil düğmeleriyle */
export function NesneListesi<T>({
  degerler,
  degisti,
  yeni,
  ekleEtiketi,
  baslik,
  ekleKapali,
  silKapali,
  children,
}: {
  degerler: T[];
  degisti: (v: T[]) => void;
  yeni: () => T;
  ekleEtiketi: string;
  baslik: (o: T, i: number) => string;
  ekleKapali?: boolean;
  silKapali?: boolean;
  children: (o: T, guncelle: (parca: Partial<T>) => void, i: number) => ReactNode;
}) {
  return (
    <div className="space-y-3">
      {degerler.map((o, i) => (
        <div key={i} className="rounded-[18px] bg-white p-4 ring-1 ring-inset ring-[#e4e7ec] md:p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-[14px] text-[#6b6b6b]">{baslik(o, i)}</p>
            {!silKapali && (
              <div className="flex">
                <IkonButon ikon={ArrowUp} etiket="Yukarı taşı" disabled={i === 0} onClick={() => degisti(tasi(degerler, i, -1))} />
                <IkonButon ikon={ArrowDown} etiket="Aşağı taşı" disabled={i === degerler.length - 1} onClick={() => degisti(tasi(degerler, i, 1))} />
                <IkonButon ikon={Trash2} etiket="Sil" tehlike onClick={() => degisti(degerler.filter((_, k) => k !== i))} />
              </div>
            )}
          </div>
          <div className="space-y-4">
            {children(o, (parca) => degisti(degerler.map((x, k) => (k === i ? { ...x, ...parca } : x))), i)}
          </div>
        </div>
      ))}
      {!ekleKapali && (
        <Buton varyant="beyaz" kucuk ikon={Plus} onClick={() => degisti([...degerler, yeni()])}>
          {ekleEtiketi}
        </Buton>
      )}
    </div>
  );
}

/* ---------- Pencereler ---------- */
function useEsc(acik: boolean, kapat: () => void) {
  useEffect(() => {
    if (!acik) return;
    const tus = (e: KeyboardEvent) => e.key === "Escape" && kapat();
    window.addEventListener("keydown", tus);
    return () => window.removeEventListener("keydown", tus);
  }, [acik, kapat]);
}

/* Sağdan açılan düzenleme paneli */
export function Cekmece({
  acik,
  kapat,
  baslik,
  children,
  alt,
}: {
  acik: boolean;
  kapat: () => void;
  baslik: string;
  children: ReactNode;
  alt?: ReactNode;
}) {
  useEsc(acik, kapat);
  if (!acik) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={baslik}>
      <button type="button" aria-label="Kapat" className="absolute inset-0 bg-[#0c0c0d]/30" onClick={kapat} />
      <div className="relative flex h-full w-full max-w-[560px] flex-col bg-white shadow-[0_0_60px_rgba(0,0,0,0.15)] sm:m-3 sm:h-[calc(100%-24px)] sm:rounded-[24px]">
        <div className="flex items-center justify-between gap-4 px-6 pb-2 pt-5">
          <h2 className="text-[20px] font-semibold tracking-[-0.03em] text-[#1a1a1a]">{baslik}</h2>
          <IkonButon ikon={X} etiket="Kapat" onClick={kapat} />
        </div>
        <div className="flex-1 overflow-y-auto px-6 pb-6 pt-3">{children}</div>
        {alt && <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#ececec] px-6 py-4">{alt}</div>}
      </div>
    </div>
  );
}

/* Silme onayı */
export function OnayPenceresi({
  acik,
  baslik,
  metin,
  onayEtiketi = "Sil",
  yukleniyor,
  onayla,
  vazgec,
}: {
  acik: boolean;
  baslik: string;
  metin: ReactNode;
  onayEtiketi?: string;
  yukleniyor?: boolean;
  onayla: () => void;
  vazgec: () => void;
}) {
  useEsc(acik, vazgec);
  if (!acik) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" role="alertdialog" aria-modal="true" aria-label={baslik}>
      <button type="button" aria-label="Vazgeç" className="absolute inset-0 bg-[#0c0c0d]/30" onClick={vazgec} />
      <div className="relative w-full max-w-[420px] rounded-[24px] bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fdecec] text-[#b42318]">
          <Trash2 {...IKON} aria-hidden />
        </span>
        <h2 className="mt-4 text-[19px] font-semibold tracking-[-0.02em] text-[#1a1a1a]">{baslik}</h2>
        <div className="mt-2 text-[15px] leading-[1.6] text-[#6b6b6b]">{metin}</div>
        <div className="mt-6 flex justify-end gap-2">
          <Buton varyant="gri" onClick={vazgec}>
            Vazgeç
          </Buton>
          <Buton varyant="tehlike" yukleniyor={yukleniyor} onClick={onayla}>
            {onayEtiketi}
          </Buton>
        </div>
      </div>
    </div>
  );
}

/* ---------- Bildirim ---------- */
type BildirimTuru = "basari" | "hata";
export function bildir(mesaj: string, tur: BildirimTuru = "basari") {
  window.dispatchEvent(new CustomEvent("admin-bildirim", { detail: { mesaj, tur } }));
}

export function Bildirimler() {
  const [liste, setListe] = useState<{ id: number; mesaj: string; tur: BildirimTuru }[]>([]);
  useEffect(() => {
    const dinle = (e: Event) => {
      const { mesaj, tur } = (e as CustomEvent).detail;
      const id = Date.now() + Math.random();
      setListe((l) => [...l, { id, mesaj, tur }]);
      setTimeout(() => setListe((l) => l.filter((b) => b.id !== id)), tur === "hata" ? 6000 : 3200);
    };
    window.addEventListener("admin-bildirim", dinle);
    return () => window.removeEventListener("admin-bildirim", dinle);
  }, []);
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[70] flex w-[min(92vw,440px)] -translate-x-1/2 flex-col gap-2" aria-live="polite">
      {liste.map((b) => (
        <div
          key={b.id}
          className={`pointer-events-auto flex items-center gap-2.5 rounded-full px-5 py-3 text-[14.5px] shadow-[0_12px_30px_rgba(0,0,0,0.18)] ${
            b.tur === "hata" ? "bg-[#b42318] text-white" : "bg-[#1a1a1a] text-white"
          }`}
        >
          {b.tur === "hata" ? <AlertTriangle {...IKON} size={16} aria-hidden /> : <Check {...IKON} size={16} aria-hidden />}
          {b.mesaj}
        </div>
      ))}
    </div>
  );
}

/* Tarih biçimi: 4 Ara 2026 */
export function tarih(t: string | null | undefined, saatli = false) {
  if (!t) return "";
  return new Date(t).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(saatli ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
}
