import { ArrowUpRight, Award, Bookmark, Clapperboard, Heart, Info, MapPin, Megaphone, MessageCircle, Play, Send, Target, Users } from "lucide-react";

/* Hizmet sayfalarındaki örnek arayüzler. Hesaplar ve rakamlar örnek amaçlıdır. */

const card = "rounded-[16px] bg-white shadow-[0_24px_50px_-28px_rgba(0,0,0,0.35)]";

/* ---------- Web sitesi ---------- */

export { default as HarmonyLaptop } from "./harmony-laptop";

export function AkdoganBrowser() {
  return (
    <div className="overflow-hidden rounded-[24px] bg-[#f4f4f5] p-5 md:p-7">
      <div className={`${card} overflow-hidden !rounded-[12px]`}>
        <div className="flex items-center gap-1.5 border-b border-[#ececec] px-3 py-2" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        </div>
        <img src="/web-tasarim/ascw-masaustu.webp" alt="Akdoğan Sürücü Kursu web sitesinin ana sayfası" className="aspect-[2/1] w-full object-cover object-top" />
      </div>
    </div>
  );
}

/* ---------- Sosyal medya ---------- */

const PLAN = [
  { d: "Pzt 3", t: "Kaydırmalı", h: "10:00", c: "bg-[#e8edff] text-[#093efe]" },
  { d: "Çar 5", t: "Reels", h: "19:00", c: "bg-[#1a1a1a] text-white" },
  { d: "Per 6", t: "Hikâye", h: "12:30", c: "bg-[#f1f1f2] text-[#1a1a1a]" },
  { d: "Cum 7", t: "Gönderi", h: "18:00", c: "bg-[#f1f1f2] text-[#1a1a1a]" },
  { d: "Pzt 10", t: "Reels", h: "19:00", c: "bg-[#1a1a1a] text-white" },
  { d: "Çar 12", t: "Kampanya", h: "11:00", c: "bg-[#e8edff] text-[#093efe]" },
];

