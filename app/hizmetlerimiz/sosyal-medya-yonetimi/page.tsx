import type { Metadata } from "next";
import HizmetSayfasi from "@/components/hizmet-sayfasi/hizmet-sayfasi";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Sosyal Medya Yönetimi",
  description:
    "Instagram ve Facebook için aylık içerik planı, gönderi ve hikâye tasarımları, Reels, yayın ve aylık raporlama.",
  alternates: {
    canonical: "/hizmetlerimiz/sosyal-medya-yonetimi",
  },
};

export default function Page() {
  return <HizmetSayfasi slug="sosyal-medya-yonetimi" />;
}
