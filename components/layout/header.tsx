"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Camera,
  ChevronDown,
  Menu,
  MonitorSmartphone,
  PenTool,
  TrendingUp,
  X,
  type LucideIcon,
} from "lucide-react";


type PanelKey = "services";

type MenuItem = {
  label: string;
  desc: string;
  href: string;
  icon: LucideIcon;
};

const serviceGroups: { title: string; icon: LucideIcon; items: MenuItem[] }[] = [
  {
    title: "Tasarım",
    icon: PenTool,
    items: [
      {
        label: "Grafik tasarım",
        desc: "Markanıza özel görsel kimlik ve içerik tasarımları.",
        href: "/hizmetlerimiz/grafik-tasarim",
        icon: PenTool,
      },
    ],
  },
  {
    title: "Geliştirme",
    icon: MonitorSmartphone,
    items: [
      {
        label: "Web hizmetleri",
        desc: "Markaya özel tasarlanan hızlı ve modern siteler.",
        href: "/hizmetlerimiz/web-sitesi-tasarimi",
        icon: MonitorSmartphone,
      },
    ],
  },
  {
    title: "Yönetim ve büyüme",
    icon: TrendingUp,
    items: [
      {
        label: "Sosyal medya yönetimi",
        desc: "Her ay, planlı ve düzenli bir sosyal medya.",
        href: "/hizmetlerimiz/sosyal-medya-yonetimi",
        icon: Camera,
      },
      {
        label: "Meta reklam yönetimi",
        desc: "Ölçülen sonuçlarla büyüyen reklam kampanyaları.",
        href: "/hizmetlerimiz/meta-reklam-yonetimi",
        icon: TrendingUp,
      },
    ],
  },
];

