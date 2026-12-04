"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ExternalLink, Save, Trash2 } from "lucide-react";
import { parseContent } from "@/lib/blog-icerik";
import { hataMetni, siteyiYenile, slugYap, supabase } from "../../_ui/supabase";
import {
  Alan,
  Anahtar,
  Bolum,
  Buton,
  Girdi,
  IKON,
  MetinAlani,
  OnayPenceresi,
  Secenekler,
  Uyari,
  Yukleniyor,
  bildir,
  tarih,
} from "../../_ui/ui";

type Blog = {
  id?: string;
  title: string;
  slug: string;
  category: string;
  content: string;
  status: "draft" | "published";
  published_at: string | null;
  created_at?: string;
  updated_at?: string | null;
  meta_title: string;
  meta_description: string;
  seo_keywords: string;
  focus_keyword: string;
};

const BOS: Blog = {
  title: "",
  slug: "",
  category: "",
  content: "",
  status: "draft",
  published_at: null,
  meta_title: "",
  meta_description: "",
  seo_keywords: "",
  focus_keyword: "",
};

const TEMEL_KATEGORILER = ["Web Tasarım", "Sosyal Medya", "Reklam Yönetimi", "Pazarlama", "Yazılım"];

export default function BlogDuzenle() {
  const { id } = useParams<{ id: string }>();
  const yeni = id === "yeni";
  const router = useRouter();

  const [form, setForm] = useState<Blog | null>(yeni ? BOS : null);
  const [ilk, setIlk] = useState<string>(JSON.stringify(BOS));
  const [slugElle, setSlugElle] = useState(!yeni);
  const [kategoriler, setKategoriler] = useState<string[]>(TEMEL_KATEGORILER);
  const [sekme, setSekme] = useState<"yaz" | "onizle">("yaz");
  const [kaydediliyor, setKaydediliyor] = useState(false);
  const [hata, setHata] = useState("");
  const [silOnay, setSilOnay] = useState(false);
  const [siliniyor, setSiliniyor] = useState(false);
  const [bulunamadi, setBulunamadi] = useState(false);

  useEffect(() => {
    let aktif = true;
    supabase
      .from("blogs")
      .select("category")
      .then(({ data }) => {
        if (!aktif || !data) return;
        setKategoriler([...new Set([...TEMEL_KATEGORILER, ...data.map((d) => d.category).filter(Boolean)])]);
      });
    if (!yeni) {
      supabase
        .from("blogs")
        .select("*")
        .eq("id", id)
        .maybeSingle()
        .then(({ data, error }) => {
          if (!aktif) return;
          if (error || !data) return setBulunamadi(true);
          const b: Blog = {
            ...BOS,
            ...data,
            meta_title: data.meta_title ?? "",
            meta_description: data.meta_description ?? "",
            seo_keywords: data.seo_keywords ?? "",
            focus_keyword: data.focus_keyword ?? "",
          };
          setForm(b);
          setIlk(JSON.stringify(b));
        });
    }
    return () => {
      aktif = false;
    };
  }, [id, yeni]);

  const degisti = form !== null && JSON.stringify(form) !== ilk;

  /* Kaydedilmemiş değişiklik varken sayfadan çıkışta uyar */
  useEffect(() => {
    if (!degisti) return;
    const uyar = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", uyar);
    return () => window.removeEventListener("beforeunload", uyar);
  }, [degisti]);

  const onizleme = useMemo(() => (form ? parseContent(form.content, form.title) : null), [form]);

  if (bulunamadi) {
    return (
      <div className="space-y-4">
        <Uyari ton="kirmizi">Bu yazı bulunamadı. Silinmiş olabilir.</Uyari>
        <Link href="/admin/blog" className="text-[15px] underline underline-offset-4">
          Blog yazılarına dön
        </Link>
      </div>
    );
  }
  if (!form) return <Yukleniyor satir={6} />;

  const guncelle = (parca: Partial<Blog>) => setForm((f) => (f ? { ...f, ...parca } : f));
  const kelime = form.content.trim() ? form.content.trim().split(/\s+/).length : 0;

  const kaydet = async () => {
    setHata("");
    const slug = slugYap(form.slug || form.title);
    if (!form.title.trim()) return setHata("Başlık boş olamaz.");
    if (!slug) return setHata("Yazının adresi (slug) boş olamaz.");
    if (!form.category.trim()) return setHata("Bir kategori seçin.");
    if (!form.content.trim()) return setHata("Yazı metni boş olamaz.");

    setKaydediliyor(true);
    const { data: ayni } = await supabase.from("blogs").select("id").eq("slug", slug).neq("id", form.id ?? "00000000-0000-0000-0000-000000000000").limit(1);
    if (ayni?.length) {
      setKaydediliyor(false);
      return setHata("Bu adres başka bir yazıda kullanılıyor. Adresi değiştirin.");
    }

    const simdi = new Date().toISOString();
    const yuk = {
      title: form.title.trim(),
      slug,
      category: form.category.trim(),
      content: form.content.trim(),
      status: form.status,
      published_at: form.status === "published" ? form.published_at || simdi : form.published_at,
      updated_at: simdi,
      meta_title: form.meta_title.trim() || null,
      meta_description: form.meta_description.trim() || null,
      seo_keywords: form.seo_keywords.trim() || null,
      focus_keyword: form.focus_keyword.trim() || null,
    };

    const { data, error } = yeni
      ? await supabase.from("blogs").insert({ ...yuk, author: "Cael Digital" }).select().single()
      : await supabase.from("blogs").update(yuk).eq("id", form.id!).select().single();
    setKaydediliyor(false);
    if (error) return setHata(hataMetni(error));

    const kayitli: Blog = { ...form, ...yuk, id: data.id, meta_title: yuk.meta_title ?? "", meta_description: yuk.meta_description ?? "", seo_keywords: yuk.seo_keywords ?? "", focus_keyword: yuk.focus_keyword ?? "" };
    setForm(kayitli);
    setIlk(JSON.stringify(kayitli));
    setSlugElle(true);
    bildir(yeni ? "Yazı oluşturuldu." : "Değişiklikler kaydedildi.");
    siteyiYenile();
    if (yeni) router.replace(`/admin/blog/${data.id}`);
  };

  const sil = async () => {
    setSiliniyor(true);
    const { error } = await supabase.from("blogs").delete().eq("id", form.id!);
    setSiliniyor(false);
    if (error) return bildir(hataMetni(error), "hata");
    setIlk(JSON.stringify(form));
    bildir("Yazı silindi.");
    siteyiYenile();
    router.replace("/admin/blog");
  };

  const yayinda = !yeni && JSON.parse(ilk).status === "published";

  return (
    <div className="space-y-6">
      {/* Üst çubuk */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/admin/blog" className="inline-flex items-center gap-1.5 text-[14px] text-[#6b6b6b] hover:text-[#1a1a1a]">
            <ArrowLeft {...IKON} size={16} aria-hidden />
            Blog yazıları
          </Link>
          <h1 className="mt-2 text-[28px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[34px]">{yeni ? "Yeni yazı" : "Yazıyı düzenle"}</h1>
          {!yeni && (
            <p className="mt-1.5 text-[13.5px] text-[#6b6b6b]">
              Oluşturuldu {tarih(form.created_at)}
              {form.updated_at ? ` · Son düzenleme ${tarih(form.updated_at, true)}` : ""}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2 md:shrink-0 md:flex-nowrap md:justify-end">
          {degisti && <span className="whitespace-nowrap text-[13.5px] text-[#6b6b6b]">Kaydedilmemiş değişiklik var</span>}
          {yayinda && (
            <a href={`/blog/${JSON.parse(ilk).slug}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-[#f2f4f7] px-5 text-[15px] hover:bg-[#e6e9ee]">
              <ExternalLink {...IKON} size={16} aria-hidden />
              Sitede gör
            </a>
          )}
          <Buton ikon={Save} yukleniyor={kaydediliyor} onClick={kaydet} disabled={!degisti && !yeni}>
            {form.status === "published" ? (yayinda ? "Kaydet" : "Kaydet ve yayınla") : "Taslağı kaydet"}
          </Buton>
        </div>
      </div>

      {hata && <Uyari ton="kirmizi">{hata}</Uyari>}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        {/* Sol: başlık ve metin */}
        <div className="space-y-5">
          <Bolum baslik="İçerik">
            <Alan etiket="Başlık">
              {(i) => (
                <Girdi
                  id={i}
                  value={form.title}
                  onChange={(e) => guncelle({ title: e.target.value, ...(slugElle ? {} : { slug: slugYap(e.target.value) }) })}
                  placeholder="Örn. Küçük işletmeler için web sitesi rehberi"
                  className="!h-12 text-[17px]"
                />
              )}
            </Alan>

            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-inset ring-[#e4e7ec]" role="tablist">
                  {(["yaz", "onizle"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      role="tab"
                      aria-selected={sekme === s}
                      onClick={() => setSekme(s)}
                      className={`h-8 rounded-full px-4 text-[14px] transition-colors ${sekme === s ? "bg-[#1a1a1a] text-white" : "text-[#6b6b6b] hover:text-[#1a1a1a]"}`}
                    >
                      {s === "yaz" ? "Yaz" : "Önizle"}
                    </button>
                  ))}
                </div>
                <span className="text-[13px] tabular-nums text-[#9a9a9a]">
                  {kelime} kelime · {Math.max(1, Math.ceil(kelime / 200))} dk okuma
                </span>
              </div>

              {sekme === "yaz" ? (
                <MetinAlani
                  aria-label="Yazı metni"
                  value={form.content}
                  onChange={(e) => guncelle({ content: e.target.value })}
                  className="min-h-[520px] text-[15.5px]"
                  placeholder={"Giriş paragrafı…\n\nAra başlık\n\nBu başlığın altındaki paragraf…\n\n- Liste maddesi\n- Liste maddesi"}
                />
              ) : (
                <div className="min-h-[520px] rounded-[12px] bg-white px-5 py-6 ring-1 ring-inset ring-[#e4e7ec] md:px-8">
                  {onizleme && onizleme.blocks.length === 0 && <p className="text-[15px] text-[#9a9a9a]">Önizlenecek metin yok.</p>}
                  <div className="space-y-4 text-[16px] leading-[1.75] text-[#1a1a1a]/85">
                    {onizleme?.blocks.map((b, i) =>
                      b.type === "h2" ? (
                        <h2 key={i} className="pt-4 text-[23px] font-semibold leading-[1.25] tracking-[-0.03em] text-[#1a1a1a]">
                          {b.text}
                        </h2>
                      ) : b.type === "h3" ? (
                        <h3 key={i} className="pt-2 text-[19px] font-medium tracking-[-0.02em] text-[#1a1a1a]">
                          {b.text}
                        </h3>
                      ) : b.type === "ul" ? (
                        <ul key={i} className="list-disc space-y-1.5 pl-5">
                          {b.items.map((m, k) => (
                            <li key={k}>{m}</li>
                          ))}
                        </ul>
                      ) : (
                        <p key={i}>{b.text}</p>
                      )
                    )}
                  </div>
                  {onizleme && onizleme.sorular.length > 0 && (
                    <div className="mt-8 rounded-[16px] bg-[#f2f4f7] p-5">
                      <p className="text-[14px] text-[#6b6b6b]">Sık sorulan sorular ({onizleme.sorular.length})</p>
                      <ul className="mt-3 space-y-3">
                        {onizleme.sorular.map((s, i) => (
                          <li key={i}>
                            <p className="font-medium">{s.soru}</p>
                            <p className="mt-1 text-[15px] text-[#6b6b6b]">{s.cevap.join(" ")}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
              <p className="mt-2 text-[13px] leading-[1.55] text-[#6b6b6b]">
                Paragrafları boş satırla ayırın. Tek başına duran, noktayla bitmeyen kısa satırlar ara başlık olur; işaret koymanıza gerek yok. “- ” ile başlayan
                satırlar liste olur. “Sık Sorulan Sorular” satırından sonra “1. Soru?” biçimindeki sorular soru-cevap bölümüne dönüşür.
              </p>
            </div>
          </Bolum>

          <Bolum baslik="Arama motoru (SEO)" aciklama="Boş bırakılan alanlarda yazının başlığı ve ilk cümleleri kullanılır.">
            <Alan etiket="SEO başlığı" sayac={{ deger: form.meta_title.length, sinir: 60 }}>
              {(i) => <Girdi id={i} value={form.meta_title} onChange={(e) => guncelle({ meta_title: e.target.value })} placeholder={form.title || "Arama sonuçlarındaki başlık"} />}
            </Alan>
            <Alan etiket="Açıklama" sayac={{ deger: form.meta_description.length, sinir: 160 }} ipucu="Blog listesinde yazının özeti olarak da görünür.">
              {(i) => <MetinAlani id={i} value={form.meta_description} onChange={(e) => guncelle({ meta_description: e.target.value })} className="min-h-[84px]" />}
            </Alan>
            <div className="grid gap-4 md:grid-cols-2">
              <Alan etiket="Odak anahtar kelime">
                {(i) => <Girdi id={i} value={form.focus_keyword} onChange={(e) => guncelle({ focus_keyword: e.target.value })} placeholder="web sitesi tasarımı" />}
              </Alan>
              <Alan etiket="Anahtar kelimeler" ipucu="Virgülle ayırın.">
                {(i) => <Girdi id={i} value={form.seo_keywords} onChange={(e) => guncelle({ seo_keywords: e.target.value })} placeholder="seo, web tasarım, izmir" />}
              </Alan>
            </div>
          </Bolum>
        </div>

        {/* Sağ: yayın ayarları */}
        <div className="space-y-5 lg:sticky lg:top-6">
          <Bolum baslik="Yayın">
            <Anahtar
              acik={form.status === "published"}
              degisti={(v) => guncelle({ status: v ? "published" : "draft" })}
              etiket={form.status === "published" ? "Yayında" : "Taslak"}
              aciklama={form.status === "published" ? "Yazı sitede görünür." : "Yazı sadece panelde görünür."}
            />
            <Alan etiket="Adres" ipucu={<>caeldigital.com/blog/{form.slug || "…"}</>}>
              {(i) => (
                <Girdi
                  id={i}
                  value={form.slug}
                  onChange={(e) => {
                    setSlugElle(true);
                    guncelle({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") });
                  }}
                  placeholder="otomatik-olusturulur"
                />
              )}
            </Alan>
            {yayinda && form.slug !== JSON.parse(ilk).slug && (
              <Uyari>Yayındaki yazının adresini değiştirirseniz eski bağlantılar çalışmaz.</Uyari>
            )}
          </Bolum>

          <Bolum baslik="Kategori">
            <Secenekler secenekler={kategoriler} secili={[form.category]} degisti={(k) => guncelle({ category: k })} />
            <Alan etiket="Ya da yeni kategori">
              {(i) => (
                <Girdi
                  id={i}
                  value={kategoriler.includes(form.category) ? "" : form.category}
                  onChange={(e) => guncelle({ category: e.target.value })}
                  placeholder="Kategori adı"
                />
              )}
            </Alan>
          </Bolum>

          <Bolum baslik="Kapak" aciklama="Kapak, başlık ve kategoriden otomatik üretilir. Yazı yayınlandığında burada görünür.">
            {yayinda ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`/blog-kapak/${JSON.parse(ilk).slug}?v=${encodeURIComponent(form.updated_at ?? "")}`}
                alt="Otomatik kapak"
                className="aspect-[1200/630] w-full rounded-[14px] bg-white object-cover"
              />
            ) : (
              <div className="flex aspect-[1200/630] items-center justify-center rounded-[14px] bg-white px-6 text-center text-[13.5px] text-[#9a9a9a]">
                Yayınlandıktan sonra önizlenir
              </div>
            )}
          </Bolum>

          {!yeni && (
            <Buton varyant="tehlike" ikon={Trash2} className="w-full" onClick={() => setSilOnay(true)}>
              Yazıyı sil
            </Buton>
          )}
        </div>
      </div>

      <OnayPenceresi
        acik={silOnay}
        baslik="Yazı silinsin mi?"
        metin={<>“{form.title}” kalıcı olarak silinecek. Bu işlem geri alınamaz.</>}
        yukleniyor={siliniyor}
        onayla={sil}
        vazgec={() => setSilOnay(false)}
      />
    </div>
  );
}
