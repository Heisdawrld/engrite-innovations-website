"use client";

import Image from "next/image";
import { ScrollReveal } from "./scroll-reveal";
import { MapPin, GraduationCap, Hammer, Clock, ShieldCheck, Search } from "lucide-react";
import { SETTINGS } from "@/lib/settings";

const values = [
  {
    title: "Sales",
    desc: "Direct acquisition across our active developments and vetted partner residences.",
    icon: <Hammer className="h-4 w-4" />,
  },
  {
    title: "Lease & Management",
    desc: "Long-lease structures, short-term rental, and turnkey shortlet management.",
    icon: <Clock className="h-4 w-4" />,
  },
  {
    title: "Land Surveying",
    desc: "Registered surveying and title due diligence rooted in our founder's training.",
    icon: <Search className="h-4 w-4" />,
  },
  {
    title: "Construction",
    desc: "End-to-end structural execution delivered with engineering discipline.",
    icon: <ShieldCheck className="h-4 w-4" />,
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-[80px] bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
          <ScrollReveal>
            <div className="eyebrow text-[#1f7f39]">Who we are</div>
            <h2 className="mt-4 font-serif text-[clamp(36px,4.4vw,60px)] font-normal leading-[1.08] tracking-[-0.03em] text-[#071128]">
              Building Dreams,{" "}
              <em className="italic text-[#1f7f39]">Shaping Cities.</em>
            </h2>
            <p className="mt-6 max-w-[580px] text-[15px] font-light leading-[1.9] text-[#596174]">
              {SETTINGS.company.description}
            </p>
            <p className="mt-4 max-w-[580px] text-[15px] font-light leading-[1.9] text-[#596174]">
              From land surveying and groundwork to final handover and rental management, every Engrite address is built on clear documentation, structural integrity, and practical long-term value.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-px border border-[#071128]/10 bg-[#071128]/10 sm:grid-cols-2">
              {values.map((v) => (
                <div key={v.title} className="bg-[#f7f7f2]/60 p-6 transition-colors hover:bg-[#f7f7f2]">
                  <div className="flex items-center gap-2.5 text-[#1f7f39]">
                    {v.icon}
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#071128]">
                      {v.title}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[13px] font-light leading-[1.7] text-[#596174]">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#071128]">
              <Image
                src="/img/founder-victor.webp"
                alt={`${SETTINGS.founder.name} — ${SETTINGS.founder.role}, ${SETTINGS.company.name}`}
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover object-[center_20%]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to bottom, transparent 48%, rgba(7,17,40,0.9) 100%)",
                }}
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#9be15d]">
                  {SETTINGS.founder.title}
                </div>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl">{SETTINGS.founder.name}</h3>
                <p className="mt-1 text-[13px] font-light text-white/70">
                  {SETTINGS.founder.role}
                </p>
                <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-white/60">
                  <span className="flex items-center gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5 text-[#9be15d]" />
                    {SETTINGS.founder.education}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#9be15d]" />
                    {SETTINGS.founder.location}
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
