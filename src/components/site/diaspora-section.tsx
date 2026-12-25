import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "./scroll-reveal";
import { SETTINGS } from "@/lib/settings";

const steps = [
  {
    title: "Virtual Tour & Consultation",
    desc: "Inspect properties remotely in 360° and review options on a private video call.",
  },
  {
    title: "Independent Legal Review",
    desc: "Receive project documentation for verification by your appointed Nigerian property lawyer.",
  },
  {
    title: "Digital Closing",
    desc: "Execute agreements electronically and complete verified payment milestones securely.",
  },
  {
    title: "Handover or Managed Let",
    desc: "Take keys directly or enroll eligible units into managed rental operations.",
  },
];

export function DiasporaSection() {
  return (
    <section
      id="diaspora"
      className="scroll-mt-[80px] border-t border-white/10 bg-[#0a1733] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="eyebrow text-[#9be15d]">Diaspora desk</div>
            <h2 className="mt-3 font-serif text-[clamp(28px,3.4vw,44px)] font-normal leading-[1.1] text-white">
              Acquiring from abroad,{" "}
              <em className="italic text-[#9be15d]">made straightforward.</em>
            </h2>
          </div>
          <a
            href={`https://wa.me/${SETTINGS.contact.whatsappNumber}?text=Hi%20Engrite%2C%20I%27m%20a%20diaspora%20buyer%20interested%20in%20your%20developments.`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 self-start border border-white/20 px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-[#9be15d] hover:text-[#9be15d] lg:self-auto"
          >
            Book a Remote Consultation
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <ScrollReveal
              key={step.title}
              delay={i * 60}
              className="bg-[#071128] p-6"
            >
              <div className="font-serif text-lg text-[#9be15d]">0{i + 1}</div>
              <h3 className="mt-3 font-serif text-lg text-white">{step.title}</h3>
              <p className="mt-2 text-[12px] font-light leading-[1.7] text-white/55">
                {step.desc}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
