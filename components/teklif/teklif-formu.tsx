"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from "lucide-react";
import { trackMetaEvent } from "@/components/shared/meta-pixel";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const HIZMETLER = [
  { ad: "Web sitesi tasarımı", aciklama: "Kurumsal site, açılış sayfası veya e-ticaret" },
  { ad: "Sosyal medya yönetimi", aciklama: "İçerik planı, tasarım ve paylaşım" },
  { ad: "Meta reklam yönetimi", aciklama: "Instagram ve Facebook reklamları" },
  { ad: "Grafik tasarım", aciklama: "Logo, kurumsal kimlik, katalog" },
];
const BUTCELER = ["25.000 ₺ altı", "25.000 – 50.000 ₺", "50.000 – 100.000 ₺", "100.000 ₺ üzeri", "Henüz bilmiyorum"];
const ZAMANLAR = ["Hemen", "1 ay içinde", "1–3 ay içinde", "Acelem yok"];

const ADIMLAR = ["Hizmet", "Detaylar", "İletişim"];

const bosForm = { ad: "", telefon: "", eposta: "", firma: "", mesaj: "" };

function Secenek({ secili, onClick, children }: { secili: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={secili}
      onClick={onClick}
      className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13.5px] transition-colors ${
        secili ? "border-[#1a1a1a] bg-[#1a1a1a] text-white" : "border-[#e6e6e6] bg-white text-[#3d3d3d] hover:border-[#c9c9c9] hover:text-[#1a1a1a]"
      }`}
    >
      {secili && <Check size={13} strokeWidth={1.5} aria-hidden />}
      {children}
    </button>
  );
}

const girdi =
  "h-11 w-full rounded-[12px] border border-[#e6e6e6] bg-white px-3.5 text-[15px] text-[#1a1a1a] outline-none transition-colors placeholder:text-[#a3a3a3] hover:border-[#c9c9c9] focus:border-[#1a1a1a]";

export default function TeklifFormu() {
  const [adim, setAdim] = useState(0);
  const [hizmetler, setHizmetler] = useState<string[]>([]);
  const [butce, setButce] = useState("");
  const [zaman, setZaman] = useState("");
  const [form, setForm] = useState(bosForm);
  const [kvkk, setKvkk] = useState(false);
  const [tuzak, setTuzak] = useState(""); // bot tuzağı
  const [hata, setHata] = useState("");
  const [gonderiliyor, setGonderiliyor] = useState(false);
  const [tamam, setTamam] = useState(false);

  const hizmetSec = (ad: string) => {
    setHata("");
    setHizmetler((l) => (l.includes(ad) ? l.filter((x) => x !== ad) : [...l, ad]));
  };

  const ileri = () => {
    setHata("");
    if (adim === 0 && hizmetler.length === 0) return setHata("Lütfen en az bir hizmet seçin.");
    setAdim((a) => a + 1);
  };

  const gonder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (tuzak) return;
    setHata("");

    if (!form.ad.trim() || !form.telefon.trim()) return setHata("Lütfen adınızı ve telefon numaranızı yazın.");
    if (!kvkk) return setHata("Devam etmek için KVKK Aydınlatma Metni'ni onaylamanız gerekiyor.");

    const satirlar = [
      `Hizmetler: ${hizmetler.join(", ")}`,
      butce && `Bütçe: ${butce}`,
      zaman && `Başlangıç: ${zaman}`,
      form.firma.trim() && `Firma / web sitesi: ${form.firma.trim()}`,
      form.mesaj.trim() && `\n${form.mesaj.trim()}`,
    ].filter(Boolean);

    setGonderiliyor(true);
    const { error } = await supabase.from("contact_forms").insert({
      full_name: form.ad.trim(),
      phone: form.telefon.trim(),
      email: form.eposta.trim() || null,
      subject: `Teklif talebi: ${hizmetler.join(", ")}`,
      message: satirlar.join("\n"),
    });
    setGonderiliyor(false);

    if (error) {
      console.log("Teklif formu hatası:", error.message);
      return setHata("Form gönderilirken bir hata oluştu. Lütfen tekrar deneyin.");
    }

    trackMetaEvent("Lead", {
      content_name: "Teklif Sayfası Formu",
      content_category: hizmetler.join(", "),
      form_location: "quote_page",
    });
    setTamam(true);
  };

  if (tamam) {
    return (
      <div className="flex flex-col items-start rounded-[24px] border border-[#ebebeb] p-7 md:p-12">
        <CheckCircle2 size={30} strokeWidth={1.25} aria-hidden />
        <h2 className="mt-6 text-[26px] font-normal leading-[1.15] tracking-[-0.035em] md:text-[32px]">
          Talebiniz bize ulaştı.
        </h2>
        <p className="mt-3 max-w-[440px] text-[15px] leading-relaxed text-[#6b6b6b]">
          Bilgilerinizi inceleyip en kısa sürede sizinle iletişime geçeceğiz.
        </p>
        <Link href="/portfolyo" className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-[18px] text-[14px] transition-colors active:scale-[.97] bg-[#1a1a1a] text-white hover:bg-[#2b2b2b] mt-8">
          Bu arada işlerimize göz atın
          <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={gonder} noValidate className="rounded-[24px] border border-[#ebebeb] bg-white p-5 md:p-9">
      {/* Adım göstergesi */}
      <ol className="grid grid-cols-3 gap-2" aria-label="Form adımları">
        {ADIMLAR.map((ad, i) => (
          <li key={ad} aria-current={i === adim ? "step" : undefined}>
            <span className={`block h-px transition-colors ${i <= adim ? "bg-[#1a1a1a]" : "bg-[#e6e6e6]"}`} />
            <span className={`mt-2.5 block text-[12.5px] ${i === adim ? "text-[#1a1a1a]" : "text-[#9a9a9a]"}`}>
              {i + 1}. {ad}
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-8 md:mt-10">
        {adim === 0 && (
          <fieldset>
            <legend className="text-[20px] font-normal tracking-[-0.025em] md:text-[24px]">Hangi hizmetlerle ilgileniyorsunuz?</legend>
            <p className="mt-1.5 text-[14px] text-[#6b6b6b]">Birden fazla seçebilirsiniz.</p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {HIZMETLER.map((h) => {
                const secili = hizmetler.includes(h.ad);
                return (
                  <button
                    key={h.ad}
                    type="button"
                    aria-pressed={secili}
                    onClick={() => hizmetSec(h.ad)}
                    className={`flex items-start justify-between gap-3 rounded-[16px] border p-4 text-left transition-colors md:p-5 ${
                      secili ? "border-[#1a1a1a] bg-[#fafafa]" : "border-[#e6e6e6] bg-white hover:border-[#c9c9c9]"
                    }`}
                  >
                    <span>
                      <span className="block text-[15px] tracking-[-0.01em]">{h.ad}</span>
                      <span className={`mt-1 block text-[13.5px] leading-snug text-[#6b6b6b]`}>
                        {h.aciklama}
                      </span>
                    </span>
                    <span
                      className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border transition-colors ${
                        secili ? "border-[#1a1a1a] bg-[#1a1a1a] text-white" : "border-[#d4d4d4]"
                      }`}
                      aria-hidden
                    >
                      {secili && <Check size={11} strokeWidth={2} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {adim === 1 && (
          <div className="grid gap-9">
            <fieldset>
              <legend className="text-[20px] font-normal tracking-[-0.025em] md:text-[24px]">Ayırmayı düşündüğünüz bütçe</legend>
              <div className="mt-5 flex flex-wrap gap-2">
                {BUTCELER.map((b) => (
                  <Secenek key={b} secili={butce === b} onClick={() => setButce(butce === b ? "" : b)}>
                    {b}
                  </Secenek>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-[20px] font-normal tracking-[-0.025em] md:text-[24px]">Ne zaman başlamak istersiniz?</legend>
              <div className="mt-5 flex flex-wrap gap-2">
                {ZAMANLAR.map((z) => (
                  <Secenek key={z} secili={zaman === z} onClick={() => setZaman(zaman === z ? "" : z)}>
                    {z}
                  </Secenek>
                ))}
              </div>
            </fieldset>
            <label className="block">
              <span className="text-[14px] text-[#6b6b6b]">Projenizden kısaca bahsedin</span>
              <textarea
                rows={4}
                value={form.mesaj}
                onChange={(e) => setForm({ ...form, mesaj: e.target.value })}
                placeholder="Hedefiniz, mevcut durumunuz, örnek aldığınız siteler..."
                className={`${girdi} mt-2 h-auto resize-none py-3 leading-relaxed`}
              />
            </label>
          </div>
        )}

        {adim === 2 && (
          <div className="grid gap-4">
            <h2 className="text-[20px] font-normal tracking-[-0.025em] md:text-[24px]">Size nasıl ulaşalım?</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-[14px] text-[#6b6b6b]">Adınız soyadınız *</span>
                <input className={`${girdi} mt-1.5`} value={form.ad} onChange={(e) => setForm({ ...form, ad: e.target.value })} autoComplete="name" required />
              </label>
              <label className="block">
                <span className="text-[14px] text-[#6b6b6b]">Telefon *</span>
                <input type="tel" className={`${girdi} mt-1.5`} value={form.telefon} onChange={(e) => setForm({ ...form, telefon: e.target.value })} autoComplete="tel" required />
              </label>
              <label className="block">
                <span className="text-[14px] text-[#6b6b6b]">E-posta</span>
                <input type="email" className={`${girdi} mt-1.5`} value={form.eposta} onChange={(e) => setForm({ ...form, eposta: e.target.value })} autoComplete="email" />
              </label>
              <label className="block">
                <span className="text-[14px] text-[#6b6b6b]">Firma veya web siteniz</span>
                <input className={`${girdi} mt-1.5`} value={form.firma} onChange={(e) => setForm({ ...form, firma: e.target.value })} autoComplete="organization" />
              </label>
            </div>

            <div className="hidden" aria-hidden="true">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" value={tuzak} onChange={(e) => setTuzak(e.target.value)} />
            </div>

            <label className="mt-2 flex cursor-pointer items-start gap-3 text-[14px] leading-6 text-[#6b6b6b]">
              <input type="checkbox" checked={kvkk} onChange={(e) => setKvkk(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#1a1a1a]" />
              <span>
                Kişisel verilerimin{" "}
                <a href="/kvkk" target="_blank" rel="noopener noreferrer" className="text-[#1a1a1a] underline underline-offset-2">
                  KVKK Aydınlatma Metni
                </a>{" "}
                kapsamında, talebime dönüş yapılması amacıyla işlenmesini kabul ediyorum.
              </span>
            </label>
          </div>
        )}
      </div>

      {hata && (
        <p role="alert" className="mt-6 text-[13.5px] text-[#c0362c]">
          {hata}
        </p>
      )}

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#ebebeb] pt-6 md:mt-10">
        {adim > 0 ? (
          <button type="button" onClick={() => { setHata(""); setAdim((a) => a - 1); }} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-[18px] text-[14px] transition-colors active:scale-[.97] border border-[#e6e6e6] bg-white text-[#1a1a1a] hover:border-[#c9c9c9]">
            <ArrowLeft size={16} strokeWidth={1.5} aria-hidden />
            Geri
          </button>
        ) : (
          <span />
        )}
        {adim < 2 ? (
          <button key="ileri" type="button" onClick={ileri} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-[18px] text-[14px] transition-colors active:scale-[.97] bg-[#1a1a1a] text-white hover:bg-[#2b2b2b]">
            Devam
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
          </button>
        ) : (
          <button key="gonder" type="submit" disabled={gonderiliyor} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-[18px] text-[14px] transition-colors active:scale-[.97] bg-[#1a1a1a] text-white hover:bg-[#2b2b2b] disabled:opacity-60">
            {gonderiliyor ? "Gönderiliyor..." : "Teklif isteyin"}
            {!gonderiliyor && <ArrowRight size={16} strokeWidth={1.5} aria-hidden />}
          </button>
        )}
      </div>
    </form>
  );
}
