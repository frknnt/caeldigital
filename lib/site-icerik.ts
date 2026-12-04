import { createClient } from "@supabase/supabase-js";
import { HIZMET_METINLERI, type HizmetMetni } from "./hizmet-metinleri";
import {
  VARSAYILAN_AYARLAR,
  VARSAYILAN_LOGOLAR,
  VARSAYILAN_PROJELER,
  VARSAYILAN_SSS,
  type MusteriLogosu,
  type Proje,
  type SiteAyarlari,
  type Sss,
} from "./site-varsayilan";

/* Sitenin panelden düzenlenen içeriklerini sunucu tarafında okur.
   Tablo kurulmamışsa veya okunamazsa kodda kalan varsayılanlara döner. */

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  { auth: { persistSession: false } }
);

async function liste<T>(tablo: string, varsayilan: T[]): Promise<T[]> {
  const { data, error } = await supabase
    .from(tablo)
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) {
    console.error(`${tablo} okunamadı, varsayılan kullanılıyor:`, error.message);
    return varsayilan;
  }
  return (data ?? []) as T[];
}

export const getProjeler = () => liste<Proje>("projects", VARSAYILAN_PROJELER);
export const getLogolar = () => liste<MusteriLogosu>("client_logos", VARSAYILAN_LOGOLAR);
export const getSss = () => liste<Sss>("faqs", VARSAYILAN_SSS);

export async function getAyarlar(): Promise<SiteAyarlari> {
  const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
  if (error || !data) return VARSAYILAN_AYARLAR;
  const ayar = { ...VARSAYILAN_AYARLAR };
  for (const k of Object.keys(ayar) as (keyof SiteAyarlari)[]) {
    if (typeof data[k] === "string") ayar[k] = data[k];
  }
  return ayar;
}

/* Panelden kaydedilmiş metin varsa onu, yoksa koddaki varsayılanı döner */
export async function getHizmetMetni(slug: string): Promise<HizmetMetni> {
  const varsayilan = HIZMET_METINLERI[slug];
  const { data, error } = await supabase.from("service_pages").select("content").eq("slug", slug).maybeSingle();
  if (error || !data?.content) return varsayilan;
  return { ...varsayilan, ...(data.content as Partial<HizmetMetni>), slug, name: varsayilan.name };
}
