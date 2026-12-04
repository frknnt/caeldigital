import type { Metadata } from "next";
import HizmetSayfasi from "@/components/hizmet-sayfasi/hizmet-sayfasi";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Grafik Tasarım",
  description:
    "Logo ve kurumsal kimlik tasarımı, renk ve yazı sistemi, kırtasiye, sosyal medya şablonları ve reklam görselleri.",
  alternates: {
    canonical: "/hizmetlerimiz/grafik-tasarim",
  },
};

export default function Page() {
  return <HizmetSayfasi slug="grafik-tasarim" />;
}
