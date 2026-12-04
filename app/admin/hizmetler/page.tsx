"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { HIZMET_METINLERI } from "@/lib/hizmet-metinleri";
import { hataMetni, supabase, tabloYok } from "../_ui/supabase";
import { IKON, Rozet, SayfaBasi, Uyari, tarih } from "../_ui/ui";

export default function Hizmetler() {
  const [kayitlar, setKayitlar] = useState<Record<string, string> | null>(null);
  const [hata, setHata] = useState("");

  useEffect(() => {
    let aktif = true;
    supabase
      .from("service_pages")
      .select("slug, updated_at")
      .then(({ data, error }) => {
        if (!aktif) return;
        if (tabloYok(error)) setHata("Hizmet sayfaları tablosu henüz kurulmamış. supabase-admin-panel.sql dosyasını Supabase SQL Editor'da çalıştırın; o zamana kadar düzenleme kaydedilemez.");
        else if (error) setHata(hataMetni(error));
        setKayitlar(Object.fromEntries((data ?? []).map((d) => [d.slug, d.updated_at])));
      });
    return () => {
      aktif = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      <SayfaBasi
        ust="Hizmetler"
        baslik="Hizmet sayfaları"
        aciklama="Dört hizmet sayfasının metinleri: tanıtım blokları, sonuçlar, paketler, çalışma adımları, sorular ve kapanış kutusu. Görseller ve tasarım sabit kalır."
      />
      {hata && <Uyari>{hata}</Uyari>}
      <ul className="grid gap-3 md:grid-cols-2">
        {Object.values(HIZMET_METINLERI).map((h) => {
          const guncel = kayitlar?.[h.slug];
          return (
            <li key={h.slug}>
              <Link href={`/admin/hizmetler/${h.slug}`} className="group flex h-full flex-col justify-between gap-8 rounded-[24px] bg-[#f2f4f7] p-6 transition-colors hover:bg-[#e9ecf1]">
                <span className="flex items-start justify-between gap-4">
                  <span>
                    <span className="block text-[20px] font-medium tracking-[-0.025em]">{h.name.charAt(0).toLocaleUpperCase("tr") + h.name.slice(1)}</span>
                    <span className="mt-1 block text-[14px] text-[#6b6b6b]">/hizmetlerimiz/{h.slug}</span>
                  </span>
                  <ArrowUpRight {...IKON} className="text-[#9a9a9a] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
                <span className="flex flex-wrap items-center gap-2 text-[13.5px] text-[#6b6b6b]">
                  {kayitlar === null ? (
                    <span className="inline-block h-6 w-24 animate-pulse rounded-full bg-white" />
                  ) : guncel ? (
                    <>
                      <Rozet ton="yesil">Panelden düzenlendi</Rozet>
                      {tarih(guncel, true)}
                    </>
                  ) : (
                    <Rozet>Varsayılan metin</Rozet>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
