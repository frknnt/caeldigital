import {
  BarChart3,
  CalendarDays,
  Clapperboard,
  LayoutGrid,
  PenLine,
  Search,
  Send,
  UserRound,
  type LucideIcon,
} from "lucide-react";

/* Sosyal medya: aylık hesap yönetiminde yapılan işleri sıralayan beyaz bölüm */

type Is = { i: LucideIcon; t: string; d: string };

const ISLER: Is[] = [
  { i: Search, t: "Hesap ve rakip analizi", d: "Mevcut paylaşımlar, takipçi kitlesi ve sektördeki rakip hesaplar incelenerek hedefler belirlenir." },
  { i: CalendarDays, t: "Aylık içerik planı", d: "Ayın paylaşım konuları, formatları ve yayın tarihleri bir takvimde toplanır ve onayınıza sunulur." },
  { i: LayoutGrid, t: "Gönderi ve hikâye tasarımı", d: "Tüm görseller kurumsal kimliğinize uygun şablonlarla, profilde bütünlüklü duracak şekilde hazırlanır." },
  { i: Clapperboard, t: "Reels ve kısa video kurgusu", d: "Çekimleriniz kurgulanır; müzik, yazı ve kapak görseliyle yayına hazır hâle getirilir." },
  { i: PenLine, t: "Metin ve hashtag yazımı", d: "Her paylaşım için markanızın diline uygun açıklama metni ve hashtag seti yazılır." },
  { i: Send, t: "Planlama ve yayın", d: "Onaylanan içerikler belirlenen gün ve saatte Instagram ve Facebook'ta yayınlanır." },
  { i: UserRound, t: "Profil ve öne çıkanlar", d: "Profil açıklaması, bağlantılar ve öne çıkan hikâye kapakları düzenlenir." },
  { i: BarChart3, t: "Aylık rapor", d: "Erişim, etkileşim ve takipçi değişimi raporlanır; bir sonraki ayın planı bu verilere göre güncellenir." },
];

export default function SosyalKapsam() {
  return (
    <section aria-labelledby="sosyal-kapsam" className="px-5 pb-20 md:px-10 md:pb-28">
      <div className="mx-auto grid max-w-[1100px] gap-10 text-[#1a1a1a] lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-16">
        {/* Sol: başlık, kaydırırken sabit kalır */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[14px] text-[#1a1a1a]/55">Hizmet kapsamı</p>
          <h2 id="sosyal-kapsam" className="mt-3 text-[30px] font-medium leading-[1.1] tracking-[-0.03em] md:text-[40px]">
            Sosyal medya yönetiminde neler yapılır?
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[#1a1a1a]/70">
            Hesabınızın planlamasından yayınına ve raporlamasına kadar tüm süreç ekibimiz tarafından yürütülür. Siz yalnızca taslakları onaylarsınız.
          </p>
        </div>

        {/* Sağ: yapılan işler listesi */}
        <ol className="grid gap-3 sm:grid-cols-2">
          {ISLER.map(({ i: Icon, t, d }, n) => (
            <li key={t} className="flex flex-col rounded-[20px] bg-[#f2f4f7] p-5">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
                  <Icon size={18} strokeWidth={1.75} aria-hidden />
                </span>
                <span className="text-[12px] font-medium text-[#1a1a1a]/40">{String(n + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-6 text-[18px] font-medium tracking-[-0.02em]">{t}</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#1a1a1a]/65">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
