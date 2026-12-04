import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WorksGrid, { type Marka } from "./works-grid";
import { getProjeler } from "@/lib/site-icerik";
import { alanAdi } from "@/lib/site-varsayilan";

const WRAP = "mx-auto max-w-[1100px]";

export default async function WorksDetails() {
  /* Projeler admin panelinden gelir */
  const projeler = await getProjeler();
  const markalar: Marka[] = projeler.map((p) => ({
    id: p.id,
    ad: p.name,
    sektor: p.sector,
    aciklama: p.description,
    hizmetler: p.services,
    gorsel: p.image_url || "/mitogustologo.png",
    tip: p.card_type,
    url: p.site_url || undefined,
    alan: alanAdi(p.site_url),
  }));

  return (
    <>
      {/* Giriş ve işler */}
      <section className="px-5 pb-20 pt-28 md:px-10 md:pb-28 md:pt-36">
        <div className={WRAP}>
          <WorksGrid markalar={markalar} />
        </div>
      </section>

      {/* Kapanış: hizmet sayfalarıyla aynı geçişli kutu */}
      <section className="px-5 pb-24 md:px-10 md:pb-32">
        <div
          className={`${WRAP} flex flex-col gap-8 overflow-hidden rounded-[28px] px-7 py-10 text-white md:flex-row md:items-end md:justify-between md:px-14 md:py-16`}
          style={{ background: "radial-gradient(120% 140% at 10% 0%, #3d63ff 0%, #1638c9 22%, #0b1f73 48%, #060c2a 78%, #05070f 100%)" }}
        >
          <div>
            <p className="text-[14px] text-white/65">Birlikte başlayalım</p>
            <h2 className="mt-3 max-w-[560px] text-[30px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[42px]">
              Sıradaki iş sizin markanız olsun
            </h2>
            <p className="mt-4 max-w-[500px] text-[16px] leading-[1.6] text-white/75">
              30 dakikalık tanışma görüşmesinde ihtiyacınızı dinleyip size uygun kapsamı netleştirelim.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link href="/#tanisma" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[15px] text-[#0c0c0d] transition-colors hover:bg-white/85">
              Görüşme planlayın
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
