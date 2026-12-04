"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, MessageCircleQuestion, Pencil, Plus, Save, Trash2 } from "lucide-react";
import type { Sss } from "@/lib/site-varsayilan";
import { hataMetni, siteyiYenile, sirayiKaydet, supabase, tabloYok } from "../_ui/supabase";
import { Alan, Anahtar, Bos, Buton, Cekmece, IkonButon, MetinAlani, OnayPenceresi, Rozet, SayfaBasi, Uyari, Yukleniyor, bildir, tasi } from "../_ui/ui";

type Form = { id?: string; question: string; answer: string; is_published: boolean };

export default function SssYonetimi() {
  const [sorular, setSorular] = useState<Sss[] | null>(null);
  const [kurulumYok, setKurulumYok] = useState(false);
  const [hata, setHata] = useState("");
  const [form, setForm] = useState<Form | null>(null);
  const [formHata, setFormHata] = useState("");
  const [kaydediliyor, setKaydediliyor] = useState(false);
  const [silinecek, setSilinecek] = useState<Sss | null>(null);
  const [siliniyor, setSiliniyor] = useState(false);

  useEffect(() => {
    let aktif = true;
    supabase
      .from("faqs")
      .select("*")
      .order("sort_order")
      .order("created_at")
      .then(({ data, error }) => {
        if (!aktif) return;
        if (tabloYok(error)) setKurulumYok(true);
        else if (error) setHata(hataMetni(error));
        setSorular((data ?? []) as Sss[]);
      });
    return () => {
      aktif = false;
    };
  }, []);

  const guncelle = (p: Partial<Form>) => setForm((f) => (f ? { ...f, ...p } : f));

  const kaydet = async () => {
    if (!form) return;
    setFormHata("");
    if (!form.question.trim() || !form.answer.trim()) return setFormHata("Soru ve cevap boş olamaz.");
    setKaydediliyor(true);
    const yuk = {
      /* En fazla iki satır: ilk satır koyu, ikinci satır gri */
      question: form.question.split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 2).join("\n"),
      answer: form.answer.trim(),
      is_published: form.is_published,
      updated_at: new Date().toISOString(),
    };
    const sonuc = form.id
      ? await supabase.from("faqs").update(yuk).eq("id", form.id).select().single()
      : await supabase
          .from("faqs")
          .insert({ ...yuk, sort_order: Math.max(0, ...(sorular ?? []).map((s) => s.sort_order)) + 1 })
          .select()
          .single();
    setKaydediliyor(false);
    if (sonuc.error) return setFormHata(hataMetni(sonuc.error));
    const kayit = sonuc.data as Sss;
    setSorular((l) => (form.id ? (l ?? []).map((x) => (x.id === kayit.id ? kayit : x)) : [...(l ?? []), kayit]));
    setForm(null);
    bildir(form.id ? "Soru güncellendi." : "Soru eklendi.");
    siteyiYenile();
  };

  const sirala = async (i: number, yon: -1 | 1) => {
    if (!sorular) return;
    const yeni = tasi(sorular, i, yon);
    setSorular(yeni);
    try {
      await sirayiKaydet("faqs", yeni.map((s) => s.id));
      siteyiYenile();
    } catch (e) {
      bildir(hataMetni(e as Error), "hata");
    }
  };

  const sil = async () => {
    if (!silinecek) return;
    setSiliniyor(true);
    const { error } = await supabase.from("faqs").delete().eq("id", silinecek.id);
    setSiliniyor(false);
    if (error) return bildir(hataMetni(error), "hata");
    setSorular((l) => (l ?? []).filter((x) => x.id !== silinecek.id));
    setSilinecek(null);
    bildir("Soru silindi.");
    siteyiYenile();
  };

  const [satir1, satir2] = (form?.question ?? "").split("\n");

  return (
    <div className="space-y-8">
      <SayfaBasi
        ust="Ana sayfa"
        baslik="Sık sorulan sorular"
        aciklama="Ana sayfanın alt kısmındaki sorular. Hizmet sayfalarının kendi soruları Hizmet sayfaları bölümünden düzenlenir."
      >
        {!kurulumYok && (
          <Buton ikon={Plus} onClick={() => setForm({ question: "", answer: "", is_published: true })}>
            Yeni soru
          </Buton>
        )}
      </SayfaBasi>

      {kurulumYok && (
        <Uyari>
          Sorular tablosu henüz kurulmamış. <strong className="font-medium">supabase-admin-panel.sql</strong> dosyasını Supabase SQL Editor&apos;da çalıştırdığınızda
          sitedeki mevcut sorular buraya aktarılır.
        </Uyari>
      )}
      {hata && <Uyari ton="kirmizi">{hata}</Uyari>}

      {sorular === null ? (
        <Yukleniyor />
      ) : sorular.length === 0 ? (
        !kurulumYok && (
          <Bos ikon={MessageCircleQuestion} baslik="Henüz soru yok">
            <Buton ikon={Plus} onClick={() => setForm({ question: "", answer: "", is_published: true })}>
              Yeni soru
            </Buton>
          </Bos>
        )
      ) : (
        <ul className="space-y-2.5">
          {sorular.map((s, i) => {
            const [a, b] = s.question.split("\n");
            return (
              <li key={s.id} className="flex items-start gap-4 rounded-[20px] bg-[#f2f4f7] p-4 pr-3 md:p-5 md:pr-4">
                <button type="button" onClick={() => setForm({ ...s })} className="min-w-0 flex-1 text-left">
                  <span className="block text-[16px] font-medium tracking-[-0.01em]">
                    {a} {b && <span className="text-[#9a9a9a]">{b}</span>}
                  </span>
                  <span className="mt-1.5 line-clamp-2 block text-[14px] leading-[1.55] text-[#6b6b6b]">{s.answer}</span>
                  {!s.is_published && (
                    <span className="mt-2 block">
                      <Rozet>Gizli</Rozet>
                    </span>
                  )}
                </button>
                <div className="flex shrink-0">
                  <IkonButon ikon={ArrowUp} etiket="Yukarı taşı" disabled={i === 0} onClick={() => sirala(i, -1)} />
                  <IkonButon ikon={ArrowDown} etiket="Aşağı taşı" disabled={i === sorular.length - 1} onClick={() => sirala(i, 1)} />
                  <IkonButon ikon={Pencil} etiket="Düzenle" onClick={() => setForm({ ...s })} />
                  <IkonButon ikon={Trash2} etiket="Sil" tehlike onClick={() => setSilinecek(s)} />
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Cekmece
        acik={!!form}
        kapat={() => setForm(null)}
        baslik={form?.id ? "Soruyu düzenle" : "Yeni soru"}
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
          <div className="space-y-5">
            {formHata && <Uyari ton="kirmizi">{formHata}</Uyari>}
            <Alan etiket="Soru" ipucu="Soruyu iki satıra bölebilirsiniz: ilk satır koyu, ikinci satır gri görünür.">
              {(i) => (
                <MetinAlani
                  id={i}
                  rows={2}
                  value={form.question}
                  onChange={(e) => guncelle({ question: e.target.value })}
                  className="!min-h-[76px]"
                  placeholder={"Web sitem\nne kadar sürede hazır olur?"}
                />
              )}
            </Alan>
            {satir1 && (
              <p className="rounded-[14px] bg-[#f2f4f7] px-4 py-3 text-[18px] font-medium leading-[1.25] tracking-[-0.02em]">
                {satir1} {satir2 && <span className="text-[#9a9a9a]">{satir2}</span>}
              </p>
            )}
            <Alan etiket="Cevap">
              {(i) => <MetinAlani id={i} value={form.answer} onChange={(e) => guncelle({ answer: e.target.value })} className="min-h-[160px]" />}
            </Alan>
            <Anahtar acik={form.is_published} degisti={(v) => guncelle({ is_published: v })} etiket="Sitede göster" />
          </div>
        )}
      </Cekmece>

      <OnayPenceresi
        acik={!!silinecek}
        baslik="Soru silinsin mi?"
        metin="Bu soru ana sayfadan kaldırılacak. Bu işlem geri alınamaz."
        yukleniyor={siliniyor}
        onayla={sil}
        vazgec={() => setSilinecek(null)}
      />
    </div>
  );
}
