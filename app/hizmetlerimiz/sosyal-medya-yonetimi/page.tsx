import type { Metadata } from "next";
import HizmetSayfasi from "@/components/hizmet-sayfasi/hizmet-sayfasi";
import { SOSYAL } from "@/components/hizmet-sayfasi/veriler";

export const metadata: Metadata = {
  title: "Sosyal Medya Yönetimi",
  description:
    "Instagram ve Facebook için aylık içerik planı, gönderi ve hikâye tasarımları, Reels, yayın ve aylık raporlama.",
  alternates: {
    canonical: "/hizmetlerimiz/sosyal-medya-yonetimi",
  },
};

export default function Page() {
  return <HizmetSayfasi data={SOSYAL} />;
}
