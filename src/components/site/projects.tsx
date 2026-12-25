"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ScrollReveal } from "./scroll-reveal";
import { PropertyMatchmaker } from "./property-matchmaker";
import { useCurrency } from "@/components/providers/currency-provider";
import { PROPERTIES } from "@/lib/properties";

export function Projects() {
  const { format } = useCurrency();

  return (
    <section
      id="projects"
      className="scroll-mt-[80px] bg-[#f7f7f2] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <ScrollReveal className="mb-14 grid items-end gap-8 lg:grid-cols-[1fr_400px]">
          <div>
            <div className="eyebrow text-[#1f7f39]">Selected portfolio</div>
            <h2 className="mt-4 max-w-[820px] font-serif text-[clamp(40px,5.4vw,76px)] font-normal leading-[0.96] tracking-[-0.035em] text-[#071128]">
              Three addresses.{" "}
              <em className="italic text-[#1f7f39]">One standard.</em>
            </h2>
          </div>
          <div className="border-l border-[#071128]/15 pl-6">
            <p className="text-[14px] font-light leading-[1.85] text-[#596174]">
              From compact urban studios to amenity-led residences, each Engrite
              development is shaped around how Lagos lives, works and grows.
            </p>
            <div className="mt-4">
              <PropertyMatchmaker />
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {PROPERTIES.map((property, index) => {
            const isFeatured = index === 0;
            const isWide = index === 2;

            return (
              <ScrollReveal
                key={property.slug}
                delay={index * 80}
                className={`group relative overflow-hidden bg-[#071128] ${
                  isFeatured
                    ? "lg:col-span-7"
                    : isWide
                      ? "lg:col-span-12"
                      : "lg:col-span-5"
                }`}
              >
                <Link
                  href={`/properties/${property.slug}`}
                  className={`relative block ${
                    isWide
                      ? "min-h-[460px] lg:min-h-[480px]"
                      : "min-h-[520px] lg:min-h-[620px]"
                  }`}
                >
                  <Image
                    src={property.image}
                    alt={`${property.name} — ${property.tagline}`}
                    fill
                    sizes={
                      isWide
                        ? "(min-width: 1024px) 94vw, 100vw"
                        : "(min-width: 1024px) 55vw, 100vw"
                    }
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="image-wash absolute inset-0" />

                  <div className="absolute inset-x-0 top-0 flex flex-wrap items-start justify-between gap-2 p-5 sm:p-7">
                    <span className="border border-white/20 bg-[#071128]/55 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
                      {property.statusLabel}
                    </span>
                    {property.handoverMedia && (
                      <span className="inline-flex items-center gap-1.5 border border-[#9be15d]/45 bg-[#071128]/70 px-2.5 py-1.5 text-[8px] font-bold uppercase tracking-[0.18em] text-[#9be15d] backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#9be15d]" />
                        {property.status === "completed" ? "Handover Film" : "Site Log"}
                      </span>
                    )}
                  </div>

                  <div
                    className={`absolute inset-x-0 bottom-0 p-5 sm:p-8 ${
                      isWide
                        ? "lg:grid lg:grid-cols-[1fr_340px] lg:items-end lg:gap-12"
                        : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9be15d]">
                        <MapPin className="h-3.5 w-3.5" />
                        {property.location}
                      </div>
                      <h3 className="mt-2.5 font-serif text-[clamp(32px,3.6vw,54px)] font-normal leading-none tracking-[-0.03em] text-white">
                        {property.name}
                      </h3>
                      <p className="mt-3 max-w-[580px] text-[13px] font-light leading-[1.75] text-white/72 sm:text-sm">
                        {property.shortDesc}
                      </p>
                    </div>

                    <div className={`${isWide ? "mt-6 lg:mt-0" : "mt-6"} flex items-end justify-between border-t border-white/15 pt-4`}>
                      <div>
                        <div className="text-[8px] font-semibold uppercase tracking-[0.2em] text-white/50">
                          Starting from
                        </div>
                        <div className="mt-1 font-serif text-2xl text-white">
                          {format(property.startingPrice)}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#9be15d] transition-colors group-hover:text-white">
                        Explore
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

        <p className="mt-5 text-[10px] leading-relaxed text-[#596174]">
          Prices, availability and projected returns can change. Request the
          current offer document before making a decision.
        </p>
      </div>
    </section>
  );
}
