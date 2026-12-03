import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createClient } from "@supabase/supabase-js";
import { kapakAdresi } from "@/lib/blog-kapak";

/* Blog listesi: sayfa başı, kategori filtresi, öne çıkan son yazı ve diğer yazıların ızgarası.
   Site genelindeki beyaz, sade düzenle aynı ölçüleri kullanır. */

type BlogPost = {
  id: string;
  category: string;
  title: string;
  slug: string;
  cover_image_url: string | null;
  image_alt: string | null;
  meta_description: string | null;
  published_at: string | null;
  created_at: string;
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

const tarih = (p: BlogPost) => {
  const d = p.published_at || p.created_at;
  return d
    ? new Date(d).toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";
};

function Kapak({
  post,
  className = "",
  oncelikli = false,
}: {
  post: BlogPost;
  className?: string;
  oncelikli?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[20px] bg-[#f2f4f7] ${className}`}
    >
      <img
        src={kapakAdresi(post)}
        alt={post.title}
        loading={oncelikli ? "eager" : "lazy"}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
      />
    </div>
  );
}

export default async function BlogBlogs({ kategori }: { kategori?: string }) {
  const { data, error } = await supabase
    .from("blogs")
    .select(
      "id, category, title, slug, cover_image_url, image_alt, meta_description, published_at, created_at",
    )
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });

  if (error) console.error("Blog fetch error:", error.message);

  const tumu = (data || []) as BlogPost[];
  const kategoriler = [...new Set(tumu.map((p) => p.category).filter(Boolean))];
  const secili =
    kategori && kategoriler.includes(kategori) ? kategori : undefined;
  const yazilar = secili ? tumu.filter((p) => p.category === secili) : tumu;
  const [one, ...digerleri] = yazilar;

  return (
    <section className="px-5 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
      <div className="mx-auto max-w-[1100px] text-[#1a1a1a]">
        {/* Sayfa başı */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[620px]">
            <p className="text-[14px] text-[#6b6b6b]">Blog</p>
            <h1 className="mt-3 text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[52px]">
              Dijital pazarlama rehberleri
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-[#1a1a1a]/70 md:text-[17px]">
              Web tasarım, sosyal medya ve reklam yönetimi üzerine işletmenize
              yol gösterecek yazılar.
            </p>
          </div>

          {kategoriler.length > 1 && (
            <nav aria-label="Kategoriler" className="flex flex-wrap gap-2">
              {[undefined, ...kategoriler].map((k) => {
                const aktif = k === secili;
                return (
                  <Link
                    key={k ?? "tumu"}
                    href={
                      k ? `/blog?kategori=${encodeURIComponent(k)}` : "/blog"
                    }
                    scroll={false}
                    aria-current={aktif ? "page" : undefined}
                    className={`inline-flex h-9 items-center rounded-full px-4 text-[14px] transition-colors ${
                      aktif
                        ? "bg-[#1a1a1a] text-white"
                        : "bg-[#f2f4f7] text-[#1a1a1a] hover:bg-[#e6e9ee]"
                    }`}
                  >
                    {k ?? "Tümü"}
                  </Link>
                );
              })}
            </nav>
          )}
        </div>

        {!one ? (
          <p className="mt-16 rounded-[20px] bg-[#f2f4f7] px-6 py-16 text-center text-[16px] text-[#1a1a1a]/60">
            Henüz yayınlanmış blog yazısı bulunmuyor.
          </p>
        ) : (
          <>
            {/* Öne çıkan: en son yazı */}
            <article className="mt-12 md:mt-16">
              <Link
                href={`/blog/${one.slug}`}
                className="group grid gap-6 rounded-[28px] bg-[#f2f4f7] p-3 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 md:p-4"
              >
                <Kapak
                  post={one}
                  oncelikli
                  className="aspect-[4/3] md:aspect-auto md:min-h-[380px]"
                />
                <div className="flex flex-col justify-between gap-8 px-3 pb-4 md:py-6 md:pl-0 md:pr-8">
                  <div>
                    <p className="text-[14px] text-[#6b6b6b]">
                      {one.category} · {tarih(one)}
                    </p>
                    <h2 className="mt-3 text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] md:text-[34px]">
                      {one.title}
                    </h2>
                    {one.meta_description && (
                      <p className="mt-4 line-clamp-3 text-[16px] leading-[1.6] text-[#1a1a1a]/70">
                        {one.meta_description}
                      </p>
                    )}
                  </div>
                  <span className="inline-flex h-11 w-max items-center gap-2 rounded-full bg-[#1a1a1a] px-5 text-[15px] text-white transition-colors group-hover:bg-[#1a1a1a]/85">
                    Yazıyı okuyun
                    <ArrowRight
                      size={16}
                      strokeWidth={1.75}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            </article>

            {/* Diğer yazılar */}
            {digerleri.length > 0 && (
              <ul className="mt-12 grid gap-x-5 gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
                {digerleri.map((post) => (
                  <li key={post.id}>
                    <Link href={`/blog/${post.slug}`} className="group block">
                      <Kapak post={post} className="aspect-[4/3]" />
                      <p className="mt-5 text-[14px] text-[#6b6b6b]">
                        {post.category} · {tarih(post)}
                      </p>
                      <h2 className="mt-2 text-[19px] font-medium leading-[1.35] tracking-[-0.03em] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                        {post.title}
                      </h2>
                      {post.meta_description && (
                        <p className="mt-2 line-clamp-2 text-[15px] leading-[1.55] text-[#6b6b6b]">
                          {post.meta_description}
                        </p>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </section>
  );
}
