import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { kapakAdresi } from "@/lib/blog-kapak";
import {
  ChevronRight,
  ArrowRight,
  Clock3,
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

type Soru = { soru: string; cevap: string[] };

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

/* Yazı metnini bloklara ayırır. Admin panelinden gelen metinlerde ara başlıklar
   çoğu zaman işaretsiz, tek başına duran kısa satırlardır; bunlar başlık sayılır.
   "Sık Sorulan Sorular" başlığından sonrası metinden ayrılıp soru-cevap olarak döner. */
const normalize = (s: string) =>
  s.toLocaleLowerCase("tr-TR").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

const baslikMi = (line: string) =>
  line.length <= 90 && !/[.,;:!…]$/.test(line) && !line.startsWith("- ");

function parseContent(content: string, title: string) {
  const blocks: ContentBlock[] = [];
  const sorular: Soru[] = [];
  let paragraph: string[] = [];
  let listItems: string[] = [];
  let sssBolumu = false;

  const metneEkle = (text: string) => {
    if (sssBolumu && sorular.length) sorular[sorular.length - 1].cevap.push(text);
    else if (!sssBolumu) blocks.push({ type: "p", text });
  };

  const flushParagraph = () => {
    if (paragraph.length) {
      metneEkle(paragraph.join(" ").trim());
      paragraph = [];
    }
  };

  const flushList = () => {
    if (listItems.length) {
      if (sssBolumu) listItems.forEach((item) => metneEkle(item));
      else blocks.push({ type: "ul", items: listItems });
      listItems = [];
    }
  };

  const lines = content.split("\n").map((l) => l.trim());

  lines.forEach((line, i) => {
    if (!line) {
      flushParagraph();
      flushList();
      return;
    }

    // Metnin başında tekrar eden yazı başlığı atlanır
    if (!blocks.length && !paragraph.length && normalize(line) === normalize(title)) return;

    const isaretli = line.match(/^(#{2,3})\s+(.*)$/);
    const sade = isaretli ? isaretli[2].trim() : line;

    if (/^sık sorulan sorular$/i.test(normalize(sade))) {
      flushParagraph();
      flushList();
      sssBolumu = true;
      return;
    }

    if (sssBolumu && /^\d+[.)]\s+/.test(sade) && sade.endsWith("?")) {
      flushParagraph();
      flushList();
      sorular.push({ soru: sade.replace(/^\d+[.)]\s+/, ""), cevap: [] });
      return;
    }

    if (line.startsWith("- ")) {
      flushParagraph();
      listItems.push(line.slice(2).trim());
      return;
    }

    // Tek başına duran (öncesi ve sonrası boş satır ya da paragraf başı) kısa satır başlıktır
    const tekBasina = !paragraph.length && !sssBolumu;
    if (isaretli || (tekBasina && baslikMi(line) && lines[i + 1] !== undefined)) {
      flushList();
      blocks.push({ type: isaretli?.[1] === "###" ? "h3" : "h2", text: sade });
      return;
    }

    paragraph.push(line);
  });

  flushParagraph();
  flushList();

  return { blocks, sorular: sorular.filter((s) => s.cevap.length) };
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
  const { blocks } = parseContent(currentBlog.content, currentBlog.title);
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

      <main>
        {/* Yazı başı: ortalanmış yol, kategori, başlık ve özet */}
        <header className="px-5 pt-28 text-center md:px-10 md:pt-32">
          <nav aria-label="Sayfa yolu" className="text-[13px] text-[#6b6b6b]">
            <ol className="flex flex-wrap items-center justify-center gap-1">
              <li className="inline-flex items-center gap-1">
                <Link href="/" className="transition-colors hover:text-[#1a1a1a]">
                  Ana sayfa
                </Link>
                <ChevronRight size={13} strokeWidth={1.75} aria-hidden />
              </li>
              <li className="inline-flex items-center gap-1">
                <Link href="/blog" className="transition-colors hover:text-[#1a1a1a]">
                  Blog
                </Link>
                <ChevronRight size={13} strokeWidth={1.75} aria-hidden />
              </li>
              <li aria-current="page" className="line-clamp-1 max-w-[260px] text-left sm:max-w-[420px]">
                {currentBlog.title}
              </li>
            </ol>
          </nav>

          <p className="mt-10 text-[15px] text-[#6b6b6b]">
            {currentBlog.category} ·{" "}
            {formatDate(currentBlog.published_at || currentBlog.created_at)}
          </p>

          <h1 className="mx-auto mt-3 max-w-[900px] text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] md:text-[40px]">
            {currentBlog.title}
          </h1>

          {currentBlog.meta_description && (
            <p className="mx-auto mt-5 max-w-[672px] text-[17px] leading-relaxed text-[#1a1a1a]/75 lg:text-[18px]">
              {currentBlog.meta_description}
            </p>
          )}

          <p className="mt-7 inline-flex items-center gap-1.5 text-[14px] text-[#6b6b6b]">
            <Clock3 size={15} strokeWidth={1.75} aria-hidden />
            {readingTime} dk okuma
          </p>
        </header>

        {/* Kapak */}
        <div className="mx-auto mt-12 max-w-[1200px] px-3 md:mt-14 md:px-4">
          <div className="relative aspect-[1200/630] overflow-hidden rounded-[20px] bg-[#f2f4f7] md:rounded-[28px]">
            <img
              src={kapakAdresi(currentBlog, "paylasim")}
              alt={currentBlog.title}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>

        {/* İçerik */}
        <article className="mx-auto max-w-[680px] px-5 pt-16 md:pt-20">
          <div className="text-[17px] leading-[1.75] text-[#1a1a1a] [&>*+*]:mt-5">
            {blocks.map((block, index) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={index}
                    className="!mt-14 text-[24px] font-medium leading-[1.3] tracking-[-0.025em] md:text-[28px]"
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "h3") {
                return (
                  <h3
                    key={index}
                    className="!mt-9 text-[20px] font-medium leading-[1.35] tracking-[-0.02em]"
                  >
                    {block.text}
                  </h3>
                );
              }

              if (block.type === "ul") {
                return (
                  <ul key={index} className="list-disc space-y-2 pl-5 marker:text-[#1a1a1a]/40">
                    {block.items.map((item) => (
                      <li key={item} className="pl-1">
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }

              return <p key={index}>{block.text}</p>;
            })}
          </div>
        </article>

        {/* İletişim çağrısı: hizmet sayfalarındaki maviden koyu laciverte geçişli kapanış kutusu */}
        <aside className="mt-20 px-5 md:mt-28 md:px-10">
          <div
            className="mx-auto flex max-w-[1100px] flex-col gap-8 overflow-hidden rounded-[28px] px-7 py-10 text-white md:flex-row md:items-end md:justify-between md:px-14 md:py-16"
            style={{ background: "radial-gradient(120% 140% at 10% 0%, #3d63ff 0%, #1638c9 22%, #0b1f73 48%, #060c2a 78%, #05070f 100%)" }}
          >
            <div>
              <p className="text-[14px] text-white/65">Projenizi konuşalım</p>
              <h2 className="mt-3 max-w-[560px] text-[30px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[42px]">
                Web siteniz, reklamlarınız veya sosyal medyanız için net bir yol haritası çıkaralım.
              </h2>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <Link href="/#tanisma" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[15px] text-[#0c0c0d] transition-colors hover:bg-white/85">
                Görüşme planlayın
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
              </Link>
            </div>
          </div>
        </aside>

        {/* Diğer yazılar */}
        <section className="mx-auto max-w-[1100px] px-5 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
          <div className="flex items-end justify-between gap-5">
            <div>
              <p className="text-[15px] text-[#6b6b6b]">Blog</p>
              <h2 className="mt-3 text-[28px] font-semibold tracking-[-0.03em] md:text-[30px]">
                Diğer yazılar
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-[15px] underline decoration-1 underline-offset-4 hover:text-[#1a1a1a]/70"
            >
              Tümünü görün
            </Link>
          </div>

          {relatedBlogs.length > 0 ? (
            <ul className="mt-10 grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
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
                    <h3 className="mt-4 text-[17px] font-medium leading-6 tracking-[-0.02em] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-[14px] text-[#6b6b6b]">
                      {post.category} ·{" "}
                      {formatDate(post.published_at || post.created_at)}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-10 rounded-[20px] bg-[#f2f4f7] px-6 py-12 text-center text-[16px] text-[#1a1a1a]/60">
              Şimdilik başka blog yazısı yok.
            </p>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
