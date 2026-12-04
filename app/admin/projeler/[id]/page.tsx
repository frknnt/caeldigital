"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import { PROJE_HIZMETLERI, type Proje } from "@/lib/site-varsayilan";
import { hataMetni, siteyiYenile, supabase } from "../../_ui/supabase";
import { Alan, Anahtar, Bolum, Buton, GorselAlani, Girdi, IKON, MetinAlani, OnayPenceresi, Secenekler, Uyari, Yukleniyor, bildir } from "../../_ui/ui";

type Form = Omit<Proje, "id" | "site_url"> & { id?: string; site_url: string };

const BOS: Form = {
  name: "",
  sector: "",
  home_sector: "",
  description: "",
  services: [],
  image_url: "",
  image_alt: "",
  card_type: "site",
  site_url: "",
  home_label: "",
  show_on_home: false,
  is_published: true,
  sort_order: 0,
};

export default function ProjeDuzenle() {
  const { id } = useParams<{ id: string }>();
  const yeni = id === "yeni";
  const router = useRouter();
  const [form, setForm] = useState<Form | null>(yeni ? BOS : null);
  const [ilk, setIlk] = useState(JSON.stringify(BOS));
  const [hata, setHata] = useState("");
  const [kaydediliyor, setKaydediliyor] = useState(false);
  const [silOnay, setSilOnay] = useState(false);
  const [siliniyor, setSiliniyor] = useState(false);
  const [bulunamadi, setBulunamadi] = useState(false);

  useEffect(() => {
    if (yeni) return;
    let aktif = true;
    supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!aktif) return;
        if (error || !data) return setBulunamadi(true);
        const f = { ...BOS, ...data, site_url: data.site_url ?? "" } as Form;
        setForm(f);
        setIlk(JSON.stringify(f));
      });
    return () => {
      aktif = false;
    };
  }, [id, yeni]);

  const degisti = form !== null && JSON.stringify(form) !== ilk;
  useEffect(() => {
    if (!degisti) return;
    const uyar = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", uyar);
    return () => window.removeEventListener("beforeunload", uyar);
  }, [degisti]);

  if (bulunamadi) return <Uyari ton="kirmizi">Bu proje bulunamadı. Silinmiş olabilir.</Uyari>;
  if (!form) return <Yukleniyor satir={6} />;

  const guncelle = (parca: Partial<Form>) => setForm((f) => (f ? { ...f, ...parca } : f));
  const hizmetSec = (h: string) =>
    guncelle({ services: form.services.includes(h) ? form.services.filter((x) => x !== h) : [...form.services, h] });

  const kaydet = async () => {
    setHata("");
    if (!form.name.trim()) return setHata("Proje (marka) adı boş olamaz.");
    if (!form.services.length) return setHata("En az bir hizmet seçin.");
    if (!form.image_url.trim()) return setHata("Bir görsel ekleyin.");
    const url = form.site_url.trim();
    if (url && !/^https?:\/\//.test(url)) return setHata("Site adresi http:// ya da https:// ile başlamalı.");

    setKaydediliyor(true);
    const yuk = {
      name: form.name.trim(),
      sector: form.sector.trim(),
      home_sector: form.home_sector.trim(),
      description: form.description.trim(),
      services: form.services,
      image_url: form.image_url.trim(),
      image_alt: form.image_alt.trim(),
      card_type: form.card_type,
      site_url: url || null,
      home_label: form.home_label.trim(),
      show_on_home: form.show_on_home,
      is_published: form.is_published,
      updated_at: new Date().toISOString(),
    };
    let sonuc;
    if (yeni) {
      /* Yeni proje listenin sonuna eklenir */
      const { data: son } = await supabase.from("projects").select("sort_order").order("sort_order", { ascending: false }).limit(1);
      sonuc = await supabase.from("projects").insert({ ...yuk, sort_order: (son?.[0]?.sort_order ?? 0) + 1 }).select().single();
    } else {
      sonuc = await supabase.from("projects").update(yuk).eq("id", form.id!).select().single();
    }
    setKaydediliyor(false);
    if (sonuc.error) return setHata(hataMetni(sonuc.error));
    const kayitli = { ...BOS, ...sonuc.data, site_url: sonuc.data.site_url ?? "" } as Form;
    setForm(kayitli);
    setIlk(JSON.stringify(kayitli));
    bildir(yeni ? "Proje eklendi." : "Değişiklikler kaydedildi.");
    siteyiYenile();
    if (yeni) router.replace(`/admin/projeler/${sonuc.data.id}`);
  };

  const sil = async () => {
    setSiliniyor(true);
    const { error } = await supabase.from("projects").delete().eq("id", form.id!);
    setSiliniyor(false);
    if (error) return bildir(hataMetni(error), "hata");
    setIlk(JSON.stringify(form));
    bildir("Proje silindi.");
    siteyiYenile();
    router.replace("/admin/projeler");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/admin/projeler" className="inline-flex items-center gap-1.5 text-[14px] text-[#6b6b6b] hover:text-[#1a1a1a]">
            <ArrowLeft {...IKON} size={16} aria-hidden />
            Projeler
          </Link>
          <h1 className="mt-2 text-[28px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[34px]">{yeni ? "Yeni proje" : form.name || "Projeyi düzenle"}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2 md:shrink-0 md:flex-nowrap md:justify-end">
          {degisti && <span className="whitespace-nowrap text-[13.5px] text-[#6b6b6b]">Kaydedilmemiş değişiklik var</span>}
          <Buton ikon={Save} yukleniyor={kaydediliyor} onClick={kaydet} disabled={!degisti && !yeni}>
            Kaydet
          </Buton>
        </div>
      </div>

      {hata && <Uyari ton="kirmizi">{hata}</Uyari>}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
        <div className="space-y-5">
          <Bolum baslik="Proje bilgileri" aciklama="Portfolyo sayfasındaki kartta görünür.">
            <div className="grid gap-4 md:grid-cols-2">
              <Alan etiket="Marka adı">
                {(i) => <Girdi id={i} value={form.name} onChange={(e) => guncelle({ name: e.target.value })} placeholder="Harmony Balaton Villa" />}
              </Alan>
              <Alan etiket="Sektör">
                {(i) => <Girdi id={i} value={form.sector} onChange={(e) => guncelle({ sector: e.target.value })} placeholder="Konaklama, Macaristan" />}
              </Alan>
            </div>
            <Alan etiket="Açıklama" sayac={{ deger: form.description.length, sinir: 220 }}>
              {(i) => <MetinAlani id={i} value={form.description} onChange={(e) => guncelle({ description: e.target.value })} placeholder="Bu projede ne yaptığınızı bir iki cümleyle anlatın." />}
            </Alan>
            <Alan etiket="Hizmetler" ipucu="Portfolyodaki filtreler bu etiketlerden oluşur. Canlı sitesi olmayan projeler ilk hizmetin sayfasına yönlenir.">
              {() => <Secenekler secenekler={Object.keys(PROJE_HIZMETLERI)} secili={form.services} degisti={hizmetSec} />}
            </Alan>
            <Alan etiket="Canlı site adresi" ipucu="Doluysa kart yeni sekmede bu siteyi açar.">
              {(i) => <Girdi id={i} value={form.site_url} onChange={(e) => guncelle({ site_url: e.target.value })} placeholder="https://ornek.com" />}
            </Alan>
          </Bolum>

          <Bolum baslik="Ana sayfa" aciklama="Öne Çıkan Çalışmalarımız bölümündeki kart.">
            <Anahtar acik={form.show_on_home} degisti={(v) => guncelle({ show_on_home: v })} etiket="Ana sayfada göster" />
            {form.show_on_home && (
              <div className="grid gap-4 md:grid-cols-2">
                <Alan etiket="Yapılan iş" ipucu="Kartta “İş · Sektör” olarak yazar.">
                  {(i) => <Girdi id={i} value={form.home_label} onChange={(e) => guncelle({ home_label: e.target.value })} placeholder="Web Sitesi" />}
                </Alan>
                <Alan etiket="Kısa sektör" ipucu="Boşsa sektör alanı kullanılır.">
                  {(i) => <Girdi id={i} value={form.home_sector} onChange={(e) => guncelle({ home_sector: e.target.value })} placeholder="Konaklama" />}
                </Alan>
              </div>
            )}
          </Bolum>
        </div>

        <div className="space-y-5 lg:sticky lg:top-6">
          <Bolum baslik="Görünürlük">
            <Anahtar
              acik={form.is_published}
              degisti={(v) => guncelle({ is_published: v })}
              etiket="Sitede göster"
              aciklama={form.is_published ? "Proje sitede yayında." : "Proje gizli, sadece panelde görünür."}
            />
          </Bolum>
          <Bolum baslik="Görsel" aciklama="Yatay bir tanıtım görseli kullanın (önerilen 1600×1200, en fazla 5 MB).">
            <GorselAlani deger={form.image_url} degisti={(v) => guncelle({ image_url: v })} klasor="projeler" oran="aspect-[4/3]" />
            <Alan etiket="Görsel açıklaması (alt metin)" ipucu="Görme engelli ziyaretçiler ve arama motorları için.">
              {(i) => <Girdi id={i} value={form.image_alt} onChange={(e) => guncelle({ image_alt: e.target.value })} placeholder="Web sitesi dizüstü bilgisayar ekranında" />}
            </Alan>
            <Alan etiket="Görsel türü">
              {() => (
                <Secenekler
                  secenekler={["Ekran görüntüsü", "Logo"]}
                  secili={[form.card_type === "site" ? "Ekran görüntüsü" : "Logo"]}
                  degisti={(v) => guncelle({ card_type: v === "Logo" ? "logo" : "site" })}
                />
              )}
            </Alan>
          </Bolum>
          {!yeni && (
            <Buton varyant="tehlike" ikon={Trash2} className="w-full" onClick={() => setSilOnay(true)}>
              Projeyi sil
            </Buton>
          )}
        </div>
      </div>

      <OnayPenceresi
        acik={silOnay}
        baslik="Proje silinsin mi?"
        metin={<>“{form.name}” kalıcı olarak silinecek. Bu işlem geri alınamaz.</>}
        yukleniyor={siliniyor}
        onayla={sil}
        vazgec={() => setSilOnay(false)}
      />
    </div>
  );
}