const panelOrder: PanelKey[] = ["services"];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<PanelKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<PanelKey | null>(null);
  const [size, setSize] = useState({ w: 440, h: 200 });
  const [dir, setDir] = useState(0);
  const [snap, setSnap] = useState(true);

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openRef = useRef<PanelKey | null>(null);
  useEffect(() => {
    openRef.current = open;
  }, [open]);
  const panelRefs = useRef<Record<PanelKey, HTMLDivElement | null>>({
    services: null,
  });
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobil menü açıkken sayfa kaydırmasını kilitle
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  // Esc ve dışarı tıklama
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  // Açılan panele göre açılır kutuyu ölç (morph animasyonu için)
  useLayoutEffect(() => {
    if (!open) return;
    const el = panelRefs.current[open];
    if (!el) return;
    setSize({ w: el.offsetWidth, h: el.offsetHeight });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      const el = panelRefs.current[open];
      if (el) setSize({ w: el.offsetWidth, h: el.offsetHeight });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  }, [cancelClose]);

  const openPanel = useCallback(
    (key: PanelKey) => {
      cancelClose();
      const prev = openRef.current;
      if (prev === key) return;
      setDir(prev ? Math.sign(panelOrder.indexOf(key) - panelOrder.indexOf(prev)) : 0);
      // Kapalıyken açılıyorsa boyut geçişi olmadan doğrudan yerleş
      setSnap(prev === null);
      openRef.current = key;
      setOpen(key);
    },
    [cancelClose],
  );

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const servicesCurrent = pathname.startsWith("/hizmetlerimiz");
  const aboutCurrent = pathname.startsWith("/hakkimizda");

  const closeAll = () => {
    setOpen(null);
    setMobileOpen(false);
  };

  return (
    <header
      ref={rootRef}
      className={`cd-hdr ${scrolled ? "is-scrolled" : ""} fixed inset-x-0 top-0 z-[9999] text-[#0a0a0a]`}
      onMouseLeave={scheduleClose}
    >
      <div className="cd-glass">
        <nav
          aria-label="Ana menü"
          className="mx-auto flex h-16 max-w-[75rem] items-center gap-6 px-5 sm:px-8 lg:px-14"
        >
          <Link
            href="/"
            className="shrink-0"
            aria-label="Cael Digital ana sayfa"
            onClick={closeAll}
          >
            <img
              src="/cael-logo.webp"
              alt="Cael Digital"
              width={480}
              height={139}
              className="h-7 w-auto"
            />
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            <li onMouseEnter={() => openPanel("services")}>
              <button
                type="button"
                className={`cd-nav-item ${servicesCurrent ? "is-current" : ""}`}
                aria-expanded={open === "services"}
                aria-controls="cd-panel-services"
                onClick={() =>
                  open === "services" ? setOpen(null) : openPanel("services")
                }
              >
                Hizmetler
                <ChevronDown className="cd-chev" size={14} aria-hidden />
              </button>
            </li>
            <li onMouseEnter={() => setOpen(null)}>
              <Link
                href="/portfolyo"
                className={`cd-nav-item ${isActive("/portfolyo") ? "is-current" : ""}`}
              >
                İşlerimiz
              </Link>
            </li>
            <li onMouseEnter={() => setOpen(null)}>
              <Link
                href="/hakkimizda"
                className={`cd-nav-item ${aboutCurrent ? "is-current" : ""}`}
              >
                Hakkımızda
              </Link>
            </li>
            <li onMouseEnter={() => setOpen(null)}>
              <Link
                href="/blog"
                className={`cd-nav-item ${isActive("/blog") ? "is-current" : ""}`}
              >
                Blog
              </Link>
            </li>
          </ul>

          <div className="ml-auto flex items-center gap-1">
            <Link
              href="/iletisim"
              className="cd-btn cd-btn-ghost hidden lg:inline-flex"
              onMouseEnter={() => setOpen(null)}
            >
              Bize ulaşın
            </Link>
            <Link
              href="/iletisim"
              className="cd-btn cd-btn-primary ml-1 hidden sm:inline-flex"
              onMouseEnter={() => setOpen(null)}
            >
              Teklif alın
            </Link>
            <button
              type="button"
              className="cd-btn cd-btn-ghost ml-1 !w-9 !px-0 lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="cd-mnav"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span className="sr-only">
                {mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
              </span>
              {mobileOpen ? <X size={20} strokeWidth={1.75} aria-hidden /> : <Menu size={20} strokeWidth={1.75} aria-hidden />}
            </button>
          </div>
        </nav>
      </div>

      {/* Masaüstü açılır menü */}
      <div className="cd-stage">
        <div
          className={`cd-pop ${open ? "is-open" : ""} ${snap ? "is-snap" : ""}`}
          style={
            {
              "--pw": `${size.w}px`,
              "--ph": `${size.h}px`,
              "--dir": dir,
            } as React.CSSProperties
          }
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          {/* Hizmetler */}
          <div
            id="cd-panel-services"
            ref={(el) => {
              panelRefs.current.services = el;
            }}
            className={`cd-panel w-[min(780px,calc(100vw-32px))] ${open === "services" ? "is-active" : ""}`}
            style={{ "--dir": dir } as React.CSSProperties}
            aria-hidden={open !== "services"}
            inert={open !== "services"}
          >
            <div className="grid grid-cols-3 gap-1 p-2">
              {serviceGroups.map((group) => (
                <div key={group.title} className="px-2 py-3">
                  <p className="flex items-center gap-2 px-2 pb-2 text-[13px] text-[#5f5f5f]">
                    <group.icon size={14} strokeWidth={1.75} aria-hidden />
                    {group.title}
                  </p>
                  <ul className="space-y-0.5">
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={closeAll}
                          tabIndex={open === "services" ? 0 : -1}
                          className="group flex items-start gap-3 rounded-xl px-2 py-2 hover:bg-[#f4f4f4]"
                        >
                          <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#0a0a0a] shadow-[0_0_0_.5px_#00000021,0_1px_2px_#0000000f] transition-colors group-hover:bg-[#0a0a0a] group-hover:text-white">
                            <item.icon size={15} strokeWidth={1.75} aria-hidden />
                          </span>
                          <span>
                            <span className="block text-[14px] font-medium leading-5 text-[#0a0a0a]">
                              {item.label}
                            </span>
                            <span className="mt-0.5 block text-[12.5px] leading-[18px] text-[#5f5f5f]">
                              {item.desc}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

            </div>
          </div>
        </div>
      </div>

      {/* Mobil menü */}
      <div
        id="cd-mnav"
        className={`cd-mnav ${mobileOpen ? "is-open" : ""}`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <div className="flex min-h-full flex-col px-5 pb-8 pt-2">
          <ul className="divide-y divide-[#ebebeb]">
            <li>
              <button
                type="button"
                className="cd-mtoggle flex w-full items-center justify-between py-4 text-left text-[18px] font-medium"
                aria-expanded={mobileSection === "services"}
                onClick={() =>
                  setMobileSection((s) => (s === "services" ? null : "services"))
                }
              >
                Hizmetler
                <ChevronDown className="cd-chev text-[#5f5f5f]" size={17} strokeWidth={1.75} aria-hidden />
              </button>
              <div className={`cd-mpanel ${mobileSection === "services" ? "is-open" : ""}`}>
                <div className="overflow-hidden">
                  <div className="pb-4">
                    {serviceGroups.map((group) => (
                      <div key={group.title} className="pb-2">
                        <p className="pb-1 pt-2 text-[13px] text-[#5f5f5f]">
                          {group.title}
                        </p>
                        <ul>
                          {group.items.map((item) => (
                            <li key={item.label}>
                              <Link
                                href={item.href}
                                onClick={closeAll}
                                className="flex items-center gap-3 py-2 text-[15px]"
                              >
                                <item.icon
                                  size={16}
                                  strokeWidth={1.75}
                                  className="shrink-0 text-[#0a0a0a]/60"
                                  aria-hidden
                                />
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </li>
            <li>
              <Link
                href="/portfolyo"
                onClick={closeAll}
                className="flex items-center justify-between py-4 text-[18px] font-medium"
              >
                İşlerimiz
                <ArrowRight size={17} strokeWidth={1.75} className="text-[#5f5f5f]" aria-hidden />
              </Link>
            </li>
            <li>
              <Link
                href="/hakkimizda"
                onClick={closeAll}
                className="flex items-center justify-between py-4 text-[18px] font-medium"
              >
                Hakkımızda
                <ArrowRight size={17} strokeWidth={1.75} className="text-[#5f5f5f]" aria-hidden />
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                onClick={closeAll}
                className="flex items-center justify-between py-4 text-[18px] font-medium"
              >
                Blog
                <ArrowRight size={17} strokeWidth={1.75} className="text-[#5f5f5f]" aria-hidden />
              </Link>
            </li>
          </ul>

          <div className="mt-auto grid gap-2 pt-8">
            <Link
              href="/iletisim"
              onClick={closeAll}
              className="cd-btn cd-btn-primary cd-btn-lg w-full"
            >
              Teklif alın
            </Link>
            <Link
              href="/iletisim"
              onClick={closeAll}
              className="cd-btn cd-btn-secondary cd-btn-lg w-full"
            >
              Bize ulaşın
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
