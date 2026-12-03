"use client";

import { useEffect, useRef, useState } from "react";

/* Kartlar ekrana girince "sk-acik" sınıfı eklenir: giriş animasyonu ve iç döngüler başlar. */
export default function KartListesi({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [acik, setAcik] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setAcik(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ul ref={ref} className={`${className ?? ""} ${acik ? "sk-acik" : ""}`}>
      {children}
    </ul>
  );
}
