import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SETTINGS } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Thank You — Enquiry Received",
  description:
    "Your enquiry has been received by Engrite Innovations. Our team will respond within 24 hours.",
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  const whatsAppUrl = `https://wa.me/${SETTINGS.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hi Engrite, I just submitted an enquiry on your website and would like to follow up.",
  )}`;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#071128] px-4 text-center text-white">
      <div className="max-w-lg border border-white/12 bg-white/[0.03] p-8 sm:p-12">
        <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center border border-[#9be15d]/40 bg-[#9be15d]/10 text-[#9be15d]">
          <Check className="h-6 w-6" />
        </div>

        <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#9be15d]">
          Enquiry Received
        </div>

        <h1 className="mt-3 font-serif text-4xl font-normal text-white sm:text-5xl">
          Thank you.
        </h1>

        <p className="mt-4 text-[15px] font-light leading-relaxed text-white/65">
          Your message has been delivered to our advisory desk. An Engrite
          consultant will respond within 24 hours.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 w-full items-center justify-center bg-[#9be15d] px-8 text-[10px] font-bold uppercase tracking-[0.2em] text-[#071128] transition-colors hover:bg-white sm:w-auto"
          >
            Return to Home
          </Link>
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2 border border-white/20 px-6 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-[#9be15d] hover:text-[#9be15d] sm:w-auto"
          >
            Urgent? Chat on WhatsApp
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-white/35">
          Engrite Innovations Ltd. — Lagos, Nigeria
        </p>
      </div>
    </main>
  );
}
