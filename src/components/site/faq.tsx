"use client";

import { useState } from "react";
import { ScrollReveal } from "./scroll-reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/lib/faqs";

const INITIAL_COUNT = 6;

export function FAQ() {
  const [showAll, setShowAll] = useState(false);
  const visibleFaqs = showAll ? FAQS : FAQS.slice(0, INITIAL_COUNT);

  return (
    <section id="faq" className="scroll-mt-[80px] bg-[#f7f7f2] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[380px_1fr] lg:gap-20">
          <ScrollReveal>
            <div className="eyebrow text-[#1f7f39]">Questions & answers</div>
            <h2 className="mt-4 font-serif text-[clamp(34px,4vw,52px)] font-normal leading-[1.08] tracking-[-0.03em] text-[#071128]">
              Clear answers before{" "}
              <em className="italic text-[#1f7f39]">you commit.</em>
            </h2>
            <p className="mt-4 text-[14px] font-light leading-[1.85] text-[#596174]">
              Essential details on ownership structures, legal verification,
              payment milestones, and remote closing.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <Accordion type="single" collapsible className="divide-y divide-[#071128]/10 border-y border-[#071128]/10">
              {visibleFaqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="border-0 py-1"
                >
                  <AccordionTrigger className="py-5 text-left text-[15px] font-medium text-[#071128] hover:text-[#1f7f39] hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[14px] font-light leading-[1.85] text-[#596174]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {FAQS.length > INITIAL_COUNT && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#071128] underline decoration-[#071128]/30 underline-offset-4 transition-colors hover:text-[#1f7f39]"
              >
                {showAll ? "Show fewer questions" : `View all ${FAQS.length} questions`}
              </button>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
