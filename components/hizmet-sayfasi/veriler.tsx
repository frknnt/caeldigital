import type { ReactNode } from "react";
import type { ServiceData } from "./sablon";
import { PhotoVisual } from "./sablon";
import SiteVitrini from "./site-vitrini";
import KimlikSureci from "./kimlik-sureci";
import AsdemPanosu from "./asdem-panosu";
import SosyalKapsam from "./sosyal-kapsam";
import MetaRapor from "./meta-rapor";
import {
  BrandApplications,
  ContentCalendar,
  HarmonyLaptop,
  AkdoganBrowser,
  TargetingCard,
} from "./mockups";
import type { HizmetMetni } from "@/lib/hizmet-metinleri";

/* Hizmet sayfalarının kodda kalan görselleri. Metinler lib/hizmet-metinleri.ts (varsayılan)
   veya admin panelinden (Supabase service_pages) gelir; özellik görselleri sıraya göre eşleşir. */
type Gorseller = { features: { visual: ReactNode; fill?: boolean }[]; showcase: ReactNode };

const GORSELLER: Record<string, Gorseller> = {
  "web-sitesi-tasarimi": {
    features: [{ visual: <HarmonyLaptop />, fill: true }, { visual: <AkdoganBrowser /> }],
    showcase: <SiteVitrini />,
  },
  "sosyal-medya-yonetimi": {
    features: [
      {
        visual: <PhotoVisual fill src="/sosyal-laptop-acik.webp" alt="Dizüstü bilgisayar ekranında Cael Digital Instagram profili ve paylaşım tasarımları" />,
        fill: true,
      },
      { visual: <ContentCalendar /> },
    ],
    showcase: <SosyalKapsam />,
  },
  "meta-reklam-yonetimi": {
    features: [
      {
        visual: <PhotoVisual fill src="/meta-laptop.webp" alt="Dizüstü bilgisayar ekranında örnek bir reklam kampanyası paneli" note="Görseldeki veriler örnek amaçlıdır" />,
        fill: true,
      },
      { visual: <TargetingCard /> },
    ],
    showcase: <MetaRapor />,
  },
  "grafik-tasarim": {
    features: [{ visual: <AsdemPanosu />, fill: true }, { visual: <BrandApplications /> }],
    showcase: <KimlikSureci />,
  },
};

/* Metni görsellerle birleştirir. Özellik sayısı görsel sayısıyla sınırlıdır. */
export function hizmetVerisi(metin: HizmetMetni): ServiceData {
  const g = GORSELLER[metin.slug];
  const features = g.features.map((v, i) => ({ ...metin.features[i], ...v }));
  return {
    ...metin,
    features: features as ServiceData["features"],
    showcase: g.showcase,
  };
}
