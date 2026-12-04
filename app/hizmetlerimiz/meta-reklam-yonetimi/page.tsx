import type { Metadata } from "next";
import HizmetSayfasi from "@/components/hizmet-sayfasi/hizmet-sayfasi";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Meta Reklam Yönetimi",
  description:
    "Instagram ve Facebook reklamları: hedef kitle analizi, kampanya kurulumu, kreatif hazırlığı, bütçe optimizasyonu ve raporlama.",
  alternates: {
    canonical: "/hizmetlerimiz/meta-reklam-yonetimi",
  },
};

export default function Page() {
  return <HizmetSayfasi slug="meta-reklam-yonetimi" />;
}
