"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ExternalLink, FolderOpen, Pencil, Plus, Trash2 } from "lucide-react";
import type { Proje } from "@/lib/site-varsayilan";
import { hataMetni, siteyiYenile, sirayiKaydet, supabase, tabloYok } from "../_ui/supabase";
import { Bos, ButonLink, IKON, IkonButon, OnayPenceresi, Rozet, SayfaBasi, Uyari, Yukleniyor, bildir, tasi } from "../_ui/ui";

export default function Projeler() {
  const [projeler, setProjeler] = useState<Proje[] | null>(null);
  const [hata, setHata] = useState("");
  const [kurulumYok, setKurulumYok] = useState(false);
  const [silinecek, setSilinecek] = useState<Proje | null>(null);
  const [siliniyor, setSiliniyor] = useState(false);

  useEffect(() => {
    let aktif = true;
    supabase
      .from("projects")
      .select("*")
      .order("sort_order")
      .order("created_at")
      .then(({ data, error }) => {
        if (!aktif) return;
        if (tabloYok(error)) setKurulumYok(true);
        else if (error) setHata(hataMetni(error));
        setProjeler((data ?? []) as Proje[]);
      });
    return () => {
      aktif = false;
    };
  }, []);

  const sirala = async (i: number, yon: -1 | 1) => {
    if (!projeler) return;
    const yeni = tasi(projeler, i, yon);
    setProjeler(yeni);
    try {
      await sirayiKaydet("projects", yeni.map((p) => p.id));
      siteyiYenile();
    } catch (e) {
      bildir(hataMetni(e as Error), "hata");
    }
  };

  const sil = async () => {
    if (!silinecek) return;
    setSiliniyor(true);
    const { error } = await supabase.from("projects").delete().eq("id", silinecek.id);
    setSiliniyor(false);
    if (error) return bildir(hataMetni(error), "hata");
    setProjeler((l) => (l ?? []).filter((p) => p.id !== silinecek.id));
    setSilinecek(null);
    bildir("Proje silindi.");
    siteyiYenile();
  };

  return (
    <div className="space-y-8">
      <SayfaBasi
        ust="Portfolyo"
        baslik="Projeler"
        aciklama="Projeler /portfolyo sayfasında bu sırayla listelenir. “Ana sayfada” işaretli olanlar ana sayfadaki Öne Çıkan Çalışmalarımız bölümünde görünür."
      >
        {!kurulumYok && (
          <ButonLink href="/admin/projeler/yeni" ikon={Plus}>
            Yeni proje
          </ButonLink>
        )}
      </SayfaBasi>

      {kurulumYok && (
        <Uyari>
          Projeler tablosu henüz kurulmamış. <strong className="font-medium">supabase-admin-panel.sql</strong> dosyasını Supabase SQL Editor&apos;da çalıştırdığınızda
          sitedeki mevcut projeler buraya otomatik aktarılır.
        </Uyari>
      )}
      {hata && <Uyari ton="kirmizi">{hata}</Uyari>}

      {projeler === null ? (
        <Yukleniyor />
      ) : projeler.length === 0 ? (
        !kurulumYok && (
          <Bos ikon={FolderOpen} baslik="Henüz proje yok" aciklama="İlk projenizi ekleyin.">
            <ButonLink href="/admin/projeler/yeni" ikon={Plus}>
              Yeni proje
            </ButonLink>
          </Bos>
        )
      ) : (
        <ul className="space-y-2.5">
          {projeler.map((p, i) => (
            <li key={p.id} className="flex items-center gap-4 rounded-[20px] bg-[#f2f4f7] p-3 pr-3 md:pr-4">
              <Link href={`/admin/projeler/${p.id}`} className="flex min-w-0 flex-1 items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image_url || "/cael-logo.webp"} alt="" loading="lazy" className="h-[72px] w-[96px] shrink-0 rounded-[12px] bg-white object-cover" />
                <span className="min-w-0">
                  <span className="block truncate text-[16px] font-medium tracking-[-0.01em]">{p.name}</span>
                  <span className="mt-1 block truncate text-[13.5px] text-[#6b6b6b]">
                    {p.services.join(" · ")}
                    {p.sector ? ` — ${p.sector}` : ""}
                  </span>
                  <span className="mt-2 flex flex-wrap gap-1.5">
                    {!p.is_published && <Rozet>Gizli</Rozet>}
                    {p.show_on_home && <Rozet ton="mavi">Ana sayfada</Rozet>}
                    {p.site_url && <Rozet>Canlı site</Rozet>}
                  </span>
                </span>
              </Link>
              <div className="flex shrink-0 flex-wrap justify-end">
                <IkonButon ikon={ArrowUp} etiket="Yukarı taşı" disabled={i === 0} onClick={() => sirala(i, -1)} />
                <IkonButon ikon={ArrowDown} etiket="Aşağı taşı" disabled={i === projeler.length - 1} onClick={() => sirala(i, 1)} />
                {p.site_url && (
                  <a
                    href={p.site_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Siteyi aç"
                    title="Siteyi aç"
                    className="hidden h-9 w-9 items-center justify-center rounded-full text-[#6b6b6b] hover:bg-[#e6e9ee] hover:text-[#1a1a1a] sm:inline-flex"
                  >
                    <ExternalLink {...IKON} size={17} aria-hidden />
                  </a>
                )}
                <Link
                  href={`/admin/projeler/${p.id}`}
                  aria-label="Düzenle"
                  title="Düzenle"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6b6b6b] hover:bg-[#e6e9ee] hover:text-[#1a1a1a]"
                >
                  <Pencil {...IKON} size={17} aria-hidden />
                </Link>
                <IkonButon ikon={Trash2} etiket="Sil" tehlike onClick={() => setSilinecek(p)} />
              </div>
            </li>
          ))}
        </ul>
      )}

      <OnayPenceresi
        acik={!!silinecek}
        baslik="Proje silinsin mi?"
        metin={<>“{silinecek?.name}” portfolyodan ve ana sayfadan kaldırılacak. Bu işlem geri alınamaz; sadece gizlemek için düzenleme ekranındaki “Sitede göster” anahtarını kapatabilirsiniz.</>}
        yukleniyor={siliniyor}
        onayla={sil}
        vazgec={() => setSilinecek(null)}
      />
    </div>
  );
}
