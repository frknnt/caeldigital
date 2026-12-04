"use client";

import { useEffect, useMemo, useState } from "react";
import { Inbox, Mail, MailOpen, Phone, Search, Trash2 } from "lucide-react";
import { hataMetni, supabase } from "../_ui/supabase";
import { Bos, Buton, Cekmece, IKON, OnayPenceresi, SayfaBasi, Uyari, Yukleniyor, bildir, tarih } from "../_ui/ui";

type Mesaj = {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  subject: string | null;
  message: string;
  is_read: boolean;
  read_at: string | null;
  opened_count: number | null;
  created_at: string;
};

const sayacBildir = () => window.dispatchEvent(new Event("admin-mesaj-degisti"));

export default function Mesajlar() {
  const [mesajlar, setMesajlar] = useState<Mesaj[] | null>(null);
  const [hata, setHata] = useState("");
  const [filtre, setFiltre] = useState<"hepsi" | "okunmamis">("hepsi");
  const [arama, setArama] = useState("");
  const [acik, setAcik] = useState<Mesaj | null>(null);
  const [silinecek, setSilinecek] = useState<Mesaj | null>(null);
  const [siliniyor, setSiliniyor] = useState(false);

  const okunduYap = async (m: Mesaj) => {
    const yuk = { is_read: true, read_at: m.read_at || new Date().toISOString(), opened_count: (m.opened_count ?? 0) + 1 };
    const yeni = { ...m, ...yuk };
    setAcik(yeni);
    setMesajlar((l) => (l ?? []).map((x) => (x.id === m.id ? yeni : x)));
    const { error } = await supabase.from("contact_forms").update(yuk).eq("id", m.id);
    if (!error) sayacBildir();
  };

  useEffect(() => {
    let aktif = true;
    supabase
      .from("contact_forms")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!aktif) return;
        if (error) setHata(hataMetni(error));
        const liste = (data ?? []) as Mesaj[];
        setMesajlar(liste);
        /* Genel bakıştan gelen bağlantı: ?ac=<id> */
        const ac = new URLSearchParams(window.location.search).get("ac");
        const m = ac && liste.find((x) => x.id === ac);
        if (m) okunduYap(m);
        if (ac) window.history.replaceState(null, "", window.location.pathname);
      });
    return () => {
      aktif = false;
    };
  }, []);

  const gorunen = useMemo(() => {
    const a = arama.trim().toLocaleLowerCase("tr");
    return (mesajlar ?? []).filter(
      (m) =>
        (filtre === "hepsi" || !m.is_read) &&
        (!a || [m.full_name, m.email, m.phone, m.subject, m.message].some((v) => v?.toLocaleLowerCase("tr").includes(a)))
    );
  }, [mesajlar, filtre, arama]);

  const okunmadiYap = async (m: Mesaj) => {
    const { error } = await supabase.from("contact_forms").update({ is_read: false }).eq("id", m.id);
    if (error) return bildir(hataMetni(error), "hata");
    setMesajlar((l) => (l ?? []).map((x) => (x.id === m.id ? { ...x, is_read: false } : x)));
    setAcik(null);
    sayacBildir();
    bildir("Okunmadı olarak işaretlendi.");
  };

  const sil = async () => {
    if (!silinecek) return;
    setSiliniyor(true);
    const { error } = await supabase.from("contact_forms").delete().eq("id", silinecek.id);
    setSiliniyor(false);
    if (error) return bildir(hataMetni(error), "hata");
    setMesajlar((l) => (l ?? []).filter((x) => x.id !== silinecek.id));
    setSilinecek(null);
    setAcik(null);
    sayacBildir();
    bildir("Mesaj silindi.");
  };

  const okunmamisSayisi = mesajlar?.filter((m) => !m.is_read).length ?? 0;
  const whatsapp = (tel: string) => {
    let n = tel.replace(/\D/g, "");
    if (n.startsWith("0")) n = "90" + n.slice(1);
    else if (n.length === 10) n = "90" + n;
    return `https://wa.me/${n}`;
  };

  return (
    <div className="space-y-8">
      <SayfaBasi ust="Gelen kutusu" baslik="Mesajlar" aciklama="Sitedeki iletişim formlarından ve tanışma görüşmesi takviminden gelen talepler." />

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2">
          {(
            [
              ["hepsi", "Tümü", mesajlar?.length ?? 0],
              ["okunmamis", "Okunmamış", okunmamisSayisi],
            ] as const
          ).map(([d, etiket, n]) => (
            <button
              key={d}
              type="button"
              aria-pressed={filtre === d}
              onClick={() => setFiltre(d)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[14px] transition-colors ${
                filtre === d ? "bg-[#1a1a1a] text-white" : "bg-[#f2f4f7] text-[#1a1a1a] hover:bg-[#e6e9ee]"
              }`}
            >
              {etiket}
              <span className={filtre === d ? "text-white/60" : "text-[#9a9a9a]"}>{n}</span>
            </button>
          ))}
        </div>
        <label className="relative block md:w-[300px]">
          <span className="sr-only">Mesajlarda ara</span>
          <Search {...IKON} size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9a9a9a]" aria-hidden />
          <input
            value={arama}
            onChange={(e) => setArama(e.target.value)}
            placeholder="İsim, telefon ya da metin ara"
            className="h-10 w-full rounded-full bg-[#f2f4f7] pl-10 pr-4 text-[14.5px] outline-none placeholder:text-[#9a9a9a] focus:ring-2 focus:ring-[#1a1a1a]/10"
          />
        </label>
      </div>

      {hata && <Uyari ton="kirmizi">{hata}</Uyari>}

      {mesajlar === null ? (
        <Yukleniyor />
      ) : gorunen.length === 0 ? (
        <Bos ikon={Inbox} baslik={mesajlar.length ? "Eşleşen mesaj yok" : "Henüz mesaj yok"} aciklama={mesajlar.length ? "Filtreyi ya da aramayı değiştirin." : "Formlardan gelen mesajlar burada listelenir."} />
      ) : (
        <ul className="space-y-2">
          {gorunen.map((m) => (
            <li key={m.id}>
              <button type="button" onClick={() => okunduYap(m)} className="flex w-full items-start gap-3 rounded-[20px] bg-[#f2f4f7] px-4 py-4 text-left transition-colors hover:bg-[#e9ecf1] md:px-5">
                <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${m.is_read ? "bg-transparent" : "bg-[#093efe]"}`} aria-label={m.is_read ? undefined : "Okunmamış"} />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className={`text-[16px] tracking-[-0.01em] ${m.is_read ? "" : "font-medium"}`}>
                      {m.full_name}
                      {m.subject && <span className="text-[#6b6b6b]"> · {m.subject}</span>}
                    </span>
                    <span className="text-[13px] text-[#9a9a9a]">{tarih(m.created_at, true)}</span>
                  </span>
                  <span className="mt-1 line-clamp-2 block text-[14.5px] leading-[1.55] text-[#6b6b6b]">{m.message}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Cekmece
        acik={!!acik}
        kapat={() => setAcik(null)}
        baslik={acik?.full_name ?? ""}
        alt={
          acik && (
            <>
              <Buton varyant="tehlike" ikon={Trash2} onClick={() => setSilinecek(acik)}>
                Sil
              </Buton>
              <Buton varyant="gri" ikon={Mail} onClick={() => okunmadiYap(acik)}>
                Okunmadı yap
              </Buton>
            </>
          )
        }
      >
        {acik && (
          <div className="space-y-5">
            <p className="text-[13.5px] text-[#6b6b6b]">
              {tarih(acik.created_at, true)}
              {acik.subject ? ` · ${acik.subject}` : ""}
            </p>
            <div className="flex flex-wrap gap-2">
              {acik.phone && (
                <>
                  <a href={`tel:${acik.phone.replace(/[^\d+]/g, "")}`} className="inline-flex h-10 items-center gap-2 rounded-full bg-[#1a1a1a] px-4 text-[14px] text-white hover:bg-[#1a1a1a]/85">
                    <Phone {...IKON} size={15} aria-hidden />
                    {acik.phone}
                  </a>
                  <a href={whatsapp(acik.phone)} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full bg-[#f2f4f7] px-4 text-[14px] hover:bg-[#e6e9ee]">
                    WhatsApp
                  </a>
                </>
              )}
              {acik.email && (
                <a href={`mailto:${acik.email}`} className="inline-flex h-10 items-center gap-2 rounded-full bg-[#f2f4f7] px-4 text-[14px] hover:bg-[#e6e9ee]">
                  <MailOpen {...IKON} size={15} aria-hidden />
                  {acik.email}
                </a>
              )}
            </div>
            <div className="whitespace-pre-wrap rounded-[18px] bg-[#f2f4f7] p-5 text-[15.5px] leading-[1.7]">{acik.message}</div>
            <p className="text-[13px] text-[#9a9a9a]">
              İlk okunma {tarih(acik.read_at, true)} · {acik.opened_count ?? 1} kez açıldı
            </p>
          </div>
        )}
      </Cekmece>

      <OnayPenceresi
        acik={!!silinecek}
        baslik="Mesaj silinsin mi?"
        metin={<>{silinecek?.full_name} adlı kişinin mesajı kalıcı olarak silinecek. Bu işlem geri alınamaz.</>}
        yukleniyor={siliniyor}
        onayla={sil}
        vazgec={() => setSilinecek(null)}
      />
    </div>
  );
}
