import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import WorksDetails from "@/components/portfolyo/works-details";
import { Metadata } from "next";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Portfolyo",
  description:
    "Cael Digital tarafından hazırlanan web tasarım, katalog ve dijital marka projelerini inceleyin.",
  alternates: {
    canonical: "/portfolyo",
  },
};

export default function WorksPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1a1a1a] selection:bg-[#093efe] selection:text-white">
      <Header />
      <main>
        <WorksDetails />
      </main>
      <Footer />
    </div>
  );
}
