/* Meta reklam: müşteriye gönderilen raporda hangi ölçülerin yer aldığını anlatan beyaz bölüm.
   Solda sade bir örnek haftalık rapor, sağda her ölçünün ne anlama geldiği. Rakamlar örnek amaçlıdır. */

const OLCULER = [
  { t: "Harcanan tutar", d: "Seçilen dönemde reklamlara harcanan toplam bütçe. Belirlenen günlük bütçenin dışına çıkılmaz." },
  { t: "Sonuç", d: "Kampanyanın amacına göre elde edilen mesaj, form, satış veya web sitesi ziyareti sayısı." },
  { t: "Sonuç başı maliyet", d: "Bir mesaj, form ya da satış için ödenen ortalama tutar. Bütçe kararları bu ölçüye göre verilir." },
  { t: "Erişim ve sıklık", d: "Reklamı gören kişi sayısı ve bir kişinin reklamı ortalama kaç kez gördüğü." },
  { t: "Tıklama oranı", d: "Reklamı görenlerin yüzde kaçının tıkladığı. Görsel ve metnin ilgi çekip çekmediğini gösterir." },
  { t: "Sonraki adım", d: "Hangi reklamın durdurulacağı, hangisine bütçe aktarılacağı ve neyin test edileceği açıkça yazılır." },
];

const METRIKLER = [
  { ad: "Harcanan", deger: "₺5.640", fark: "Bütçe dahilinde" },
  { ad: "Sonuç", deger: "386 mesaj", fark: "+12% önceki hafta" },
  { ad: "Sonuç başı", deger: "₺14,61", fark: "−8% önceki hafta" },
  { ad: "Tıklama oranı", deger: "%2,8", fark: "+0,4 puan" },
];

/* Günlük harcama, yüzde olarak sütun yükseklikleri */
const GUNLER = [
  { g: "Pzt", h: 62 },
  { g: "Sal", h: 74 },
  { g: "Çar", h: 70 },
  { g: "Per", h: 86 },
  { g: "Cum", h: 92 },
  { g: "Cmt", h: 78 },
  { g: "Paz", h: 66 },
];

function OrnekRapor() {
  return (
    <div className="relative flex flex-col rounded-[24px] bg-[#f2f4f7] p-3 sm:p-4">
      <div className="flex flex-1 flex-col rounded-[16px] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.06)] sm:p-6">
        <div className="flex items-start justify-between gap-4 border-b border-black/[0.07] pb-4">
          <div>
            <p className="text-[16px] font-medium tracking-[-0.01em]">Haftalık kampanya raporu</p>
            <p className="mt-0.5 text-[13px] text-[#1a1a1a]/55">24 – 30 Kasım · Mesaj kampanyası</p>
          </div>
          <span className="shrink-0 rounded-full bg-[#f2f4f7] px-2.5 py-1 text-[11px] font-medium text-[#1a1a1a]/70">Örnek</span>
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-5 py-5">
          {METRIKLER.map((m) => (
            <div key={m.ad}>
              <dt className="text-[12px] text-[#1a1a1a]/55">{m.ad}</dt>
              <dd className="mt-1 text-[22px] font-medium tracking-[-0.02em]">{m.deger}</dd>
              <dd className="mt-0.5 text-[12px] text-[#1a1a1a]/55">{m.fark}</dd>
            </div>
          ))}
        </dl>

        <div className="border-t border-black/[0.07] pt-4 lg:mb-5">
          <p className="text-[12px] text-[#1a1a1a]/55">Günlük harcama</p>
          <div className="mt-3 flex gap-2" aria-hidden>
            {GUNLER.map((d) => (
              <div key={d.g} className="flex flex-1 flex-col items-center gap-1.5">
                <div className="flex h-[72px] w-full items-end justify-center">
                  <span className="w-full max-w-[18px] rounded-full bg-[#1a1a1a]/80" style={{ height: `${d.h}%` }} />
                </div>
                <span className="text-[10px] text-[#1a1a1a]/45">{d.g}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-[12px] bg-[#f2f4f7] p-4 lg:mt-auto">
          <p className="text-[12px] font-medium">Yorum ve sonraki adım</p>
          <p className="mt-1 text-[13px] leading-[1.55] text-[#1a1a1a]/70">
            Reels reklamı en düşük maliyetle mesaj getirdi; bütçenin bir kısmı bu reklama aktarılacak. Hikâye reklamı için yeni bir görsel test edilecek.
          </p>
        </div>
      </div>
      <p className="mt-3 px-1 text-[11px] text-[#1a1a1a]/50">Rapordaki veriler örnek amaçlıdır.</p>
    </div>
  );
}

export default function MetaRapor() {
  return (
    <section aria-labelledby="meta-rapor" className="px-5 pb-20 md:px-10 md:pb-28">
      <div className="mx-auto max-w-[1100px] text-[#1a1a1a]">
        <div className="max-w-[620px]">
          <p className="text-[14px] text-[#1a1a1a]/55">Raporlama</p>
          <h2 id="meta-rapor" className="mt-3 text-[30px] font-medium leading-[1.1] tracking-[-0.03em] md:text-[40px]">
            Raporunuzda neler görürsünüz?
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[#1a1a1a]/70">
            Her hafta, bütçenizin nereye harcandığını ve karşılığında ne elde edildiğini anlaşılır bir dille özetleyen bir rapor alırsınız.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <OrnekRapor />

          <ol className="flex flex-col divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {OLCULER.map((o, n) => (
              <li key={o.t} className="flex flex-1 items-center gap-5 py-5">
                <span className="w-6 shrink-0 self-start pt-1 text-[12px] font-medium text-[#1a1a1a]/40">{String(n + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-[17px] font-medium tracking-[-0.02em]">{o.t}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#1a1a1a]/65">{o.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
