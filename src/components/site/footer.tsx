import Link from "next/link";
import { Logo } from "./logo";
import { Instagram, Linkedin } from "lucide-react";
import { SETTINGS } from "@/lib/settings";

const socialLinks = [
  {
    label: "Instagram",
    href: SETTINGS.social.instagram,
    icon: Instagram,
  },
  {
    label: "LinkedIn",
    href: SETTINGS.social.linkedin,
    icon: Linkedin,
  },
];

export function Footer() {
  const realtorUrl = `https://wa.me/${SETTINGS.contact.whatsappNumber}?text=Hi%20Engrite%2C%20I%20would%20like%20to%20become%20a%20realtor%20and%20learn%20about%20your%20property%20partnership%20programme.`;

  return (
    <footer className="mt-auto bg-[#071128] text-white">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-18">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Logo variant="footer" />
              <div className="text-[12px] font-bold uppercase tracking-[0.18em] leading-tight text-white">
                ENGRITE INNOVATIONS
                <small className="block text-[9px] font-medium uppercase tracking-[0.2em] text-[#9be15d]">
                  LTD. — REAL ESTATE
                </small>
              </div>
            </Link>
            <p className="mt-5 max-w-[280px] text-[13px] font-light leading-[1.85] text-white/50">
              {SETTINGS.footer.aboutBlurb}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="border border-white/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/55">
                RC {SETTINGS.company.rcNumber}
              </span>
              <span className="border border-white/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/55">
                Est. {SETTINGS.company.established}
              </span>
            </div>
            <div className="mt-6 flex gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center border border-white/12 text-white/45 transition-colors hover:border-[#9be15d] hover:text-[#9be15d]"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Developments */}
          <div>
            <h3 className="mb-5 text-[9px] font-bold uppercase tracking-[0.24em] text-white/35">
              Developments
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/properties/crest-residence" className="text-[13px] font-light text-white/60 transition-colors hover:text-[#9be15d]">
                  Crest Residence
                </Link>
              </li>
              <li>
                <Link href="/properties/sinai-residence" className="text-[13px] font-light text-white/60 transition-colors hover:text-[#9be15d]">
                  Sinai Residence
                </Link>
              </li>
              <li>
                <Link href="/properties/sinai-spaces" className="text-[13px] font-light text-white/60 transition-colors hover:text-[#9be15d]">
                  Sinai Spaces
                </Link>
              </li>
            </ul>
          </div>

          {/* Ownership */}
          <div>
            <h3 className="mb-5 text-[9px] font-bold uppercase tracking-[0.24em] text-white/35">
              Ownership
            </h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/#invest" className="text-[13px] font-light text-white/60 transition-colors hover:text-[#9be15d]">Live or Earn</Link></li>
              <li><Link href="/#diaspora" className="text-[13px] font-light text-white/60 transition-colors hover:text-[#9be15d]">Diaspora Desk</Link></li>
              <li>
                <a href={realtorUrl} target="_blank" rel="noopener noreferrer" className="text-[13px] font-light text-white/60 transition-colors hover:text-[#9be15d]">
                  Realtor Partnership
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-[9px] font-bold uppercase tracking-[0.24em] text-white/35">
              Company
            </h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/#about" className="text-[13px] font-light text-white/60 transition-colors hover:text-[#9be15d]">About Engrite</Link></li>
              <li><Link href="/#faq" className="text-[13px] font-light text-white/60 transition-colors hover:text-[#9be15d]">FAQ</Link></li>
              <li><Link href="/#contact" className="text-[13px] font-light text-white/60 transition-colors hover:text-[#9be15d]">Contact</Link></li>
              <li><Link href="/privacy" className="text-[13px] font-light text-white/60 transition-colors hover:text-[#9be15d]">Privacy Notice</Link></li>
              <li><Link href="/terms" className="text-[13px] font-light text-white/60 transition-colors hover:text-[#9be15d]">Website Terms</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#050c1d]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 py-5 text-center sm:flex-row sm:px-6 lg:px-10 sm:text-left">
          <p className="text-[11px] font-light text-white/45">
            {SETTINGS.footer.copyright} · {SETTINGS.contact.address}
          </p>
          <span className="font-serif text-[13px] italic text-white/45">
            {SETTINGS.company.tagline}
          </span>
        </div>
      </div>
    </footer>
  );
}
