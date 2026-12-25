"use client";

import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "./scroll-reveal";
import { useCurrency } from "@/components/providers/currency-provider";
import { useLanguage } from "@/components/providers/language-provider";

const leaseRows = [
  { name: "Studio — Premium Option", location: "Sinai Spaces · Abule Ijesha, Akoka", price: 20_000_000, note: "17-year lease" },
  { name: "1 Bedroom — Premium Option", location: "Sinai Spaces · Abule Ijesha, Akoka", price: 30_000_000, note: "17-year lease" },
  { name: "Studio Apartment", location: "Crest Residence · Gbagada Phase 1", price: 60_000_000, note: "Under construction" },
  { name: "1 Bedroom + Home Office", location: "Sinai Residence · Morocco Road, Yaba", price: 100_000_000, note: "Completed · Registered conveyance" },
];

export function Invest() {
  const { t } = useLanguage();
  const { format } = useCurrency();

  return (
    <section id="invest" className="scroll-mt-[80px] bg-[#071128] py-20 text-white sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <ScrollReveal>
            <div className="eyebrow text-[#9be15d]">{t("invest.label")}</div>
            <h2 className="mt-4 font-serif text-[clamp(36px,4.4vw,58px)] font-normal leading-[1.08] tracking-[-0.03em] text-white">
              {t("invest.title1")}{" "}
              <em className="italic text-[#9be15d]">{t("invest.title2")}</em>{" "}
              {t("invest.title3")}
            </h2>
            <p className="mt-5 max-w-[520px] text-[15px] font-light leading-[1.85] text-white/65">
              Engrite&apos;s Live or Earn framework lets eligible buyers choose
              between personal occupancy and managed rental income, subject to
              the selected development and executed agreement.
            </p>

            <a
              href="#contact"
              className="group mt-8 inline-flex min-h-12 items-center gap-3 bg-[#9be15d] px-7 text-[11px] font-bold uppercase tracking-[0.18em] text-[#071128] transition-colors hover:bg-white"
            >
              Request Investment Pack
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="mt-4 max-w-[500px] text-[10px] leading-relaxed text-white/40">
              Projected yields are illustrative assumptions, not guaranteed
              returns. Actual income varies with occupancy, unit type,
              maintenance, taxes and offer terms.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <div className="border border-white/10 bg-white/[0.03]">
              <div className="flex items-baseline justify-between border-b border-white/10 px-6 py-5 sm:px-8">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9be15d]">
                  Signature Entry Options
                </span>
                <span className="text-[11px] text-white/45">Live or Earn</span>
              </div>
              <div className="divide-y divide-white/10 px-6 sm:px-8">
                {leaseRows.map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between gap-4 py-5"
                  >
                    <div>
                      <div className="text-sm font-medium text-white">{row.name}</div>
                      <div className="mt-0.5 text-[11px] text-white/50">{row.location}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-serif text-xl text-[#9be15d] sm:text-2xl">
                        {format(row.price)}
                      </div>
                      <div className="text-[10px] text-white/45">{row.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
