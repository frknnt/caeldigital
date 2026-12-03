"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const CONSENT_KEY = "cael_cookie_consent";
export const CONSENT_EVENT = "cael-consent-change";

export type CookieConsent = "granted" | "denied" | null;

export function readCookieConsent(): CookieConsent {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function saveCookieConsent(value: Exclude<CookieConsent, null>) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Depolama kapalıysa (gizli sekme vb.) tercih sadece bu oturumda geçerli olur.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export default function CookieConsentBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(readCookieConsent() === null);
  }, []);

  if (!visible || pathname.startsWith("/admin")) return null;

  const choose = (value: "granted" | "denied") => {
    saveCookieConsent(value);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Çerez tercihleri"
      className="fixed inset-x-3 bottom-3 z-[10000] mx-auto max-w-[760px] rounded-[22px] border border-zinc-200 bg-white/95 p-5 text-[#08080c] shadow-[0_18px_50px_rgba(15,23,42,0.18)] backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-6"
    >
      <p className="text-[15px] leading-6 text-zinc-700">
        Sitemizi geliştirmek ve reklamlarımızın performansını ölçmek için Meta
        Pixel gibi çerezler kullanıyoruz. Bu çerezler yalnızca onay vermeniz
        halinde çalışır. Ayrıntılar için{" "}
        <Link
          href="/kvkk"
          className="font-semibold text-[#093efe] underline underline-offset-2"
        >
          KVKK ve Çerez Politikası
        </Link>
        .
      </p>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="h-[46px] rounded-full border border-zinc-300 bg-white px-6 text-[15px] font-semibold text-zinc-700 transition hover:border-zinc-400"
        >
          Reddet
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="h-[46px] rounded-full bg-[#093efe] px-6 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(9,62,254,0.25)] transition hover:-translate-y-0.5"
        >
          Kabul Et
        </button>
      </div>
    </div>
  );
}