export function ContentCalendar() {
  return (
    <div className="rounded-[24px] bg-[#f4f4f5] p-5 md:p-8">
      <div className={`${card} p-5`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[15px] font-medium text-[#1a1a1a]">İçerik planı</p>
            <p className="text-[12px] text-[#6b6b6b]">Aralık · örnek hesap</p>
          </div>
          <span className="rounded-full bg-[#e9f7ef] px-2.5 py-1 text-[11px] text-[#1e8a4c]">Onaylandı</span>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {PLAN.map((p) => (
            <li key={p.d} className="rounded-xl border border-[#ececec] p-3">
              <p className="text-[11px] text-[#6b6b6b]">{p.d}</p>
              <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[11px] ${p.c}`}>{p.t}</span>
              <p className="mt-2 text-[12px] text-[#5c5c5c]">{p.h}</p>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#fafafa] p-3">
          <span className="h-9 w-9 shrink-0 rounded-lg bg-[linear-gradient(135deg,#093efe,#8ea8ff)]" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] text-[#1a1a1a]">Reels · Yeni sezon tanıtımı</p>
            <div className="mt-1.5 h-1 rounded-full bg-[#ececec]">
              <div className="h-1 w-2/3 rounded-full bg-[#1a1a1a]" />
            </div>
          </div>
          <span className="text-[11px] text-[#6b6b6b]">Kurguda</span>
        </div>
      </div>
    </div>
  );
}

function Phone({ children, className = "", glass = false }: { children: React.ReactNode; className?: string; glass?: boolean }) {
  return (
    <div
      className={`rounded-[36px] ${
        glass
          ? "bg-white/10 p-2 ring-1 ring-white/25 backdrop-blur-[10px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]"
          : "border-[6px] border-[#2a2a2e] bg-black shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]"
      } ${className}`}
    >
      <div className="overflow-hidden rounded-[29px] bg-white text-[#1a1a1a]">{children}</div>
    </div>
  );
}

/* Sosyal medya vitrini: @akdogan.surucukursu hesabının gerçek profil bilgileri ve son paylaşımları */
const IG = {
  handle: "akdogan.surucukursu",
  name: "Akdoğan Sürücü Kursu",
  url: "https://www.instagram.com/akdogan.surucukursu/",
  stats: [
    ["143", "gönderi"],
    ["2.690", "takipçi"],
    ["298", "takip"],
  ],
  /* Hesapta paylaşılan içerik türleri (son gönderilerden) */
  types: [
    { t: "Kampanya ve duyurular", d: "Kayıt dönemleri ve sınav gündemi", i: Megaphone },
    { t: "Öğrenci başarıları", d: "Ehliyetini alan kursiyerler", i: Award },
    { t: "Reels ve kısa videolar", d: "Eğitim alanından görüntüler", i: Clapperboard },
    { t: "Bilgilendirici gönderiler", d: "İletişim ve kayıt bilgileri", i: Info },
  ],
  /* video olan gönderiler */
  videos: [1, 5],
};

export function SocialShowcase() {
  const posts = Array.from({ length: 9 }, (_, i) => i + 1);
  return (
    <div className="grid items-end gap-6 md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] lg:gap-10">
      <Phone glass className="mx-auto w-full max-w-[260px]">
        <div className="px-4 pb-4 pt-5">
          <div className="flex items-center gap-3">
            <span className="h-14 w-14 shrink-0 rounded-full bg-[linear-gradient(135deg,#f9ce34,#ee2a7b,#6228d7)] p-[2px]">
              <img src="/sosyal/akdogan-profil.webp" alt="" className="block h-full w-full rounded-full border-2 border-white object-cover" />
            </span>
            <div className="grid flex-1 grid-cols-3 text-center text-[11px]">
              {IG.stats.map(([n, l]) => (
                <span key={l}>
                  <b className="block text-[13px]">{n}</b>
                  {l}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-3 text-[12px] font-semibold">{IG.name}</p>
          <p className="text-[11px] leading-snug text-[#4a4a4a]">A1-A2-A Motosiklet · B-B Otomatik · C-CE · D</p>
          <p className="text-[11px] text-[#00376b]">akdogansurucukursu.com.tr</p>
          <div className="mt-3 grid grid-cols-2 gap-1.5 text-[11px]">
            <span className="rounded-md bg-[#0095f6] py-1.5 text-center font-medium text-white">Takip et</span>
            <span className="rounded-md bg-[#f1f1f2] py-1.5 text-center">Mesaj</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-0.5">
          {posts.map((n) => (
            <span key={n} className="relative aspect-square overflow-hidden bg-[#eee]">
              <img src={`/sosyal/akdogan-${n}.webp`} alt="" loading="lazy" className="h-full w-full object-cover" />
              {IG.videos.includes(n) && (
                <Play size={11} strokeWidth={2.5} className="absolute right-1 top-1 fill-white text-white drop-shadow" aria-hidden />
              )}
            </span>
          ))}
        </div>
      </Phone>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Son paylaşımlar */}
        <div className="rounded-[20px] bg-white/10 p-5 ring-1 ring-white/25 backdrop-blur-[10px] sm:col-span-2">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[14px] text-white/70">Son paylaşımlar · @{IG.handle}</p>
            <a
              href={IG.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] text-[#0c0c0d] transition-colors hover:bg-white/85"
            >
              Profili görüntüle
              <ArrowUpRight size={13} strokeWidth={2} aria-hidden />
            </a>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[1, 2, 3].map((n) => (
              <img
                key={n}
                src={`/sosyal/akdogan-${n}.webp`}
                alt={`Akdoğan Sürücü Kursu Instagram paylaşımı ${n}`}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-[12px] object-cover"
              />
            ))}
          </div>
        </div>

        {/* Hesapta paylaşılan içerik türleri */}
        {IG.types.map(({ t, d, i: Icon }) => (
          <div key={t} className="flex items-center gap-4 rounded-[20px] bg-white/10 p-5 ring-1 ring-white/25 backdrop-blur-[10px]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
              <Icon size={18} strokeWidth={1.75} aria-hidden />
            </span>
            <div>
              <p className="text-[17px] font-medium tracking-[-0.02em]">{t}</p>
              <p className="text-[13px] text-white/60">{d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Meta reklam ---------- */

export function TargetingCard() {
  return (
    <div className="rounded-[24px] bg-[#f4f4f5] p-5 md:p-8">
      <div className={`${card} p-5`}>
        <div className="flex items-center gap-2">
          <Target size={16} strokeWidth={1.75} className="text-[#093efe]" aria-hidden />
          <p className="text-[15px] font-medium text-[#1a1a1a]">Hedef kitle</p>
          <span className="ml-auto text-[11px] text-[#6b6b6b]">örnek kampanya</span>
        </div>
        <dl className="mt-4 space-y-3 text-[13px]">
          <div className="flex items-center justify-between rounded-xl bg-[#fafafa] px-3 py-2.5">
            <dt className="flex items-center gap-2 text-[#6b6b6b]"><MapPin size={14} aria-hidden /> Konum</dt>
            <dd className="text-[#1a1a1a]">İzmir + 15 km</dd>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-[#fafafa] px-3 py-2.5">
            <dt className="flex items-center gap-2 text-[#6b6b6b]"><Users size={14} aria-hidden /> Yaş</dt>
            <dd className="text-[#1a1a1a]">25 – 44</dd>
          </div>
        </dl>
        <p className="mt-4 text-[12px] text-[#6b6b6b]">İlgi alanları</p>
        <ul className="mt-2 flex flex-wrap gap-1.5 text-[12px]">
          {["Kafe ve restoran", "Ev dekorasyonu", "Yerel işletmeler", "Online alışveriş"].map((t) => (
            <li key={t} className="rounded-full bg-[#e8edff] px-2.5 py-1 text-[#093efe]">{t}</li>
          ))}
        </ul>
        <div className="mt-5 rounded-xl border border-[#ececec] p-3">
          <div className="flex justify-between text-[12px]">
            <span className="text-[#6b6b6b]">Tahmini erişim</span>
            <span className="text-[#1a1a1a]">Dengeli</span>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-[linear-gradient(90deg,#f87171,#facc15,#22c55e)]">
            <span className="relative left-[58%] -top-[3px] block h-3 w-3 rounded-full border-2 border-white bg-[#1a1a1a]" />
          </div>
        </div>
      </div>
    </div>
  );
}

const ROWS = [
  { n: "Yeni sezon · Reels", s: "Aktif", r: "1.284 mesaj", c: "₺4,10" },
  { n: "Yeniden pazarlama", s: "Aktif", r: "312 satın alma", c: "₺18,60" },
  { n: "Bilinirlik · Hikâye", s: "Öğreniyor", r: "96,4 B erişim", c: "₺0,21" },
];

export function MetaShowcase() {
  return (
    <div className="grid items-end gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,240px)] lg:gap-10">
      <div className="overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.06]">
        <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
          {[
            ["Harcanan", "₺24.800"],
            ["Sonuç", "1.692"],
            ["Sonuç başı", "₺14,65"],
            ["ROAS", "4,2x"],
          ].map(([l, v]) => (
            <div key={l} className="bg-[#141416] p-5">
              <p className="text-[12px] text-white/55">{l}</p>
              <p className="mt-1 text-[22px] font-medium tracking-[-0.02em]">{v}</p>
            </div>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[460px] text-left text-[13px]">
            <thead className="text-white/50">
              <tr>
                <th className="px-5 py-3 font-normal">Kampanya</th>
                <th className="px-5 py-3 font-normal">Durum</th>
                <th className="px-5 py-3 font-normal">Sonuç</th>
                <th className="px-5 py-3 font-normal">Sonuç başı</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.n} className="border-t border-white/10">
                  <td className="px-5 py-3.5">{r.n}</td>
                  <td className="px-5 py-3.5">
                    <span className={`rounded-full px-2 py-0.5 text-[11px] ${r.s === "Aktif" ? "bg-[#1e8a4c]/20 text-[#6ee7a4]" : "bg-[#facc15]/15 text-[#fde68a]"}`}>{r.s}</span>
                  </td>
                  <td className="px-5 py-3.5 text-white/80">{r.r}</td>
                  <td className="px-5 py-3.5 text-white/80">{r.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Phone className="mx-auto w-full max-w-[240px]">
        <div className="flex items-center gap-2 px-3 py-2.5">
          <span className="h-7 w-7 rounded-full bg-[linear-gradient(135deg,#093efe,#1a1a1a)]" />
          <div className="leading-tight">
            <p className="text-[11px] font-semibold">ornek.marka</p>
            <p className="text-[10px] text-[#6b6b6b]">Sponsorlu</p>
          </div>
        </div>
        <div className="flex aspect-square flex-col justify-end bg-[linear-gradient(160deg,#e9e4dc,#cfc6b8_55%,#9e927f)] p-4">
          <p className="text-[18px] font-semibold leading-tight tracking-[-0.03em] text-[#1a1a1a]">Yeni sezon<br />İzmir&apos;de.</p>
        </div>
        <div className="flex items-center justify-between bg-[#f6f7f9] px-3 py-2.5">
          <span className="text-[11px] text-[#1a1a1a]">Daha fazla bilgi al</span>
          <span className="rounded-md bg-[#093efe] px-2.5 py-1 text-[10px] text-white">Mesaj gönder</span>
        </div>
        <div className="flex gap-3 px-3 py-2.5 text-[#1a1a1a]" aria-hidden>
          <Heart size={16} /> <MessageCircle size={16} /> <Send size={16} />
          <Bookmark size={16} className="ml-auto" />
        </div>
      </Phone>
    </div>
  );
}

/* ---------- Grafik tasarım ---------- */

export function BrandApplications() {
  return (
    <div className="rounded-[24px] bg-[#f4f4f5] p-5 md:p-8">
      <div className="grid grid-cols-5 gap-3">
        <div className="col-span-3 flex aspect-[1.7/1] flex-col justify-between rounded-[16px] bg-[#1a1a1a] p-4 text-white shadow-[0_24px_50px_-28px_rgba(0,0,0,0.35)]">
          <img src="/caeldigitallogok.png" alt="" className="h-6 w-auto self-start rounded bg-white px-1.5 py-1" />
          <div className="text-[10px] leading-tight text-white/70">
            <p className="text-[12px] text-white">Cael Digital</p>
            caeldigital.com
          </div>
        </div>
        <div className="col-span-2 row-span-2 overflow-hidden rounded-[16px] bg-[#093efe] p-4 text-white shadow-[0_24px_50px_-28px_rgba(0,0,0,0.35)]">
          <p className="text-[10px] text-white/70">Story şablonu</p>
          <p className="mt-6 text-[20px] font-semibold leading-[1.05] tracking-[-0.03em]">Markanız<br />her yerde<br />aynı.</p>
          <span className="mt-6 inline-block rounded-full bg-white px-3 py-1 text-[10px] text-[#093efe]">İncele</span>
        </div>
        <div className={`${card} col-span-3 flex items-center gap-3 p-4`}>
          {["#093efe", "#1a1a1a", "#8ea8ff", "#f4f4f5"].map((c) => (
            <span key={c} className="h-8 w-8 rounded-full border border-black/5" style={{ background: c }} />
          ))}
          <span className="ml-auto text-[26px] font-semibold tracking-[-0.04em] text-[#1a1a1a]">Aa</span>
        </div>
      </div>
    </div>
  );
}


/* ---------- Grafik tasarım ---------- */

const BRANDS = [
  {
    name: "Mito Gusto",
    sector: "Pasta ve tatlı",
    logo: "/mitogustologo.png",
    colors: [
      { n: "Bordo", h: "#7a1416" },
      { n: "Turuncu", h: "#e8902f" },
      { n: "Mürdüm", h: "#3a1f24" },
      { n: "Krem", h: "#f6efe6" },
    ],
  },
  {
    name: "Asdem",
    sector: "Endüstriyel mutfak cihazları",
    logo: "/asdemlogo.jpeg",
    colors: [
      { n: "Kırmızı", h: "#e8182e" },
      { n: "Siyah", h: "#161616" },
      { n: "Gri", h: "#6b6b6b" },
      { n: "Açık gri", h: "#ececec" },
    ],
  },
];

export function BrandBoards() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {BRANDS.map((b) => (
        <article key={b.name} className="overflow-hidden rounded-[24px] bg-white text-[#1a1a1a]">
          <div className="flex aspect-[16/9] items-center justify-center bg-[#f8f8f8] p-10">
            <img src={b.logo} alt={`${b.name} logosu`} className="max-h-full max-w-[70%] object-contain mix-blend-multiply" />
          </div>
          <div className="grid grid-cols-4">
            {b.colors.map((c) => (
              <div key={c.h} className="flex aspect-[1/1.1] flex-col justify-end p-3" style={{ background: c.h }}>
                <span className={`text-[11px] leading-tight ${["#f6efe6", "#ececec"].includes(c.h) ? "text-[#1a1a1a]" : "text-white"}`}>
                  {c.n}
                  <span className="block opacity-70">{c.h.toUpperCase()}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between gap-4 p-5">
            <div>
              <p className="text-[17px] font-medium tracking-[-0.02em]">{b.name}</p>
              <p className="text-[13px] text-[#6b6b6b]">{b.sector}</p>
            </div>
            <span className="text-[36px] font-semibold leading-none tracking-[-0.05em]" style={{ color: b.colors[0].h }}>Aa</span>
          </div>
        </article>
      ))}
    </div>
  );
}
