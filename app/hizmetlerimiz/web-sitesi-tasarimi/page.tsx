import type { Metadata } from "next";
import HizmetSayfasi from "@/components/hizmet-sayfasi/hizmet-sayfasi";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Web Sitesi Tasarımı",
  description:
    "Kurumsal web sitesi tasarımı: tasarım, metin, kurulum ve yayın tek ekipten. Mobil uyumlu, çok dilli ve SEO altyapısı hazır siteler.",
  alternates: {
    canonical: "/hizmetlerimiz/web-sitesi-tasarimi",
  },
};

export default function Page() {
  return <HizmetSayfasi slug="web-sitesi-tasarimi" />;
}
