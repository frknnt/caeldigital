/* Blog yazılarının kapağı: her yazı için başlık ve kategoriden otomatik üretilir,
   böylece tüm blog aynı düzende görünür. Admin panelinden yüklenen görseller
   veritabanında saklanmaya devam eder ama sitede kullanılmaz. */
export function kapakAdresi(post: { slug: string }, bicim: "kart" | "paylasim" = "kart") {
  return `/blog-kapak/${encodeURIComponent(post.slug)}${bicim === "paylasim" ? "?b=paylasim" : ""}`;
}
