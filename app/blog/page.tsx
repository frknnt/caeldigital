import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import BlogBlogs from "@/components/blog/blog-blogs";
import type { Metadata } from "next";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Web tasarım, sosyal medya yönetimi ve dijital reklamcılık üzerine Cael Digital blog yazıları.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string | string[] }>;
}) {
  const { kategori } = await searchParams;

  return (
    <div className="min-h-screen bg-white font-sans text-[#1a1a1a] selection:bg-[#093efe] selection:text-white">
      <Header />

      <main>
        <BlogBlogs kategori={typeof kategori === "string" ? kategori : undefined} />
      </main>

      <Footer />
    </div>
  );
}
