import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { kapakAdresi } from "@/lib/blog-kapak";
import {
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

type BlogPost = {
  id: string;
  title: string;
  slug: string;
  cover_image_url: string | null;
  category: string;
  content: string;
  author: string;
  status: "draft" | "published";
  published_at: string | null;
  created_at: string;
  meta_title: string | null;
  meta_description: string | null;
  seo_keywords: string | null;
  focus_keyword: string | null;
  image_alt: string | null;
};

type ContentBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export const revalidate = 300;

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const { data: blog } = await supabase
    .from("blogs")
    .select(
      "title, slug, cover_image_url, meta_title, meta_description, seo_keywords, image_alt"
    )
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!blog) {
    return {
      title: { absolute: "Blog Yazısı Bulunamadı | Cael Digital" },
      description: "Aradığınız blog yazısı bulunamadı.",
    };
  }

  const title = blog.meta_title || `${blog.title} | Cael Digital`;
  const description =
    blog.meta_description ||
    "Cael Digital blogunda web tasarım, sosyal medya yönetimi ve reklam yönetimi hakkında içerikler.";

  return {
    // "absolute": layout'taki "%s | Cael Digital" şablonunun ikinci kez eklenmesini engeller
    title: { absolute: title },
    description,
    keywords: blog.seo_keywords
      ? blog.seo_keywords.split(",").map((keyword: string) => keyword.trim())
      : undefined,
    alternates: {
      canonical: `/blog/${blog.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: `https://caeldigital.com/blog/${blog.slug}`,
      siteName: "Cael Digital",
      locale: "tr_TR",
      images: [
        {
          url: kapakAdresi(blog, "paylasim"),
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [kapakAdresi(blog, "paylasim")],
    },
  };
}

function formatDate(date: string | null) {
  if (!date) return "-";

  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

function getReadingTime(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

function parseContent(content: string): ContentBlock[] {
  const lines = content.split("\n");
  const blocks: ContentBlock[] = [];
  let paragraph: string[] = [];
  let listItems: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ type: "p", text: paragraph.join(" ").trim() });
      paragraph = [];
    }
  };

  const flushList = () => {
    if (listItems.length) {
      blocks.push({ type: "ul", items: listItems });
      listItems = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "h2", text: line.replace("## ", "").trim() });
      continue;
    }

    if (line.startsWith("### ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "h3", text: line.replace("### ", "").trim() });
      continue;
    }

    if (line.startsWith("- ")) {
      flushParagraph();
      listItems.push(line.replace("- ", "").trim());
      continue;
    }

    paragraph.push(line);
  }

  flushParagraph();
  flushList();

  return blocks;
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: blog, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error || !blog) {
    notFound();
  }

  const currentBlog = blog as BlogPost;
  const blocks = parseContent(currentBlog.content);
  const readingTime = getReadingTime(currentBlog.content);

  const { data: relatedData } = await supabase
    .from("blogs")
    .select(
      "id, title, slug, cover_image_url, category, content, author, status, published_at, created_at, meta_title, meta_description, seo_keywords, focus_keyword, image_alt"
    )
    .eq("status", "published")
    .neq("id", currentBlog.id)
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(3);

  const relatedBlogs = (relatedData || []) as BlogPost[];

  return (
    <div className="min-h-screen bg-white font-sans text-[#1a1a1a] selection:bg-[#093efe] selection:text-white">
      <Header />

      <main className="px-5 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
        {/* Yazı başı */}
        <header className="mx-auto max-w-[760px]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[14px] text-[#6b6b6b] transition-colors hover:text-[#1a1a1a]"
          >
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden />
            Bloga dön
          </Link>

          <p className="mt-8 text-[14px] text-[#6b6b6b]">
            {currentBlog.category} ·{" "}
            {formatDate(currentBlog.published_at || currentBlog.created_at)} ·{" "}
            {readingTime} dk okuma
          </p>

          <h1 className="mt-3 text-[34px] font-semibold leading-[1.08] tracking-[-0.04em] md:text-[48px]">
            {currentBlog.title}
          </h1>

          {currentBlog.meta_description && (
            <p className="mt-5 text-[17px] leading-[1.6] text-[#1a1a1a]/70 md:text-[18px]">
              {currentBlog.meta_description}
            </p>
          )}
        </header>

        {/* Kapak */}
        <div className="mx-auto mt-10 max-w-[1100px] md:mt-14">
          <div className="relative aspect-[1200/630] overflow-hidden rounded-[24px] bg-[#f2f4f7]">
            <img
              src={kapakAdresi(currentBlog, "paylasim")}
              alt={currentBlog.title}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>

        {/* İçerik */}
        <article className="mx-auto mt-12 max-w-[680px] md:mt-16">
          <div className="space-y-6 text-[17px] leading-[1.75] text-[#1a1a1a]/80">
            {blocks.map((block, index) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={index}
                    className="pt-6 text-[26px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#1a1a1a] md:text-[30px]"
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "h3") {
                return (
                  <h3
                    key={index}
                    className="pt-3 text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1a1a1a]"
                  >
                    {block.text}
                  </h3>
                );
              }

              if (block.type === "ul") {
                return (
                  <ul key={index} className="space-y-3">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#1a1a1a]/40" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }

              return <p key={index}>{block.text}</p>;
            })}
          </div>
        </article>

        {/* İletişim çağrısı */}
        <aside className="mx-auto mt-20 max-w-[1100px] rounded-[28px] bg-[#f2f4f7] px-6 py-10 md:mt-24 md:px-12 md:py-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-[560px]">
              <p className="text-[14px] text-[#6b6b6b]">Projenizi konuşalım</p>
              <h2 className="mt-2 text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] md:text-[32px]">
                Web siteniz, reklamlarınız veya sosyal medyanız için net bir yol
                haritası çıkaralım.
              </h2>
            </div>
            <Link
              href="/iletisim"
              className="group inline-flex h-11 w-max shrink-0 items-center gap-2 rounded-full bg-[#1a1a1a] px-5 text-[15px] text-white transition-colors hover:bg-[#1a1a1a]/85"
            >
              Teklif alın
              <ArrowUpRight
                size={16}
                strokeWidth={1.75}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </div>
        </aside>

        {/* Diğer yazılar */}
        <section className="mx-auto mt-20 max-w-[1100px] md:mt-24">
          <div className="flex items-end justify-between gap-5">
            <h2 className="text-[28px] font-semibold tracking-[-0.03em] md:text-[34px]">
              Diğer yazılar
            </h2>
            <Link
              href="/blog"
              className="text-[15px] text-[#1a1a1a] underline decoration-1 underline-offset-4 hover:text-[#1a1a1a]/70"
            >
              Tümünü görün
            </Link>
          </div>

          {relatedBlogs.length > 0 ? (
            <ul className="mt-8 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {relatedBlogs.map((post) => (
                <li key={post.id}>
                  <Link href={`/blog/${post.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#f2f4f7]">
                      <img
                        src={kapakAdresi(post)}
                        alt={post.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-5 text-[14px] text-[#6b6b6b]">
                      {post.category} ·{" "}
                      {formatDate(post.published_at || post.created_at)}
                    </p>
                    <h3 className="mt-2 text-[19px] font-medium leading-[1.35] tracking-[-0.03em] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                      {post.title}
                    </h3>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 rounded-[20px] bg-[#f2f4f7] px-6 py-12 text-center text-[16px] text-[#1a1a1a]/60">
              Şimdilik başka blog yazısı yok.
            </p>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
