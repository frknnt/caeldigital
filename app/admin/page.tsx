"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, FileText, FolderOpen, Inbox, MessageCircleQuestion, Plus, Shapes, type LucideIcon } from "lucide-react";
import { supabase, tabloYok } from "./_ui/supabase";
import { ButonLink, IKON, SayfaBasi, Uyari, tarih } from "./_ui/ui";

type Sayi = { toplam: number; ek?: string } | null;
type SonMesaj = { id: string; full_name: string; message: string; is_read: boolean; created_at: string };
type SonYazi = { id: string; title: string; status: string; created_at: string };

const say = async (tablo: string, filtre?: [string, unknown]) => {
  let q = supabase.from(tablo).select("id", { count: "exact", head: true });
  if (filtre) q = q.eq(filtre[0], filtre[1]);
  const { count, error } = await q;
  return { count: count ?? 0, error };
};

export default function GenelBakis() {
  const [sayilar, setSayilar] = useState<Record<string, Sayi>>({});
  const [eksikTablo, setEksikTablo] = useState(false);
  const [mesajlar, setMesajlar] = useState<SonMesaj[]>([]);
  const [yazilar, setYazilar] = useState<SonYazi[]>([]);

  useEffect(() => {
    let aktif = true;
    (async () => {
      const [blog, taslak, proje, logo, sss, mesaj, okunmamis, ayar, m, y] = await Promise.all([
        say("blogs"),
        say("blogs", ["status", "draft"]),
        say("projects"),
        say("client_logos"),
        say("faqs"),
        say("contact_forms"),
        say("contact_forms", ["is_read", false]),
        supabase.from("site_settings").select("id").limit(1),
        supabase.from("contact_forms").select("id, full_name, message, is_read, created_at").order("created_at", { ascending: false }).limit(4),
        supabase.from("blogs").select("id, title, status, created_at").order("created_at", { ascending: false }).limit(4),
      ]);
      if (!aktif) return;
      setEksikTablo([proje, logo, sss].some((s) => tabloYok(s.error)) || tabloYok(ayar.error));
      setSayilar({
        blog: { toplam: blog.count, ek: taslak.count ? `${taslak.count} taslak` : "Hepsi yayında" },
        proje: proje.error ? null : { toplam: proje.count },
        logo: logo.error ? null : { toplam: logo.count },
        sss: sss.error ? null : { toplam: sss.count },
        mesaj: { toplam: mesaj.count, ek: okunmamis.count ? `${okunmamis.count} okunmamış` : "Hepsi okundu" },
      });
      setMesajlar((m.data ?? []) as SonMesaj[]);
      setYazilar((y.data ?? []) as SonYazi[]);
    })();
    return () => {
      aktif = false;
    };
  }, []);

  const kartlar: { anahtar: string; etiket: string; href: string; ikon: LucideIcon }[] = [
    { anahtar: "blog", etiket: "Blog yazıları", href: "/admin/blog", ikon: FileText },
    { anahtar: "proje", etiket: "Projeler", href: "/admin/projeler", ikon: FolderOpen },
    { anahtar: "logo", etiket: "Müşteri logoları", href: "/admin/logolar", ikon: Shapes },
    { anahtar: "sss", etiket: "Sık sorulan sorular", href: "/admin/sss", ikon: MessageCircleQuestion },
    { anahtar: "mesaj", etiket: "Mesajlar", href: "/admin/mesajlar", ikon: Inbox },
  ];

  return (
    <div className="space-y-10">
      <SayfaBasi ust="Genel bakış" baslik="Hoş geldiniz" aciklama="Sitedeki blog yazılarını, projeleri, logoları, soruları, hizmet sayfalarını ve iletişim bilgilerini buradan yönetebilirsiniz.">
        <ButonLink href="/admin/blog/yeni" ikon={Plus}>
          Yeni blog yazısı
        </ButonLink>
      </SayfaBasi>

      {eksikTablo && (
        <Uyari>
          Projeler, logolar, sorular ve iletişim bilgileri için gereken tablolar henüz kurulmamış. Proje klasöründeki{" "}
          <strong className="font-medium">supabase-admin-panel.sql</strong> dosyasını Supabase SQL Editor&apos;da bir kez çalıştırın. O zamana kadar
          site bu bölümlerde mevcut içeriği göstermeye devam eder.
        </Uyari>
      )}

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {kartlar.map(({ anahtar, etiket, href, ikon: Ikon }) => {
          const s = sayilar[anahtar];
          return (
            <li key={anahtar}>
              <Link href={href} className="group flex h-full flex-col justify-between gap-6 rounded-[20px] bg-[#f2f4f7] p-5 transition-colors hover:bg-[#e9ecf1]">
                <span className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
                    <Ikon {...IKON} aria-hidden />
                  </span>
                  <ArrowUpRight {...IKON} size={16} className="text-[#9a9a9a] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
                <span>
                  <span className="block text-[30px] font-semibold leading-none tracking-[-0.03em] tabular-nums">
                    {anahtar in sayilar ? (s ? s.toplam : "–") : <span className="inline-block h-7 w-8 animate-pulse rounded bg-white" />}
                  </span>
                  <span className="mt-2 block text-[14px] text-[#1a1a1a]">{etiket}</span>
                  {s?.ek && <span className="block text-[13px] text-[#6b6b6b]">{s.ek}</span>}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-[24px] bg-[#f2f4f7] p-5 md:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-medium tracking-[-0.02em]">Son mesajlar</h2>
            <Link href="/admin/mesajlar" className="text-[14px] text-[#6b6b6b] hover:text-[#1a1a1a]">
              Tümü
            </Link>
          </div>
          <ul className="mt-4 space-y-2">
            {mesajlar.length === 0 && <li className="rounded-[14px] bg-white px-4 py-6 text-center text-[14px] text-[#6b6b6b]">Henüz mesaj yok.</li>}
            {mesajlar.map((m) => (
              <li key={m.id}>
                <Link href={`/admin/mesajlar?ac=${m.id}`} className="flex items-start gap-3 rounded-[14px] bg-white px-4 py-3 transition-colors hover:bg-[#fafbfc]">
                  <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${m.is_read ? "bg-transparent" : "bg-[#093efe]"}`} aria-label={m.is_read ? undefined : "Okunmamış"} />
                  <span className="min-w-0 flex-1">
                    <span className="flex justify-between gap-3 text-[14.5px]">
                      <span className={m.is_read ? "" : "font-medium"}>{m.full_name}</span>
                      <span className="shrink-0 text-[13px] text-[#9a9a9a]">{tarih(m.created_at)}</span>
                    </span>
                    <span className="mt-0.5 block truncate text-[14px] text-[#6b6b6b]">{m.message}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[24px] bg-[#f2f4f7] p-5 md:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-medium tracking-[-0.02em]">Son blog yazıları</h2>
            <Link href="/admin/blog" className="text-[14px] text-[#6b6b6b] hover:text-[#1a1a1a]">
              Tümü
            </Link>
          </div>
          <ul className="mt-4 space-y-2">
            {yazilar.length === 0 && <li className="rounded-[14px] bg-white px-4 py-6 text-center text-[14px] text-[#6b6b6b]">Henüz yazı yok.</li>}
            {yazilar.map((y) => (
              <li key={y.id}>
                <Link href={`/admin/blog/${y.id}`} className="flex items-center justify-between gap-3 rounded-[14px] bg-white px-4 py-3 transition-colors hover:bg-[#fafbfc]">
                  <span className="min-w-0 truncate text-[14.5px]">{y.title}</span>
                  <span className={`shrink-0 text-[13px] ${y.status === "published" ? "text-[#16794a]" : "text-[#6b6b6b]"}`}>
                    {y.status === "published" ? "Yayında" : "Taslak"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
