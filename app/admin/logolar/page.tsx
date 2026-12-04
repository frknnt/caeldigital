"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Save, Shapes, Trash2 } from "lucide-react";
import type { MusteriLogosu } from "@/lib/site-varsayilan";
import { hataMetni, siteyiYenile, sirayiKaydet, supabase, tabloYok } from "../_ui/supabase";
import { Alan, Anahtar, Bos, Buton, Cekmece, GorselAlani, Girdi, IkonButon, OnayPenceresi, Rozet, SayfaBasi, Uyari, Yukleniyor, bildir, tasi } from "../_ui/ui";

type Form = Omit<MusteriLogosu, "id" | "sort_order"> & { id?: string };
const BOS: Form = { name: "", logo_url: "", logo_color_url: "", hero_height: 34, about_height: 34, is_published: true };

export default function Logolar() {
  const [logolar, setLogolar] = useState<MusteriLogosu[] | null>(null);
  const [kurulumYok, setKurulumYok] = useState(false);
  const [hata, setHata] = useState("");
  const [form, setForm] = useState<Form | null>(null);
  const [formHata, setFormHata] = useState("");
  const [kaydediliyor, setKaydediliyor] = useState(false);
  const [silinecek, setSilinecek] = useState<MusteriLogosu | null>(null);
  const [siliniyor, setSiliniyor] = useState(false);

  useEffect(() => {
    let aktif = true;
    supabase
      .from("client_logos")
      .select("*")
      .order("sort_order")
      .order("created_at")
      .then(({ data, error }) => {
        if (!aktif) return;
        if (tabloYok(error)) setKurulumYok(true);
        else if (error) setHata(hataMetni(error));
        setLogolar((data ?? []) as MusteriLogosu[]);
      });
    return () => {
      aktif = false;
    };
  }, []);

  const ac = (l?: MusteriLogosu) => {
    setFormHata("");
    setForm(l ? { ...l } : { ...BOS });
  };
  const guncelle = (p: Partial<Form>) => setForm((f) => (f ? { ...f, ...p } : f));

  const kaydet = async () => {
    if (!form) return;
    setFormHata("");
    if (!form.name.trim()) return setFormHata("Marka adı boş olamaz.");
    if (!form.logo_url && !form.logo_color_url) return setFormHata("En az bir logo görseli ekleyin.");
    setKaydediliyor(true);
    const yuk = {
      name: form.name.trim(),
      logo_url: form.logo_url.trim(),
      logo_color_url: form.logo_color_url.trim(),
      hero_height: Math.min(80, Math.max(12, Number(form.hero_height) || 34)),
      about_height: Math.min(80, Math.max(12, Number(form.about_height) || 34)),
      is_published: form.is_published,
      updated_at: new Date().toISOString(),
    };
    const sonuc = form.id
      ? await supabase.from("client_logos").update(yuk).eq("id", form.id).select().single()
      : await supabase
          .from("client_logos")
          .insert({ ...yuk, sort_order: Math.max(0, ...(logolar ?? []).map((l) => l.sort_order)) + 1 })
          .select()
          .single();
    setKaydediliyor(false);
    if (sonuc.error) return setFormHata(hataMetni(sonuc.error));
    const kayit = sonuc.data as MusteriLogosu;
    setLogolar((l) => (form.id ? (l ?? []).map((x) => (x.id === kayit.id ? kayit : x)) : [...(l ?? []), kayit]));
    setForm(null);
    bildir(form.id ? "Logo güncellendi." : "Logo eklendi.");
    siteyiYenile();
  };

  const sirala = async (i: number, yon: -1 | 1) => {
    if (!logolar) return;
    const yeni = tasi(logolar, i, yon);
    setLogolar(yeni);
    try {
      await sirayiKaydet("client_logos", yeni.map((l) => l.id));
      siteyiYenile();
    } catch (e) {
      bildir(hataMetni(e as Error), "hata");
    }
  };

  const sil = async () => {
    if (!silinecek) return;
    setSiliniyor(true);
    const { error } = await supabase.from("client_logos").delete().eq("id", silinecek.id);
    setSiliniyor(false);
    if (error) return bildir(hataMetni(error), "hata");
    setLogolar((l) => (l ?? []).filter((x) => x.id !== silinecek.id));
    setSilinecek(null);
    bildir("Logo silindi.");
    siteyiYenile();
  };

  return (
    <div className="space-y-8">
      <SayfaBasi
        ust="Referanslar"
        baslik="Müşteri logoları"
        aciklama="Beyaz logolar ana sayfadaki kayan şeritte, renkli logolar Hakkımızda sayfasında bu sırayla görünür."
      >
        {!kurulumYok && (
          <Buton ikon={Plus} onClick={() => ac()}>
            Yeni logo
          </Buton>
        )}
      </SayfaBasi>

      {kurulumYok && (
        <Uyari>
          Logolar tablosu henüz kurulmamış. <strong className="font-medium">supabase-admin-panel.sql</strong> dosyasını Supabase SQL Editor&apos;da çalıştırdığınızda
          sitedeki mevcut logolar buraya aktarılır.
        </Uyari>
      )}
      {hata && <Uyari ton="kirmizi">{hata}</Uyari>}

      {logolar === null ? (
        <Yukleniyor />
      ) : logolar.length === 0 ? (
        !kurulumYok && (
          <Bos ikon={Shapes} baslik="Henüz logo yok">
            <Buton ikon={Plus} onClick={() => ac()}>
              Yeni logo
            </Buton>
          </Bos>
        )
      ) : (
        <ul className="space-y-2.5">
          {logolar.map((l, i) => (
            <li key={l.id} className="flex flex-wrap items-center gap-4 rounded-[20px] bg-[#f2f4f7] p-3 pr-4 sm:flex-nowrap">
              <button type="button" onClick={() => ac(l)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <span className="flex h-[64px] w-[120px] shrink-0 items-center justify-center rounded-[12px] bg-[#0c0c0d] px-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {l.logo_url ? <img src={l.logo_url} alt="" style={{ height: Math.min(l.hero_height, 40) }} className="w-auto max-w-full object-contain" /> : <span className="text-[12px] text-white/50">Yok</span>}
                </span>
                <span className="hidden h-[64px] w-[120px] shrink-0 items-center justify-center rounded-[12px] bg-white px-3 sm:flex">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {l.logo_color_url ? <img src={l.logo_color_url} alt="" style={{ height: Math.min(l.about_height, 40) }} className="w-auto max-w-full object-contain" /> : <span className="text-[12px] text-[#9a9a9a]">Yok</span>}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[16px] font-medium tracking-[-0.01em]">{l.name}</span>
                  {!l.is_published && (
                    <span className="mt-1.5 block">
                      <Rozet>Gizli</Rozet>
                    </span>
                  )}
                </span>
              </button>
              <div className="flex">
                <IkonButon ikon={ArrowUp} etiket="Yukarı taşı" disabled={i === 0} onClick={() => sirala(i, -1)} />
                <IkonButon ikon={ArrowDown} etiket="Aşağı taşı" disabled={i === logolar.length - 1} onClick={() => sirala(i, 1)} />
                <IkonButon ikon={Pencil} etiket="Düzenle" onClick={() => ac(l)} />
                <IkonButon ikon={Trash2} etiket="Sil" tehlike onClick={() => setSilinecek(l)} />
              </div>
            </li>
          ))}
        </ul>
      )}

      <Cekmece
        acik={!!form}
        kapat={() => setForm(null)}
        baslik={form?.id ? "Logoyu düzenle" : "Yeni logo"}
        alt={
          <>
            <Buton varyant="gri" onClick={() => setForm(null)}>
              Vazgeç
            </Buton>
            <Buton ikon={Save} yukleniyor={kaydediliyor} onClick={kaydet}>
              Kaydet
            </Buton>
          </>
        }
      >
        {form && (
          <div className="space-y-6">
            {formHata && <Uyari ton="kirmizi">{formHata}</Uyari>}
            <Alan etiket="Marka adı" ipucu="Logonun alt metni olarak kullanılır.">
              {(i) => <Girdi id={i} value={form.name} onChange={(e) => guncelle({ name: e.target.value })} placeholder="Mito Gusto" />}
            </Alan>
            <Anahtar acik={form.is_published} degisti={(v) => guncelle({ is_published: v })} etiket="Sitede göster" />

            <div className="space-y-3 rounded-[18px] bg-[#f2f4f7] p-4">
              <p className="text-[15px] font-medium">Ana sayfa şeridi (beyaz logo)</p>
              <p className="-mt-2 text-[13px] text-[#6b6b6b]">Şeffaf zeminli, beyaz PNG ya da SVG kullanın.</p>
              <GorselAlani deger={form.logo_url} degisti={(v) => guncelle({ logo_url: v })} klasor="logolar" koyu kucuk oran="aspect-[3/1]" />
              <Alan etiket="Yükseklik (piksel)">
                {(i) => <Girdi id={i} type="number" min={12} max={80} value={form.hero_height} onChange={(e) => guncelle({ hero_height: Number(e.target.value) })} />}
              </Alan>
              {form.logo_url && (
                <div className="flex h-[72px] items-center justify-center rounded-[12px] bg-[#0c0c0d]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={form.logo_url} alt="" style={{ height: form.hero_height }} className="w-auto max-w-[150px] object-contain opacity-90" />
                </div>
              )}
            </div>

            <div className="space-y-3 rounded-[18px] bg-[#f2f4f7] p-4">
              <p className="text-[15px] font-medium">Hakkımızda sayfası (renkli logo)</p>
              <GorselAlani deger={form.logo_color_url} degisti={(v) => guncelle({ logo_color_url: v })} klasor="logolar" kucuk oran="aspect-[3/1]" />
              <Alan etiket="Yükseklik (piksel)">
                {(i) => <Girdi id={i} type="number" min={12} max={80} value={form.about_height} onChange={(e) => guncelle({ about_height: Number(e.target.value) })} />}
              </Alan>
              {form.logo_color_url && (
                <div className="flex h-[72px] items-center justify-center rounded-[12px] bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={form.logo_color_url} alt="" style={{ height: form.about_height }} className="w-auto max-w-[140px] object-contain" />
                </div>
              )}
            </div>
          </div>
        )}
      </Cekmece>

      <OnayPenceresi
        acik={!!silinecek}
        baslik="Logo silinsin mi?"
        metin={<>“{silinecek?.name}” logosu siteden kaldırılacak. Bu işlem geri alınamaz.</>}
        yukleniyor={siliniyor}
        onayla={sil}
        vazgec={() => setSilinecek(null)}
      />
    </div>
  );
}
