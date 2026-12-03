"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  CONSENT_EVENT,
  readCookieConsent,
} from "@/components/shared/cookie-consent";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
  }
}

const pixelId = "2278714982876446";

export function trackMetaEvent(
  eventName: string,
  params?: Record<string, string | number | boolean | null>
) {
  if (typeof window === "undefined" || !window.fbq) return;

  window.fbq("track", eventName, params);
}

/**
 * Meta Pixel yalnızca ziyaretçi çerez banner'ında "Kabul Et" dediğinde yüklenir
 * (KVKK / açık rıza). Onay yoksa hiçbir izleme kodu çalışmaz.
 */
export default function MetaPixel() {
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    setAllowed(readCookieConsent() === "granted");

    const onChange = () => setAllowed(readCookieConsent() === "granted");
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  useEffect(() => {
    if (!allowed || typeof window === "undefined" || !window.fbq) return;

    // İlk PageView, script yüklenirken gönderilir; burada sadece sonraki sayfa geçişleri sayılır.
    if (lastTrackedPathRef.current === null) {
      lastTrackedPathRef.current = pathname;
      return;
    }
    if (lastTrackedPathRef.current === pathname) return;

    lastTrackedPathRef.current = pathname;
    window.fbq("track", "PageView");
  }, [pathname, allowed]);

  if (!pixelId || !allowed) return null;

  return (
    <Script
      id="meta-pixel"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', ${JSON.stringify(pixelId)});
          fbq('track', 'PageView');
        `,
      }}
    />
  );
}
