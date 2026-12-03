"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Video,
} from "lucide-react";
import { trackMetaEvent } from "@/components/shared/meta-pixel";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const WEEKDAYS = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
const DAY_LONG = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
const MAX_DAYS_AHEAD = 60;

/* 10:00 - 17:30 arası, 30 dakikalık aralıklar */
const SLOTS = Array.from({ length: 16 }, (_, i) => {
  const m = 600 + i * 30;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
});

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a: Date, b: Date) => a.getTime() === b.getTime();
const isWeekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6;

const monthLabel = (d: Date) => ({
  month: d.toLocaleDateString("tr-TR", { month: "long" }),
  year: d.getFullYear(),
});

const longDate = (d: Date) =>
  d.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

/* Bugünün tarihi sadece tarayıcıda hesaplanır (sunucu ile uyuşmazlık olmasın diye). */
const subscribe = () => () => {};
function useMounted() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

function firstBookable(today: Date) {
  const d = new Date(today);
  do d.setDate(d.getDate() + 1);
  while (isWeekend(d));
  return d;
}

export default function TanismaTakvimi() {
  const mounted = useMounted();

  return (
    <section id="tanisma" aria-labelledby="tanisma-baslik" className="bg-white px-5 pb-24 pt-10 md:px-10 md:pb-32">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-col items-center text-center">
          <span className="rounded-full bg-[#f2f4f7] px-3 py-[3px] text-[12px] leading-[19px] tracking-[0.04em] text-[#1d2029]">
            Hızlı Tanışma
          </span>
          <h2
            id="tanisma-baslik"
            className="mt-5 text-[36px] font-medium leading-[1.1] tracking-[-0.04em] text-[#1d2029] md:text-[47px]"
          >
            Tanışma Görüşmesi
          </h2>
          <p className="mt-4 max-w-[540px] text-[15px] leading-[1.5] text-[#1d2029]/80 md:text-[16px]">
            30 dakikalık görüşmede markanızı, hedeflerinizi ve ihtiyaçlarınızı
            dinliyoruz. Görüşme sonunda size özel net bir yol haritası
            sunuyoruz.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-[24px] border border-[#ececec] bg-white shadow-[0_30px_60px_-36px_rgba(0,0,0,0.22)] md:mt-12">
          {mounted ? <Booking /> : <div className="h-[534px]" aria-hidden />}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  const today = useMemo(() => startOfDay(new Date()), []);
  const lastDay = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + MAX_DAYS_AHEAD);
    return d;
  }, [today]);

  const [selected, setSelected] = useState<Date>(() => firstBookable(today));
  const [view, setView] = useState(() => new Date(selected.getFullYear(), selected.getMonth(), 1));
  const [slot, setSlot] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const bookable = (d: Date) => d > today && d <= lastDay && !isWeekend(d);

  const cells = useMemo(() => {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const lead = (first.getDay() + 6) % 7;
    const count = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    return [
      ...Array.from({ length: lead }, () => null),
      ...Array.from({ length: count }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1)),
    ];
  }, [view]);

  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1);
  const canNext = new Date(view.getFullYear(), view.getMonth() + 1, 1) <= lastDay;
  const { month, year } = monthLabel(view);

  return (
    <div className="grid lg:grid-cols-[250px_minmax(0,1fr)]">
      {/* Sol: toplantı bilgisi */}
      <aside className="flex flex-col border-b border-[#ececec] bg-[#f7f7f7] p-6 lg:border-b-0 lg:border-r">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <img src="/cael-ikon.webp" alt="" width={96} height={96} loading="lazy" className="h-6 w-6 object-contain" />
        </span>
        <p className="mt-5 text-[13px] text-[#6b6b6b]">Cael Digital</p>
        <h3 className="mt-1 text-[22px] font-medium leading-[1.2] tracking-[-0.03em] text-[#1a1a1a]">
          30 Dakikalık Toplantı
        </h3>
        <p className="mt-3 text-[14px] leading-[1.55] text-[#6b6b6b]">
          Takvimden size uygun günü ve saati seçin, rezervasyon talebinizi
          en hızlı şekilde planlayıp sizinle toplantıda buluşalım.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2 text-[13px] text-[#1a1a1a]">
          <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
            <Clock size={14} strokeWidth={1.75} className="text-[#6b6b6b]" aria-hidden />
            30 dakika
          </li>
          <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
            <Video size={14} strokeWidth={1.75} className="text-[#6b6b6b]" aria-hidden />
            Online görüşme
          </li>
          <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
            <Globe size={14} strokeWidth={1.75} className="text-[#6b6b6b]" aria-hidden />
            İzmir (GMT+3)
          </li>
          {slot && (
            <li className="flex w-full items-start gap-2.5 rounded-2xl bg-[#1a1a1a] px-3.5 py-3 text-white">
              <CalendarDays size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden />
              <span>
                {longDate(selected)}
                <span className="block text-white/60">{slot}</span>
              </span>
            </li>
          )}
        </ul>
      </aside>

      {done ? (
        <Success date={selected} time={slot!} />
      ) : slot ? (
        <BookingForm
          date={selected}
          slot={slot}
          label={slot}
          onBack={() => setSlot(null)}
          onDone={() => setDone(true)}
        />
      ) : (
        <div className="grid md:grid-cols-[minmax(0,1fr)_250px]">
          {/* Orta: takvim */}
          <div className="p-6">
            <div className="flex items-center justify-between">
              <p className="text-[18px] font-medium capitalize tracking-[-0.02em] text-[#1a1a1a]">
                {month} <span className="font-normal text-[#737373]">{year}</span>
              </p>
              <div className="flex gap-1">
                <button
                  type="button"
                  aria-label="Önceki ay"
                  disabled={!canPrev}
                  onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ececec] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#1a1a1a]"
                >
                  <ChevronLeft size={16} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  aria-label="Sonraki ay"
                  disabled={!canNext}
                  onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ececec] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#1a1a1a]"
                >
                  <ChevronRight size={16} strokeWidth={1.75} />
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-7 gap-1" role="group" aria-label={`${month} ${year}`}>
              {WEEKDAYS.map((w) => (
                <div key={w} className="pb-2 text-center text-[12px] text-[#737373]">
                  {w}
                </div>
              ))}
              {cells.map((d, i) => {
                if (!d) return <div key={`e${i}`} />;
                const can = bookable(d);
                const isSel = sameDay(d, selected);
                return (
                  <button
                    key={d.toISOString()}
                    type="button"
                    disabled={!can}
                    aria-pressed={isSel}
                    aria-label={longDate(d)}
                    onClick={() => setSelected(d)}
                    className={`flex aspect-square w-full items-center justify-center rounded-md text-[14px] transition-colors ${
                      isSel
                        ? "bg-[#1a1a1a] font-medium text-white"
                        : can
                          ? "bg-[#f4f4f5] font-medium text-[#1a1a1a] hover:bg-[#e8e8ea]"
                          : "cursor-default text-[#c4c4c4]"
                    }`}
                  >
                    {d.getDate()}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sağ: saatler */}
          <div className="border-t border-[#ececec] p-6 md:border-l md:border-t-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[18px] font-medium tracking-[-0.02em] text-[#1a1a1a]">
                  {DAY_LONG[selected.getDay()]}, {selected.getDate()} {selected.toLocaleDateString("tr-TR", { month: "long" })}
                </p>
                <p className="mt-0.5 text-[13px] text-[#737373]">Müsait saatler</p>
              </div>
            </div>
            <ul className="mt-5 grid max-h-[400px] grid-cols-2 gap-2 overflow-y-auto pr-1">
              {SLOTS.map((t) => (
                <li key={t}>
                  <button
                    type="button"
                    onClick={() => setSlot(t)}
                    className="h-10 w-full rounded-full border border-[#ececec] text-[14px] text-[#1a1a1a] transition-colors hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white"
                  >
                    {t}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function BookingForm({
  date,
  slot,
  label,
  onBack,
  onDone,
}: {
  date: Date;
  slot: string;
  label: string;
  onBack: () => void;
  onDone: () => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [kvkk, setKvkk] = useState(false);
  const [website, setWebsite] = useState(""); // bot tuzağı
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (website) return;
    setError("");
    if (!name.trim() || !phone.trim()) {
      setError("Lütfen adınızı ve telefon numaranızı yazın.");
      return;
    }
    if (!kvkk) {
      setError("Devam etmek için KVKK Aydınlatma Metni'ni onaylamanız gerekiyor.");
      return;
    }
    setLoading(true);
    const message = [
      `Tanışma görüşmesi talebi: ${longDate(date)}, ${slot} (İzmir, GMT+3)`,
      note.trim() ? `Not: ${note.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const { error: err } = await supabase.from("contact_forms").insert({
      full_name: name.trim(),
      phone: phone.trim(),
      subject: "Tanışma Görüşmesi",
      message,
    });
    setLoading(false);
    if (err) {
      setError("Talep gönderilirken bir hata oluştu. Lütfen tekrar deneyin.");
      console.log("Booking error:", err.message);
      return;
    }
    trackMetaEvent("Lead", {
      content_name: "Tanışma Görüşmesi",
      content_category: "Tanışma Görüşmesi",
      form_location: "home_booking",
    });
    onDone();
  };

  const field =
    "mt-1.5 w-full rounded-xl border border-[#ececec] bg-[#fafafa] px-3.5 py-2.5 text-[15px] text-[#111] outline-none transition-colors placeholder:text-[#9ca3af] focus:border-[#1a1a1a]";

  return (
    <form onSubmit={submit} className="p-5 md:p-6" noValidate>
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-[14px] text-[#3f3f46] hover:text-[#111]"
      >
        <ArrowLeft size={16} strokeWidth={1.75} /> Saat seçimine dön
      </button>
      <p className="mt-5 text-[15px] text-[#3f3f46]">
        Seçilen zaman: <span className="font-semibold text-[#111]">{longDate(date)}, {label}</span>
      </p>

      <div className="mt-6 grid max-w-[560px] gap-5">
        <label className="block text-[14px] font-medium text-[#111]">
          Ad Soyad
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={120} />
        </label>
        <label className="block text-[14px] font-medium text-[#111]">
          Telefon
          <input className={field} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" maxLength={30} />
        </label>
        <label className="block text-[14px] font-medium text-[#111]">
          Eklemek istedikleriniz <span className="font-normal text-[#6b7280]">(isteğe bağlı)</span>
          <textarea className={`${field} min-h-[96px] resize-y`} value={note} onChange={(e) => setNote(e.target.value)} maxLength={2000} />
        </label>
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="hidden"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
        <label className="flex items-start gap-2.5 text-[13px] leading-5 text-[#3f3f46]">
          <input
            type="checkbox"
            checked={kvkk}
            onChange={(e) => setKvkk(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#1a1a1a]"
          />
          <span>
            <a href="/kvkk" target="_blank" className="underline underline-offset-2 hover:text-[#111]">
              KVKK Aydınlatma Metni
            </a>
            &apos;ni okudum, kişisel verilerimin işlenmesini kabul ediyorum.
          </span>
        </label>

        {error && <p className="text-[14px] text-red-600" role="alert">{error}</p>}

        <div className="flex justify-end gap-2">
          <button
            type="submit"
            disabled={loading}
            className="h-11 rounded-full bg-[#1a1a1a] px-6 text-[15px] font-medium text-white transition-colors hover:bg-[#111] disabled:opacity-60"
          >
            {loading ? "Gönderiliyor..." : "Görüşmeyi Onayla"}
          </button>
        </div>
      </div>
    </form>
  );
}

function Success({ date, time }: { date: Date; time: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center md:p-16" role="status">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1a1a1a] text-white">
        <Check size={22} strokeWidth={2} />
      </span>
      <h3 className="mt-5 text-[22px] font-semibold text-[#111]">Talebiniz alındı</h3>
      <p className="mt-3 max-w-[380px] text-[15px] leading-[1.6] text-[#3f3f46]">
        {longDate(date)}, {time} için görüşme talebinizi aldık. Onay için en
        kısa sürede sizi arayacağız.
      </p>
    </div>
  );
}
