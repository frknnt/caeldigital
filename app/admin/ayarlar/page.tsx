"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { VARSAYILAN_AYARLAR, type SiteAyarlari } from "@/lib/site-varsayilan";
import { hataMetni, siteyiYenile, supabase, tabloYok } from "../_ui/supabase";
import { Alan, Bolum, Buton, Girdi, SayfaBasi, Uyari, Yukleniyor, bildir } from "../_ui/ui";

export default function Ayarlar() {
  const [form, setForm] = useState<SiteAyarlari | null>(null);
  const [ilk, setIlk] = useState("");
  const [kurulumYok, setKurulumYok] = useState(false);
  const [hata, setHata] = useState("");
  const [kaydediliyor, setKaydediliyor] = useState(false);

  useEffect(() => {
    let aktif = true;
    supabase
      .from("site_settings")
      .select("email, phone, location, instagram_url, facebook_url")
      .eq("id", 1)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!aktif) return;
        if (tabloYok(error)) setKurulumYok(true);
        else if (error) setHata(hataMetni(error));
        const f = { ...VARSAYILAN_AYARLAR, ...(data ?? {}) };
        setForm(f);
        setIlk(JSON.stringify(f));
      });
    return () => {
      aktif = false;
    };
  }, []);

  if (!form) return <Yukleniyor satir={3} />;
  const guncelle = (p: Partial<SiteAyarlari>) => setForm((f) => (f ? { ...f, ...p } : f));
  const degisti = JSON.stringify(form) !== ilk;

  const kaydet = async () => {
    setHata("");
    const temiz = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()])) as SiteAyarlari;
    if (!/^\S+@\S+\.\S+$/.test(temiz.email)) return setHata("Geçerli bir e-posta adresi girin.");
    if (temiz.phone.replace(/\D/g, "").length < 10) return setHata("Geçerli bir telefon numarası girin.");
    for (const k of ["instagram_url", "facebook_url"] as const) {
      if (temiz[k] && !/^https?:\/\//.test(temiz[k])) return setHata("Sosyal medya adresleri http:// ya da https:// ile başlamalı.");
    }
    setKaydediliyor(true);
    const { error } = await supabase.from("site_settings").upsert({ id: 1, ...temiz, updated_at: new Date().toISOString() });
    setKaydediliyor(false);
    if (error) return setHata(hataMetni(error));
    setForm(temiz);
    setIlk(JSON.stringify(temiz));
    bildir("İletişim bilgileri kaydedildi.");
    siteyiYenile();
  };

  return (
    <div className="space-y-8">
      <SayfaBasi
        ust="Ayarlar"
        baslik="İletişim bilgileri"
        aciklama="Alt bilgi, İletişim sayfası, soru bölümleri, iletişim formları ve arama motorları için şirket bilgilerinde kullanılır."
      >
        <Buton ikon={Save} yukleniyor={kaydediliyor} onClick={kaydet} disabled={!degisti || kurulumYok}>
          Kaydet
        </Buton>
      </SayfaBasi>

      {kurulumYok && (
        <Uyari>
          Ayarlar tablosu henüz kurulmamış. <strong className="font-medium">supabase-admin-panel.sql</strong> dosyasını Supabase SQL Editor&apos;da çalıştırdıktan sonra
          buradan kaydedebilirsiniz. Aşağıda sitede şu an görünen bilgiler var.
        </Uyari>
      )}
      {hata && <Uyari ton="kirmizi">{hata}</Uyari>}

      <div className="grid gap-5 lg:grid-cols-2">
        <Bolum baslik="İletişim">
          <Alan etiket="E-posta">{(i) => <Girdi id={i} type="email" value={form.email} onChange={(e) => guncelle({ email: e.target.value })} />}</Alan>
          <Alan etiket="Telefon" ipucu="Sitede yazdığınız gibi görünür, arama bağlantısı otomatik oluşur.">
            {(i) => <Girdi id={i} type="tel" value={form.phone} onChange={(e) => guncelle({ phone: e.target.value })} placeholder="+90 5xx xxx xx xx" />}
          </Alan>
          <Alan etiket="Konum" ipucu="İletişim sayfasında görünür.">
            {(i) => <Girdi id={i} value={form.location} onChange={(e) => guncelle({ location: e.target.value })} />}
          </Alan>
        </Bolum>
        <Bolum baslik="Sosyal medya" aciklama="Boş bırakılan hesabın simgesi alt bilgide gösterilmez.">
          <Alan etiket="Instagram">{(i) => <Girdi id={i} value={form.instagram_url} onChange={(e) => guncelle({ instagram_url: e.target.value })} placeholder="https://instagram.com/…" />}</Alan>
          <Alan etiket="Facebook">{(i) => <Girdi id={i} value={form.facebook_url} onChange={(e) => guncelle({ facebook_url: e.target.value })} placeholder="https://facebook.com/…" />}</Alan>
        </Bolum>
      </div>
    </div>
  );
}
