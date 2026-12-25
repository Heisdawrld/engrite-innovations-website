"use client";

import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { ArrowUpRight, MapPin } from "lucide-react";
import { HeroMotionBackdrop } from "./hero-motion-backdrop";
import { SETTINGS } from "@/lib/settings";

export function Hero() {
  const { lang, t } = useLanguage();

  return (
    <section className="relative isolate flex min-h-[760px] overflow-hidden bg-[#071128] pt-[76px] text-white lg:min-h-[840px] lg:h-[max(840px,94svh)]">
      <HeroMotionBackdrop />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(7,17,40,0.94) 0%, rgba(7,17,40,0.82) 45%, rgba(7,17,40,0.32) 82%, rgba(7,17,40,0.18) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[220px] bg-gradient-to-t from-[#071128] via-[#071128]/65 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-end px-4 pb-16 sm:px-6 sm:pb-20 lg:items-center lg:px-10 lg:pb-12">
        <div className="grid w-full items-end gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="max-w-[780px]">
            <div
              className="animate-fade-up eyebrow mb-6 text-[#9be15d]"
              style={{ animationDelay: "0.1s" }}
            >
              {SETTINGS.hero.eyebrow}
            </div>

            <h1
              className="animate-fade-up max-w-[760px] font-serif text-[clamp(48px,6.4vw,94px)] font-normal leading-[0.94] tracking-[-0.035em] text-white"
              style={{ animationDelay: "0.25s" }}
            >
              {lang === "en" ? SETTINGS.hero.titleLine1 : t("hero.title1")}
              <br />
              <span className="text-white/85">
                {lang === "en" ? SETTINGS.hero.titleLine2 : t("hero.title2")}
              </span>{" "}
              <em className="italic text-[#9be15d]">
                {lang === "en" ? SETTINGS.hero.titleLine3 : t("hero.title3")}
              </em>
            </h1>

            <p
              className="animate-fade-up mt-7 max-w-[540px] text-[15px] font-light leading-[1.85] text-white/72 sm:text-base"
              style={{ animationDelay: "0.4s" }}
            >
              {SETTINGS.hero.subtitle}
            </p>

            <div
              className="animate-fade-up mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              style={{ animationDelay: "0.55s" }}
            >
              <Link
                href="#projects"
                className="group inline-flex min-h-13 w-full items-center justify-center gap-3 bg-[#9be15d] px-8 text-[11px] font-bold uppercase tracking-[0.18em] text-[#071128] transition-all hover:bg-white sm:w-auto"
              >
                {lang === "en" ? SETTINGS.hero.primaryCta : t("hero.cta1")}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex min-h-13 w-full items-center justify-center border border-white/25 px-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-all hover:border-white hover:bg-white/10 sm:w-auto"
              >
                {lang === "en" ? SETTINGS.hero.secondaryCta : t("hero.cta2")}
              </Link>
            </div>
          </div>

          <div
            className="animate-fade-up hidden lg:block"
            style={{ animationDelay: "0.65s" }}
          >
            <div className="border border-white/15 bg-[#071128]/70 p-6 backdrop-blur-md">
              <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#9be15d]">
                Featured development
              </div>
              <div className="mt-4 font-serif text-3xl text-white">Crest Residence</div>
              <div className="mt-1.5 flex items-center gap-2 text-xs text-white/65">
                <MapPin className="h-3.5 w-3.5 text-[#9be15d]" />
                Gbagada Phase 1, Lagos
              </div>
              <div className="mt-5 grid grid-cols-2 gap-px bg-white/10">
                <div className="bg-[#0a1733]/80 p-3.5">
                  <div className="text-[9px] uppercase tracking-[0.18em] text-white/45">Status</div>
                  <div className="mt-1 text-xs font-semibold text-white">Off-plan launch</div>
                </div>
                <div className="bg-[#0a1733]/80 p-3.5">
                  <div className="text-[9px] uppercase tracking-[0.18em] text-white/45">Typologies</div>
                  <div className="mt-1 text-xs font-semibold text-white">Studio — 2 BR</div>
                </div>
              </div>
              <Link
                href="/properties/crest-residence"
                className="mt-5 flex items-center justify-between border-t border-white/12 pt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:text-[#9be15d]"
              >
                View residence
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
