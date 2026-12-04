"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Lock } from "lucide-react";
import { supabase } from "../_ui/supabase";
import { Alan, Buton, Girdi, IKON, Uyari } from "../_ui/ui";

export default function AdminGiris() {
  const router = useRouter();
  const [eposta, setEposta] = useState("");
  const [sifre, setSifre] = useState("");
  const [goster, setGoster] = useState(false);
  const [yukleniyor, setYukleniyor] = useState(false);
  const [hata, setHata] = useState("");

  const girisYap = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setHata("");
    if (!eposta.trim() || !sifre) return setHata("E-posta ve şifre alanlarını doldurun.");
    setYukleniyor(true);
    const { error } = await supabase.auth.signInWithPassword({ email: eposta.trim(), password: sifre });
    if (error) {
      setYukleniyor(false);
      setHata(error.message === "Invalid login credentials" ? "E-posta ya da şifre hatalı." : error.message);
      return;
    }
    router.replace("/admin");
  };

  return (
    <main className="fixed inset-0 z-[9990] flex items-center justify-center overflow-y-auto bg-white px-5 py-10 font-sans text-[#1a1a1a]">
      <div className="w-full max-w-[420px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/cael-logo.webp" alt="Cael Digital" width={480} height={139} className="mx-auto h-8 w-auto" />

        <div className="mt-10 rounded-[28px] bg-[#f2f4f7] p-6 md:p-8">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
            <Lock {...IKON} aria-hidden />
          </span>
          <h1 className="mt-5 text-[28px] font-semibold leading-[1.1] tracking-[-0.035em]">Yönetim paneli</h1>
          <p className="mt-2 text-[15px] leading-[1.6] text-[#6b6b6b]">Devam etmek için yönetici hesabınızla giriş yapın.</p>

          <form onSubmit={girisYap} className="mt-7 space-y-4" noValidate>
            <Alan etiket="E-posta">
              {(id) => (
                <Girdi id={id} type="email" autoComplete="username" value={eposta} onChange={(e) => setEposta(e.target.value)} placeholder="ornek@caeldigital.com" />
              )}
            </Alan>
            <Alan etiket="Şifre">
              {(id) => (
                <div className="relative">
                  <Girdi
                    id={id}
                    type={goster ? "text" : "password"}
                    autoComplete="current-password"
                    value={sifre}
                    onChange={(e) => setSifre(e.target.value)}
                    className="pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setGoster((g) => !g)}
                    aria-label={goster ? "Şifreyi gizle" : "Şifreyi göster"}
                    className="absolute right-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#6b6b6b] hover:bg-[#f2f4f7]"
                  >
                    {goster ? <EyeOff {...IKON} size={17} aria-hidden /> : <Eye {...IKON} size={17} aria-hidden />}
                  </button>
                </div>
              )}
            </Alan>

            {hata && <Uyari ton="kirmizi">{hata}</Uyari>}

            <Buton type="submit" yukleniyor={yukleniyor} className="mt-2 w-full">
              Giriş yap
              {!yukleniyor && <ArrowRight {...IKON} size={16} aria-hidden />}
            </Buton>
          </form>
        </div>

        <p className="mt-6 text-center text-[13.5px] text-[#9a9a9a]">
          <Link href="/" className="hover:text-[#1a1a1a]">caeldigital.com</Link>
        </p>
      </div>
    </main>
  );
}
