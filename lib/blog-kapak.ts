/* Blog yazılarının kapağı: her yazı için başlık ve kategoriden otomatik üretilir,
   böylece tüm blog aynı düzende görünür. Admin panelinden yüklenen görseller
   veritabanında saklanmaya devam eder ama sitede kullanılmaz.
   Kapak tasarımı değişince SURUM artırılır; böylece tarayıcı ve CDN önbelleğindeki
   eski kapaklar yerine yenisi yüklenir. */
const SURUM = "5";

export function kapakAdresi(post: { slug: string }, bicim: "kart" | "paylasim" = "kart") {
  const b = bicim === "paylasim" ? "b=paylasim&" : "";
  return `/blog-kapak/${encodeURIComponent(post.slug)}?${b}v=${SURUM}`;
}
