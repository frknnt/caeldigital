"use client";

import { createClient, type PostgrestError } from "@supabase/supabase-js";

/* Admin panelinin tarayıcı tarafı Supabase istemcisi. Oturum tarayıcıda saklanır;
   veriler Supabase güvenlik kurallarıyla (RLS) korunur: yazma işlemleri sadece giriş yapmış kullanıcıya açık. */
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

/* Kayıttan sonra sitedeki sayfaların önbelleğini yeniler; hata olursa sayfalar en geç 5 dakikada yenilenir */
export async function siteyiYenile() {
  try {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    if (!token) return;
    await fetch("/api/admin/yenile", { method: "POST", headers: { Authorization: `Bearer ${token}` } });
  } catch {
    /* sessizce geç */
  }
}

/* Görseli "portfolio-images" deposuna yükler ve herkese açık adresini döner */
export async function gorselYukle(dosya: File, klasor: string): Promise<string> {
  const uzanti = (dosya.name.split(".").pop() || "png").toLowerCase();
  const ad = slugYap(dosya.name.replace(/\.[^.]+$/, "")) || "gorsel";
  const yol = `${klasor}/${ad}-${Date.now()}.${uzanti}`;
  const { error } = await supabase.storage
    .from("portfolio-images")
    .upload(yol, dosya, { cacheControl: "31536000", upsert: false });
  if (error) throw error;
  return supabase.storage.from("portfolio-images").getPublicUrl(yol).data.publicUrl;
}

/* Türkçe karakterleri sadeleştirerek adres parçası üretir */
export function slugYap(metin: string): string {
  const harita: Record<string, string> = { ç: "c", ğ: "g", ı: "i", İ: "i", ö: "o", ş: "s", ü: "u" };
  return metin
    .replace(/[çğıİöşü]/gi, (h) => harita[h] ?? harita[h.toLowerCase()] ?? h)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

/* Tablo kurulmamışsa (SQL henüz çalıştırılmadıysa) true döner */
export function tabloYok(error: PostgrestError | null): boolean {
  return !!error && (error.code === "PGRST205" || error.code === "42P01");
}

/* Supabase hata mesajını kullanıcıya gösterilecek Türkçe metne çevirir */
export function hataMetni(error: { message?: string; code?: string } | null | undefined): string {
  if (!error) return "Bilinmeyen bir hata oluştu.";
  if (error.code === "PGRST205" || error.code === "42P01") return "Bu bölümün tablosu henüz kurulmamış. supabase-admin-panel.sql dosyasını Supabase'de çalıştırın.";
  if (error.code === "23505") return "Bu adres (slug) başka bir kayıtta kullanılıyor.";
  if (error.message?.includes("JWT")) return "Oturumunuzun süresi doldu. Lütfen tekrar giriş yapın.";
  return error.message || "Bilinmeyen bir hata oluştu.";
}

/* Listedeki sıralamayı (sort_order) 1'den başlayarak kaydeder */
export async function sirayiKaydet(tablo: string, idler: string[]) {
  const sonuclar = await Promise.all(
    idler.map((id, i) => supabase.from(tablo).update({ sort_order: i + 1 }).eq("id", id))
  );
  const hata = sonuclar.find((s) => s.error)?.error;
  if (hata) throw hata;
}
