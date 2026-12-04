"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  ExternalLink,
  FileText,
  FolderOpen,
  Inbox,
  LayoutDashboard,
  LayoutTemplate,
  Loader2,
  LogOut,
  Menu,
  MessageCircleQuestion,
  Settings2,
  Shapes,
  X,
} from "lucide-react";
import { supabase } from "./_ui/supabase";
import { Bildirimler, IKON } from "./_ui/ui";

const MENU = [
  { href: "/admin", etiket: "Genel bakış", ikon: LayoutDashboard },
  { href: "/admin/blog", etiket: "Blog yazıları", ikon: FileText },
  { href: "/admin/projeler", etiket: "Projeler", ikon: FolderOpen },
  { href: "/admin/logolar", etiket: "Müşteri logoları", ikon: Shapes },
  { href: "/admin/sss", etiket: "Sık sorulan sorular", ikon: MessageCircleQuestion },
  { href: "/admin/hizmetler", etiket: "Hizmet sayfaları", ikon: LayoutTemplate },
  { href: "/admin/mesajlar", etiket: "Mesajlar", ikon: Inbox },
  { href: "/admin/ayarlar", etiket: "İletişim bilgileri", ikon: Settings2 },
];

/* Panelin iskeleti: giriş kontrolü, yan menü ve bildirimler. Giriş sayfası iskeletsiz açılır. */
export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const girisSayfasi = pathname === "/admin/giris";
  const [durum, setDurum] = useState<"kontrol" | "tamam">("kontrol");
  const [eposta, setEposta] = useState("");
  const [okunmamis, setOkunmamis] = useState(0);
  const [menuAcik, setMenuAcik] = useState(false);

  useEffect(() => {
    if (girisSayfasi) return;
    let aktif = true;
    supabase.auth.getUser().then(({ data, error }) => {
      if (!aktif) return;
      if (error || !data.user) {
        router.replace("/admin/giris");
        return;
      }
      setEposta(data.user.email ?? "");
      setDurum("tamam");
    });
    const { data: dinleyici } = supabase.auth.onAuthStateChange((olay, oturum) => {
      if (olay === "SIGNED_OUT" || !oturum) router.replace("/admin/giris");
    });
    return () => {
      aktif = false;
      dinleyici.subscription.unsubscribe();
    };
  }, [girisSayfasi, router]);

  /* Okunmamış mesaj sayısı: sayfa değiştikçe ve mesajlar güncellenince yenilenir */
  const sayaciYenile = useCallback(async () => {
    const { count } = await supabase.from("contact_forms").select("id", { count: "exact", head: true }).eq("is_read", false);
    setOkunmamis(count ?? 0);
  }, []);

  useEffect(() => {
    if (durum !== "tamam") return;
    let aktif = true;
    supabase
      .from("contact_forms")
      .select("id", { count: "exact", head: true })
      .eq("is_read", false)
      .then(({ count }) => aktif && setOkunmamis(count ?? 0));
    window.addEventListener("admin-mesaj-degisti", sayaciYenile);
    return () => {
      aktif = false;
      window.removeEventListener("admin-mesaj-degisti", sayaciYenile);
    };
  }, [durum, pathname, sayaciYenile]);

  if (girisSayfasi) {
    return (
      <>
        {children}
        <Bildirimler />
      </>
    );
  }

  if (durum === "kontrol") {
    return (
      <div className="flex min-h-screen items-center justify-center gap-2.5 bg-white text-[15px] text-[#6b6b6b]">
        <Loader2 {...IKON} className="animate-spin" aria-hidden />
        Oturum kontrol ediliyor
      </div>
    );
  }

  const cikis = async () => {
    await supabase.auth.signOut();
    router.replace("/admin/giris");
  };

  const aktifMi = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(`${href}/`));

  const menu = (
    <nav className="flex h-full flex-col">
      <div className="flex h-[72px] items-center justify-between px-5">
        <Link href="/admin" className="inline-flex items-center gap-2.5" onClick={() => setMenuAcik(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cael-logo.webp" alt="Cael Digital" width={480} height={139} className="h-7 w-auto" />
        </Link>
        <button
          type="button"
          aria-label="Menüyü kapat"
          onClick={() => setMenuAcik(false)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6b6b6b] hover:bg-[#f2f4f7] lg:hidden"
        >
          <X {...IKON} aria-hidden />
        </button>
      </div>
      <p className="px-6 pb-2 pt-3 text-[13px] text-[#9a9a9a]">Yönetim paneli</p>
      <ul className="flex-1 space-y-0.5 overflow-y-auto px-3">
        {MENU.map(({ href, etiket, ikon: Ikon }) => {
          const aktif = aktifMi(href);
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setMenuAcik(false)}
                aria-current={aktif ? "page" : undefined}
                className={`flex h-10 items-center gap-3 rounded-[12px] px-3 text-[15px] transition-colors ${
                  aktif ? "bg-[#f2f4f7] text-[#1a1a1a]" : "text-[#6b6b6b] hover:bg-[#f7f8fa] hover:text-[#1a1a1a]"
                }`}
              >
                <Ikon {...IKON} aria-hidden />
                <span className="flex-1">{etiket}</span>
                {href === "/admin/mesajlar" && okunmamis > 0 && (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1a1a1a] px-1.5 text-[12px] text-white">
                    {okunmamis}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="space-y-0.5 border-t border-[#ececec] p-3">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 items-center gap-3 rounded-[12px] px-3 text-[15px] text-[#6b6b6b] transition-colors hover:bg-[#f7f8fa] hover:text-[#1a1a1a]"
        >
          <ExternalLink {...IKON} aria-hidden />
          Siteyi görüntüle
        </a>
        <button
          type="button"
          onClick={cikis}
          className="flex h-10 w-full items-center gap-3 rounded-[12px] px-3 text-left text-[15px] text-[#6b6b6b] transition-colors hover:bg-[#f7f8fa] hover:text-[#1a1a1a]"
        >
          <LogOut {...IKON} aria-hidden />
          Çıkış yap
        </button>
        {eposta && <p className="truncate px-3 pt-2 text-[12.5px] text-[#9a9a9a]">{eposta}</p>}
      </div>
    </nav>
  );

  return (
    <div className="admin-panel fixed inset-0 z-[9990] flex overflow-hidden bg-white font-sans text-[#1a1a1a]">
      {/* Masaüstü yan menü */}
      <aside className="hidden w-[256px] shrink-0 border-r border-[#ececec] lg:block">{menu}</aside>

      {/* Mobil yan menü */}
      {menuAcik && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Menüyü kapat" className="absolute inset-0 bg-[#0c0c0d]/30" onClick={() => setMenuAcik(false)} />
          <aside className="relative h-full w-[280px] bg-white">{menu}</aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[60px] shrink-0 items-center gap-3 border-b border-[#ececec] px-4 lg:hidden">
          <button
            type="button"
            aria-label="Menüyü aç"
            onClick={() => setMenuAcik(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#f2f4f7]"
          >
            <Menu {...IKON} aria-hidden />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cael-logo.webp" alt="Cael Digital" width={480} height={139} className="h-6 w-auto" />
        </header>
        <main id="admin-icerik" className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1100px] px-5 pb-24 pt-8 md:px-10 md:pt-12">{children}</div>
        </main>
      </div>
      <Bildirimler />
    </div>
  );
}
