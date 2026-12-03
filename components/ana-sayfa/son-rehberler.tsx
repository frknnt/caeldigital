import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createClient } from "@supabase/supabase-js";

type Post = {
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
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

/* Kapak görseli olmayan yazılar için yedek zeminler */
const FALLBACKS = [
  "radial-gradient(60% 55% at 30% 25%,#6f9e8f 0%,transparent 70%),radial-gradient(55% 50% at 55% 75%,#22566a 0%,transparent 70%),#0e2f2b",
  "radial-gradient(55% 55% at 40% 30%,#a3b68a 0%,transparent 70%),radial-gradient(50% 45% at 55% 80%,#4f7d45 0%,transparent 70%),#22361f",
  "radial-gradient(55% 50% at 30% 20%,#c98a52 0%,transparent 70%),radial-gradient(50% 45% at 55% 75%,#b0606a 0%,transparent 70%),#4a2420",
];

const formatDate = (d: string | null) =>
  d ? new Date(d).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) : "";

export default async function SonRehberler() {
  const { data, error } = await supabase
    .from("blogs")
    .select("id, category, title, slug, cover_image_url, image_alt, meta_description, published_at, created_at")
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(3);

  if (error) console.error("Son rehberler fetch error:", error.message);
  const posts = (data || []) as Post[];
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="rehber-baslik" className="bg-white px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="rehber-baslik"
            className="text-[30px] font-semibold leading-[1.1] tracking-[-0.04em] text-[#111] md:text-[36px]"
          >
            Son rehberler
          </h2>
          <Link
            href="/blog"
            className="group inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-[#e5e7eb] bg-white px-4 text-[15px] text-[#111] transition-colors hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white"
          >
            Tüm yazılar
            <ArrowRight size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-x-5 gap-y-12 md:mt-14 md:grid-cols-3">
          {posts.map((post, i) => (
            <li key={post.id}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <div
                  className="relative aspect-[4/3] overflow-hidden rounded-[24px]"
                  style={post.cover_image_url ? undefined : { background: FALLBACKS[i % FALLBACKS.length] }}
                >
                  {post.cover_image_url && (
                    <img
                      src={post.cover_image_url}
                      alt={post.image_alt || post.title}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <h3 className="mt-5 text-[18px] font-medium leading-[1.35] tracking-[-0.03em] text-[#111] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                  {post.title}
                </h3>
                {post.meta_description && (
                  <p className="mt-2 line-clamp-2 text-[15px] leading-[1.55] tracking-[-0.01em] text-[#6b6b6b]">
                    {post.meta_description}
                  </p>
                )}
                <p className="mt-2 text-[14px] text-[#6b6b6b]">
                  {post.category} · {formatDate(post.published_at || post.created_at)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
