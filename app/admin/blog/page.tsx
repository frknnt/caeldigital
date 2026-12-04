"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ExternalLink, FileText, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { hataMetni, siteyiYenile, supabase } from "../_ui/supabase";
import { Bos, ButonLink, IKON, IkonButon, OnayPenceresi, Rozet, SayfaBasi, Uyari, Yukleniyor, bildir, tarih } from "../_ui/ui";

export type BlogOzet = {
  id: string;
  title: string;
  slug: string;
  category: string;
  status: "draft" | "published";
  published_at: string | null;
  created_at: string;
  updated_at: string | null;
};

const FILTRELER = [
  { deger: "hepsi", etiket: "Tümü" },
  { deger: "published", etiket: "Yayında" },
  { deger: "draft", etiket: "Taslak" },
] as const;

export default function BlogListesi() {
  const [yazilar, setYazilar] = useState<BlogOzet[] | null>(null);
  const [hata, setHata] = useState("");
  const [arama, setArama] = useState("");
  const [filtre, setFiltre] = useState<(typeof FILTRELER)[number]["deger"]>("hepsi");
  const [silinecek, setSilinecek] = useState<BlogOzet | null>(null);
  const [siliniyor, setSiliniyor] = useState(false);

  useEffect(() => {
    let aktif = true;
    supabase
      .from("blogs")
      .select("id, title, slug, category, status, published_at, created_at, updated_at")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!aktif) return;
        if (error) setHata(hataMetni(error));
        setYazilar((data ?? []) as BlogOzet[]);
      });
    return () => {
      aktif = false;
    };
  }, []);

  const gorunen = useMemo(() => {
    const a = arama.trim().toLocaleLowerCase("tr");
    return (yazilar ?? []).filter(
      (y) =>
        (filtre === "hepsi" || y.status === filtre) &&
        (!a || y.title.toLocaleLowerCase("tr").includes(a) || y.category?.toLocaleLowerCase("tr").includes(a))
    );
  }, [yazilar, arama, filtre]);

  const sil = async () => {
    if (!silinecek) return;
    setSiliniyor(true);
    const { error } = await supabase.from("blogs").delete().eq("id", silinecek.id);
    setSiliniyor(false);
    if (error) return bildir(hataMetni(error), "hata");
    setYazilar((l) => (l ?? []).filter((y) => y.id !== silinecek.id));
    setSilinecek(null);
    bildir("Yazı silindi.");
    siteyiYenile();
  };

  const sayi = (d: string) => (d === "hepsi" ? yazilar?.length : yazilar?.filter((y) => y.status === d).length) ?? 0;

  return (
    <div className="space-y-8">
      <SayfaBasi
        ust="Blog"
        baslik="Blog yazıları"
        aciklama="Yazılar /blog sayfasında ve ana sayfadaki son rehberlerde görünür. Kapak görselleri başlık ve kategoriden otomatik üretilir."
      >
        <ButonLink href="/admin/blog/yeni" ikon={Plus}>
          Yeni yazı
        </ButonLink>
      </SayfaBasi>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {FILTRELER.map((f) => (
            <button
              key={f.deger}
              type="button"
              aria-pressed={filtre === f.deger}
              onClick={() => setFiltre(f.deger)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[14px] transition-colors ${
                filtre === f.deger ? "bg-[#1a1a1a] text-white" : "bg-[#f2f4f7] text-[#1a1a1a] hover:bg-[#e6e9ee]"
              }`}
            >
              {f.etiket}
              <span className={filtre === f.deger ? "text-white/60" : "text-[#9a9a9a]"}>{sayi(f.deger)}</span>
            </button>
          ))}
        </div>
        <label className="relative block md:w-[300px]">
          <span className="sr-only">Yazılarda ara</span>
          <Search {...IKON} size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9a9a9a]" aria-hidden />
          <input
            value={arama}
            onChange={(e) => setArama(e.target.value)}
            placeholder="Başlık ya da kategori ara"
            className="h-10 w-full rounded-full bg-[#f2f4f7] pl-10 pr-4 text-[14.5px] outline-none placeholder:text-[#9a9a9a] focus:ring-2 focus:ring-[#1a1a1a]/10"
          />
        </label>
      </div>

      {hata && <Uyari ton="kirmizi">{hata}</Uyari>}

      {yazilar === null ? (
        <Yukleniyor />
      ) : gorunen.length === 0 ? (
        <Bos ikon={FileText} baslik={yazilar.length ? "Eşleşen yazı yok" : "Henüz blog yazısı yok"} aciklama={yazilar.length ? "Aramayı ya da filtreyi değiştirin." : "İlk yazınızı ekleyin; kapağı otomatik oluşturulur."}>
          {!yazilar.length && (
            <ButonLink href="/admin/blog/yeni" ikon={Plus}>
              Yeni yazı
            </ButonLink>
          )}
        </Bos>
      ) : (
        <ul className="space-y-2.5">
          {gorunen.map((y) => (
            <li key={y.id} className="flex items-center gap-4 rounded-[20px] bg-[#f2f4f7] p-3 pr-4">
              <Link href={`/admin/blog/${y.id}`} className="flex min-w-0 flex-1 items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={y.status === "published" ? `/blog-kapak/${y.slug}` : "/cael-logo.webp"}
                  alt=""
                  loading="lazy"
                  className={`hidden h-[64px] w-[86px] shrink-0 rounded-[12px] sm:block ${y.status === "published" ? "object-cover" : "bg-white object-contain p-4 opacity-40"}`}
                />
                <span className="min-w-0">
                  <span className="block truncate text-[16px] font-medium tracking-[-0.01em] hover:underline hover:underline-offset-4">{y.title}</span>
                  <span className="mt-1 block text-[13.5px] text-[#6b6b6b]">
                    {y.category} · {tarih(y.published_at || y.created_at)}
                  </span>
                </span>
              </Link>
              <Rozet ton={y.status === "published" ? "yesil" : "gri"}>{y.status === "published" ? "Yayında" : "Taslak"}</Rozet>
              <div className="flex">
                {y.status === "published" && (
                  <a
                    href={`/blog/${y.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Sitede görüntüle"
                    title="Sitede görüntüle"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6b6b6b] hover:bg-[#e6e9ee] hover:text-[#1a1a1a]"
                  >
                    <ExternalLink {...IKON} size={17} aria-hidden />
                  </a>
                )}
                <Link
                  href={`/admin/blog/${y.id}`}
                  aria-label="Düzenle"
                  title="Düzenle"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6b6b6b] hover:bg-[#e6e9ee] hover:text-[#1a1a1a]"
                >
                  <Pencil {...IKON} size={17} aria-hidden />
                </Link>
                <IkonButon ikon={Trash2} etiket="Sil" tehlike onClick={() => setSilinecek(y)} />
              </div>
            </li>
          ))}
        </ul>
      )}

      <OnayPenceresi
        acik={!!silinecek}
        baslik="Yazı silinsin mi?"
        metin={<>“{silinecek?.title}” kalıcı olarak silinecek ve sitedeki adresi çalışmayacak. Bu işlem geri alınamaz.</>}
        yukleniyor={siliniyor}
        onayla={sil}
        vazgec={() => setSilinecek(null)}
      />
    </div>
  );
}
