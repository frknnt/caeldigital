"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, ExternalLink, RotateCcw, Save } from "lucide-react";
import { HIZMET_METINLERI, type HizmetMetni } from "@/lib/hizmet-metinleri";
import { hataMetni, siteyiYenile, supabase } from "../../_ui/supabase";
import { Alan, Anahtar, Bolum, Buton, Girdi, IKON, MetinAlani, MetinListesi, NesneListesi, OnayPenceresi, Uyari, Yukleniyor, bildir, tarih } from "../../_ui/ui";

/* Kaydedilen içerik: slug ve ad koddan gelir */
type Icerik = Omit<HizmetMetni, "slug" | "name">;
const icerigiAl = ({ slug: _s, name: _n, ...geri }: HizmetMetni): Icerik => {
  void _s;
  void _n;
  return JSON.parse(JSON.stringify(geri));
};

export default function HizmetDuzenle() {
  const { slug } = useParams<{ slug: string }>();
  const varsayilan = HIZMET_METINLERI[slug];
  const [form, setForm] = useState<Icerik | null>(null);
  const [ilk, setIlk] = useState("");
  const [kayitTarihi, setKayitTarihi] = useState<string | null>(null);
  const [hata, setHata] = useState("");
  const [kaydediliyor, setKaydediliyor] = useState(false);
  const [sifirlaOnay, setSifirlaOnay] = useState(false);
  const [sifirlaniyor, setSifirlaniyor] = useState(false);

  useEffect(() => {
    if (!varsayilan) return;
    let aktif = true;
    supabase
      .from("service_pages")
      .select("content, updated_at")
      .eq("slug", slug)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!aktif) return;
        if (error) setHata(hataMetni(error));
        const f = { ...icerigiAl(varsayilan), ...((data?.content as Partial<Icerik>) ?? {}) };
        /* Özellik blokları görsellerle eşleştiği için sayısı sabittir */
        f.features = icerigiAl(varsayilan).features.map((v, i) => ({ ...v, ...(f.features[i] ?? {}) }));
        setForm(f);
        setIlk(JSON.stringify(f));
        setKayitTarihi(data?.updated_at ?? null);
      });
    return () => {
      aktif = false;
    };
  }, [slug, varsayilan]);

  const degisti = form !== null && JSON.stringify(form) !== ilk;
  useEffect(() => {
    if (!degisti) return;
    const uyar = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", uyar);
    return () => window.removeEventListener("beforeunload", uyar);
  }, [degisti]);

  if (!varsayilan) return <Uyari ton="kirmizi">Böyle bir hizmet sayfası yok.</Uyari>;
  if (!form) return <Yukleniyor satir={6} />;

  const guncelle = (p: Partial<Icerik>) => setForm((f) => (f ? { ...f, ...p } : f));
  const baslik = varsayilan.name.charAt(0).toLocaleUpperCase("tr") + varsayilan.name.slice(1);

  const kaydet = async () => {
    setHata("");
    if (!form.cta.title.trim()) return setHata("Kapanış kutusunun başlığı boş olamaz.");
    setKaydediliyor(true);
    /* Boş madde ve kayıtlar temizlenir */
    const temiz: Icerik = {
      ...form,
      features: form.features.map((f) => ({ ...f, bullets: f.bullets.map((b) => b.trim()).filter(Boolean) })),
      results: form.results.filter((r) => r.title.trim() || r.desc.trim()),
      packages: form.packages.filter((p) => p.name.trim()).map((p) => ({ ...p, items: p.items.map((x) => x.trim()).filter(Boolean) })),
      steps: form.steps.filter((s) => s.t.trim()),
      faqs: form.faqs.filter((s) => s.q.trim() && s.a.trim()),
    };
    const simdi = new Date().toISOString();
    const { error } = await supabase.from("service_pages").upsert({ slug, content: temiz, updated_at: simdi });
    setKaydediliyor(false);
    if (error) return setHata(hataMetni(error));
    setForm(temiz);
    setIlk(JSON.stringify(temiz));
    setKayitTarihi(simdi);
    bildir("Hizmet sayfası kaydedildi.");
    siteyiYenile();
  };

  const sifirla = async () => {
    setSifirlaniyor(true);
    const { error } = await supabase.from("service_pages").delete().eq("slug", slug);
    setSifirlaniyor(false);
    if (error) return bildir(hataMetni(error), "hata");
    const f = icerigiAl(varsayilan);
    setForm(f);
    setIlk(JSON.stringify(f));
    setKayitTarihi(null);
    setSifirlaOnay(false);
    bildir("Varsayılan metinlere dönüldü.");
    siteyiYenile();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/admin/hizmetler" className="inline-flex items-center gap-1.5 text-[14px] text-[#6b6b6b] hover:text-[#1a1a1a]">
            <ArrowLeft {...IKON} size={16} aria-hidden />
            Hizmet sayfaları
          </Link>
          <h1 className="mt-2 text-[28px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[34px]">{baslik}</h1>
          <p className="mt-1.5 text-[13.5px] text-[#6b6b6b]">{kayitTarihi ? `Son kayıt ${tarih(kayitTarihi, true)}` : "Sitede varsayılan metin gösteriliyor"}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 md:shrink-0 md:flex-nowrap md:justify-end">
          {degisti && <span className="whitespace-nowrap text-[13.5px] text-[#6b6b6b]">Kaydedilmemiş değişiklik var</span>}
          <a
            href={`/hizmetlerimiz/${slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#f2f4f7] px-5 text-[15px] hover:bg-[#e6e9ee]"
          >
            <ExternalLink {...IKON} size={16} aria-hidden />
            Sayfayı aç
          </a>
          <Buton ikon={Save} yukleniyor={kaydediliyor} onClick={kaydet} disabled={!degisti}>
            Kaydet
          </Buton>
        </div>
      </div>

      {hata && <Uyari ton="kirmizi">{hata}</Uyari>}

      <Bolum baslik="Tanıtım blokları" aciklama="Sayfanın başındaki görselli iki blok. Görseller sabittir; sadece metinler değişir.">
        <NesneListesi
          degerler={form.features}
          degisti={(features) => guncelle({ features })}
          yeni={() => ({ eyebrow: "", title: "", desc: "", bullets: [] })}
          ekleEtiketi=""
          ekleKapali
          silKapali
          baslik={(_, i) => `${i + 1}. blok`}
        >
          {(f, g) => (
            <>
              <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
                <Alan etiket="Üst etiket">{(i) => <Girdi id={i} value={f.eyebrow} onChange={(e) => g({ eyebrow: e.target.value })} />}</Alan>
                <Alan etiket="Başlık">{(i) => <Girdi id={i} value={f.title} onChange={(e) => g({ title: e.target.value })} />}</Alan>
              </div>
              <Alan etiket="Metin">{(i) => <MetinAlani id={i} value={f.desc} onChange={(e) => g({ desc: e.target.value })} />}</Alan>
              <Alan etiket="Maddeler">{() => <MetinListesi degerler={f.bullets} degisti={(bullets) => g({ bullets })} />}</Alan>
            </>
          )}
        </NesneListesi>
      </Bolum>

      <Bolum baslik="Sonuçlar" aciklama="Üç kartlık “ne kazanırsınız” bölümü.">
        <NesneListesi
          degerler={form.results}
          degisti={(results) => guncelle({ results })}
          yeni={() => ({ title: "", desc: "" })}
          ekleEtiketi="Sonuç ekle"
          baslik={(_, i) => `${i + 1}. kart`}
        >
          {(r, g) => (
            <>
              <Alan etiket="Başlık">{(i) => <Girdi id={i} value={r.title} onChange={(e) => g({ title: e.target.value })} />}</Alan>
              <Alan etiket="Metin">{(i) => <MetinAlani id={i} value={r.desc} onChange={(e) => g({ desc: e.target.value })} />}</Alan>
            </>
          )}
        </NesneListesi>
      </Bolum>

      <Bolum baslik="Paketler">
        <NesneListesi
          degerler={form.packages}
          degisti={(packages) => guncelle({ packages })}
          yeni={() => ({ name: "", desc: "", who: "", items: [] })}
          ekleEtiketi="Paket ekle"
          baslik={(p, i) => p.name || `${i + 1}. paket`}
        >
          {(p, g) => (
            <>
              <div className="grid gap-4 md:grid-cols-2">
                <Alan etiket="Paket adı">{(i) => <Girdi id={i} value={p.name} onChange={(e) => g({ name: e.target.value })} />}</Alan>
                <Alan etiket="Kimler için">{(i) => <Girdi id={i} value={p.who} onChange={(e) => g({ who: e.target.value })} />}</Alan>
              </div>
              <Alan etiket="Açıklama">{(i) => <MetinAlani id={i} value={p.desc} onChange={(e) => g({ desc: e.target.value })} className="!min-h-[76px]" />}</Alan>
              <Alan etiket="Kapsam">{() => <MetinListesi degerler={p.items} degisti={(items) => g({ items })} />}</Alan>
              <Anahtar acik={!!p.dark} degisti={(dark) => g({ dark })} etiket="Koyu kart" aciklama="Öne çıkan paketi koyu zeminde gösterir." />
            </>
          )}
        </NesneListesi>
      </Bolum>

      <Bolum baslik="Çalışma adımları">
        <NesneListesi
          degerler={form.steps}
          degisti={(steps) => guncelle({ steps })}
          yeni={() => ({ t: "", d: "" })}
          ekleEtiketi="Adım ekle"
          baslik={(s, i) => `${i + 1}. adım${s.t ? ` · ${s.t}` : ""}`}
        >
          {(s, g) => (
            <>
              <Alan etiket="Başlık">{(i) => <Girdi id={i} value={s.t} onChange={(e) => g({ t: e.target.value })} />}</Alan>
              <Alan etiket="Metin">{(i) => <MetinAlani id={i} value={s.d} onChange={(e) => g({ d: e.target.value })} className="!min-h-[76px]" />}</Alan>
            </>
          )}
        </NesneListesi>
      </Bolum>

      <Bolum baslik="Sık sorulan sorular" aciklama="Bu sayfanın soruları; arama motorlarına da soru-cevap olarak bildirilir.">
        <NesneListesi
          degerler={form.faqs}
          degisti={(faqs) => guncelle({ faqs })}
          yeni={() => ({ q: "", a: "" })}
          ekleEtiketi="Soru ekle"
          baslik={(_, i) => `${i + 1}. soru`}
        >
          {(s, g) => (
            <>
              <Alan etiket="Soru">{(i) => <Girdi id={i} value={s.q} onChange={(e) => g({ q: e.target.value })} />}</Alan>
              <Alan etiket="Cevap">{(i) => <MetinAlani id={i} value={s.a} onChange={(e) => g({ a: e.target.value })} />}</Alan>
            </>
          )}
        </NesneListesi>
      </Bolum>

      <Bolum baslik="Kapanış kutusu" aciklama="Sayfanın sonundaki mavi geçişli kutu.">
        <Alan etiket="Başlık">{(i) => <Girdi id={i} value={form.cta.title} onChange={(e) => guncelle({ cta: { ...form.cta, title: e.target.value } })} />}</Alan>
        <Alan etiket="Metin">{(i) => <MetinAlani id={i} value={form.cta.desc} onChange={(e) => guncelle({ cta: { ...form.cta, desc: e.target.value } })} className="!min-h-[76px]" />}</Alan>
      </Bolum>

      {kayitTarihi && (
        <div className="flex justify-end">
          <Buton varyant="beyaz" ikon={RotateCcw} onClick={() => setSifirlaOnay(true)}>
            Varsayılan metinlere dön
          </Buton>
        </div>
      )}

      <OnayPenceresi
        acik={sifirlaOnay}
        baslik="Varsayılan metinlere dönülsün mü?"
        metin="Bu sayfada panelden yaptığınız tüm metin değişiklikleri silinir ve sayfa ilk haline döner."
        onayEtiketi="Varsayılana dön"
        yukleniyor={sifirlaniyor}
        onayla={sifirla}
        vazgec={() => setSifirlaOnay(false)}
      />
    </div>
  );
}
