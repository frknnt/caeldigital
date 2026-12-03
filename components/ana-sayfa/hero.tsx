"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import PixelIcon from "../shared/pixel-icon";

/* Müşteri logoları: beyaz, şeffaf zeminli. h: logonun şeritteki yüksekliği, w: dosyanın genişliği (yükseklik 80) */
const LOGOS = [
  { src: "/musteriler/harmony.png", ad: "Harmony Balaton Villa", h: "h-[30px]", w: 408 },
  { src: "/musteriler/akdogan.png", ad: "Akdoğan Sürücü Kursu", h: "h-[40px]", w: 71 },
  { src: "/musteriler/mito-gusto.png", ad: "Mito Gusto", h: "h-[38px]", w: 166 },
  { src: "/musteriler/asdem.png", ad: "AS-DEM", h: "h-[34px]", w: 105 },
  { src: "/musteriler/red-design-building.png", ad: "Red Design Building", h: "h-[30px]", w: 173 },
  { src: "/musteriler/fistik-besitarim.png", ad: "Fıstık Besi&Tarım", h: "h-[36px]", w: 76 },
];

/* Alt kısımdaki kademeli bulanıklık katmanları (8 kat, her biri bir öncekinin iki katı). */
const BLUR_LAYERS = Array.from({ length: 8 }, (_, i) => {
  const s = i * 12.5;
  return {
    blur: 0.0390625 * 2 ** i,
    mask: `linear-gradient(rgba(0,0,0,0) ${s}%, #000 ${s + 12.5}%, #000 ${s + 25}%, rgba(0,0,0,0) ${s + 37.5}%)`,
  };
});

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorOn, setCursorOn] = useState(false);

  /* Video ağır olduğu için sayfa yüklenip tarayıcı boşa çıkınca indirilir; o zamana kadar ilk karesi görünür. */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    let idle = 0;
    const baslat = () => {
      const calistir = () => {
        v.preload = "auto";
        v.play().catch(() => {});
      };
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(calistir, { timeout: 3000 });
      else idle = setTimeout(calistir, 1500) as unknown as number;
    };
    if (document.readyState === "complete") baslat();
    else window.addEventListener("load", baslat, { once: true });
    return () => {
      window.removeEventListener("load", baslat);
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(idle);
      else clearTimeout(idle);
    };
  }, []);

  const fineMouse = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const moveCursor = (e: React.MouseEvent<HTMLElement>) => {
    const el = cursorRef.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    const r = box.getBoundingClientRect();
    el.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px) translate(-50%, -50%)`;
  };

  const onCardEnter = (e: React.MouseEvent<HTMLElement>) => {
    if (!fineMouse()) return;
    videoRef.current?.pause();
    moveCursor(e);
    setCursorOn(true);
  };

  const onCardLeave = () => {
    setCursorOn(false);
    videoRef.current?.play().catch(() => {});
  };

  return (
    <section className="sp-hero bg-white p-3">
      <div className="relative isolate overflow-hidden rounded-[20px] bg-[#f0f0f0] px-5 pb-10 pt-[130px] md:px-10 md:pt-[150px] desk:min-h-[max(700px,calc(100svh-24px))] desk:pb-[160px] desk:pt-[190px]">
        {/* Arka plan görseli + alt karartma ve kademeli bulanıklık */}
        <div className="absolute inset-0 -z-10">
          {/* Telefonda dikey kırpılmış hafif görsel, geniş ekranda tam görsel */}
          <picture>
            <source media="(max-width: 767px)" srcSet="/hero/hero-bg-mobil.webp" width={460} height={953} />
            <img
              src="/hero/hero-bg.webp"
              alt=""
              width={1600}
              height={744}
              fetchPriority="high"
              className="sp-appear-bg absolute inset-0 h-full w-full object-cover object-center"
            />
          </picture>
          <div className="absolute inset-x-0 bottom-0 top-[48.5%] bg-[linear-gradient(rgba(31,31,31,0)_0%,rgba(26,26,26,0.6)_100%)]">
            {BLUR_LAYERS.map((l, i) => (
              <div
                key={i}
                /* Katmanlı bulanıklık telefonda ağır; yalnızca tablet ve üstünde çizilir */
                className="absolute inset-0 hidden md:block"
                style={{
                  zIndex: i + 1,
                  backdropFilter: `blur(${l.blur}px)`,
                  WebkitBackdropFilter: `blur(${l.blur}px)`,
                  maskImage: l.mask,
                  WebkitMaskImage: l.mask,
                }}
              />
            ))}
          </div>
        </div>

        <div className="relative flex flex-col gap-10 desk:flex-row desk:items-center desk:justify-between">
          {/* Sol: başlık, açıklama, buton */}
          <div className="relative z-[4]">
            <h1 className="sp-appear sp-d-05 max-w-[500px] text-[45px] font-medium leading-[1.1] tracking-[-0.04em] text-[rgba(26,26,26,0.5)] md:text-[56px] desk:text-[70px]">
              Markanı büyüt.
              <span className="text-[#1a1a1a]"> Dijitalde öne çık.</span>
            </h1>
            <p className="sp-appear sp-d-07 mt-3.5 max-w-[390px] text-[16px] font-light leading-6 tracking-[0.02em] text-[#1a1a1a]">
              Web tasarım, sosyal medya ve Meta reklam yönetimini tek bir akışta
              topluyoruz.
            </p>
            <Link
              href="/iletisim"
              className="sp-appear sp-d-09 group relative mt-[26px] inline-flex h-[65px] min-w-[200px] items-center gap-[26px] whitespace-nowrap rounded-2xl bg-[#1a1a1a] py-[3px] pl-[3px] pr-6"
            >
              {/* Hover'da beyaz kutu butonun tamamına yayılır; yazı ve ikon içine geçer */}
              <span className="absolute inset-y-[3px] left-[3px] z-[1] flex w-[65px] items-center justify-center overflow-hidden rounded-[14px] bg-white transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-[calc(100%-6px)]">
                <span aria-hidden className="max-w-0 overflow-hidden text-[16px] leading-6 text-[#1a1a1a] opacity-0 transition-[max-width,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:mr-2.5 group-hover:max-w-[160px] group-hover:opacity-100">
                  Hemen Başla
                </span>
                <PixelIcon />
              </span>
              <span aria-hidden className="h-[59px] w-[65px] shrink-0" />
              <span className="text-[16px] leading-6 text-white">Hemen Başla</span>
            </Link>
          </div>

          {/* Sağ: dönen model videolu kart */}
          <div className="sp-appear-card relative z-[5] w-full md:w-[320px] desk:shrink-0">
            <Link
              href="/portfolyo"
              onMouseEnter={onCardEnter}
              onMouseMove={moveCursor}
              onMouseLeave={onCardLeave}
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-[#1a1a1a] p-1.5 [@media(hover:hover)_and_(pointer:fine)]:cursor-none"
            >
              <img
                src="/hero/card-glow.jpg"
                alt=""
                width={512}
                height={341}
                className="absolute inset-0 z-[2] h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-0"
              />
              <div className="relative z-[3] h-[220px] overflow-hidden rounded-[20px] bg-white">
                <video
                  ref={videoRef}
                  className="absolute inset-0 h-full w-full object-cover"
                  src="/hero/card-video.mp4"
                  poster="/hero/card-poster.webp"
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden
                />
              </div>
              <div className="relative z-[3] flex h-[71px] items-center justify-between px-3.5">
                <div>
                  <p className="text-[15px] leading-[21px] text-[#1a1a1a] transition-colors duration-300 group-hover:text-white">
                    Dijital Strateji
                  </p>
                  <p className="mt-[5px] text-[12px] font-light leading-[16.8px] tracking-[0.01em] text-[rgba(26,26,26,0.7)] transition-colors duration-300 group-hover:text-white/50">
                    {"// Cael Digital"}
                  </p>
                </div>
                <svg
                  viewBox="0 0 256 256"
                  width={26}
                  height={26}
                  aria-hidden
                  className="mr-2.5 shrink-0 fill-[#1f1f1f] transition-colors duration-300 group-hover:fill-white"
                >
                  <path d="M220.24,132.24l-72,72a6,6,0,0,1-8.48-8.48L201.51,134H40a6,6,0,0,1,0-12H201.51L139.76,60.24a6,6,0,0,1,8.48-8.48l72,72A6,6,0,0,1,220.24,132.24Z" />
                </svg>
              </div>
            </Link>

            {/* İmleci takip eden "İncele" hapı (yalnızca fareyle) */}
            <div
              ref={cursorRef}
              aria-hidden
              className={`pointer-events-none absolute left-0 top-0 z-10 rounded-full border border-[rgba(26,26,26,0.06)] bg-white px-[22px] py-2.5 text-[15px] font-light leading-[18px] text-[#1a1a1a] transition-opacity duration-200 ${cursorOn ? "opacity-100" : "opacity-0"}`}
            >
              İncele
            </div>
          </div>
        </div>

        {/* Alt: güven metni + logo şeridi */}
        <div className="relative z-[3] mt-[76px] desk:absolute desk:inset-x-10 desk:bottom-10 desk:mt-0">
          <p className="sp-appear sp-d-14 max-w-[300px] text-[14px] leading-[19.6px] tracking-[0.02em] text-white">
            Birlikte çalıştığımız markalardan bazıları.
          </p>
          <div className="sp-ticker mt-2.5 overflow-hidden rounded-[10px]">
            <ul className="sp-ticker-track flex w-max">
              {[0, 1, 2, 3].flatMap((copy) =>
                LOGOS.map((l, i) => (
                  <li
                    key={`${copy}-${i}`}
                    className="mr-2.5 flex h-[57px] w-[189px] shrink-0 items-center justify-center"
                    aria-hidden={copy > 0}
                  >
                    <img src={l.src} alt={copy === 0 ? l.ad : ""} width={l.w} height={80} decoding="async" className={`${l.h} w-auto max-w-[150px] object-contain opacity-90`} />
                  </li>
                )),
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
