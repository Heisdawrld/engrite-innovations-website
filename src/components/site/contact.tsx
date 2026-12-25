"use client";

import { useState } from "react";
import { ScrollReveal } from "./scroll-reveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/components/providers/language-provider";
import { Phone, Mail, MapPin } from "lucide-react";
import { BookingWidget } from "./booking-widget";
import { SETTINGS } from "@/lib/settings";

export function Contact() {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const primaryPhoneHref = `tel:${SETTINGS.contact.phonePrimary.replace(/[^\d+]/g, "")}`;
  const secondaryPhoneHref = `tel:${SETTINGS.contact.phoneSecondary.replace(/[^\d+]/g, "")}`;
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });

  const setField = (field: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    // Don't preventDefault — let the form submit natively to Netlify Forms.
    // We only set loading state for UX. The native POST goes through regardless.
    if (!form.firstName || !form.lastName || !form.email) {
      e.preventDefault();
      return;
    }
    setLoading(true);
  };

  return (
    <section id="contact" className="scroll-mt-[80px] bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <ScrollReveal>
            <div className="eyebrow text-[#1f7f39]">{t("contact.label")}</div>
            <h2 className="mt-4 font-serif text-[clamp(36px,4.4vw,56px)] font-normal leading-[1.08] tracking-[-0.03em] text-[#071128]">
              {t("contact.title1")}{" "}
              <em className="italic text-[#1f7f39]">{t("contact.title2")}</em>{" "}
              {t("contact.title3")}
            </h2>

            <div className="mt-9 flex flex-col gap-6">
              <div>
                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.22em] text-[#1f7f39]">
                  <MapPin className="h-3.5 w-3.5" />
                  {t("contact.address")}
                </div>
                <div className="mt-1.5 text-[15px] font-light text-[#071128]">
                  {SETTINGS.contact.address}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.22em] text-[#1f7f39]">
                  <Mail className="h-3.5 w-3.5" />
                  {t("contact.email")}
                </div>
                <a
                  href={`mailto:${SETTINGS.contact.email}`}
                  className="mt-1.5 block text-[15px] font-light text-[#071128] transition-colors hover:text-[#1f7f39]"
                >
                  {SETTINGS.contact.email}
                </a>
              </div>
              <div>
                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.22em] text-[#1f7f39]">
                  <Phone className="h-3.5 w-3.5" />
                  {t("contact.phone")}
                </div>
                <a
                  href={primaryPhoneHref}
                  className="mt-1.5 block text-[15px] font-light text-[#071128] transition-colors hover:text-[#1f7f39]"
                >
                  {SETTINGS.contact.phonePrimary}
                </a>
                <a
                  href={secondaryPhoneHref}
                  className="mt-0.5 block text-[13px] font-light text-[#596174] transition-colors hover:text-[#1f7f39]"
                >
                  {SETTINGS.contact.phoneSecondary}
                </a>
              </div>
            </div>

            <div className="mt-9">
              <BookingWidget />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <form
              method="POST"
              data-netlify="true"
              netlify-honeypot="botField"
              name="contact"
              action="/thank-you"
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 border border-[#071128]/10 bg-[#f7f7f2] p-6 sm:p-10"
              aria-label="Contact form"
            >
              {/* Honeypot — hidden from humans, bots will fill it */}
              <input type="text" name="botField" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              {/* form-name tells Netlify which form was submitted */}
              <input type="hidden" name="form-name" value="contact" />
              {/* Hidden input to serialize the Radix Select value (which doesn't render a native <select>) */}
              <input type="hidden" name="interest" value={form.interest} />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="first-name" className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#071128]">
                    {t("form.first")} *
                  </Label>
                  <Input
                    id="first-name"
                    name="firstName"
                    type="text"
                    required
                    autoComplete="given-name"
                    value={form.firstName}
                    onChange={(e) => setField("firstName", e.target.value)}
                    className="h-12 rounded-none border-[#071128]/15 bg-white focus:border-[#1f7f39]"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="last-name" className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#071128]">
                    {t("form.last")} *
                  </Label>
                  <Input
                    id="last-name"
                    name="lastName"
                    type="text"
                    required
                    autoComplete="family-name"
                    value={form.lastName}
                    onChange={(e) => setField("lastName", e.target.value)}
                    className="h-12 rounded-none border-[#071128]/15 bg-white focus:border-[#1f7f39]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#071128]">
                    {t("form.email")} *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setField("email", e.target.value)}
                    className="h-12 rounded-none border-[#071128]/15 bg-white focus:border-[#1f7f39]"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="phone" className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#071128]">
                    {t("form.phone")}
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => setField("phone", e.target.value)}
                    className="h-12 rounded-none border-[#071128]/15 bg-white focus:border-[#1f7f39]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="interest" className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#071128]">
                  {t("form.interest")}
                </Label>
                <Select value={form.interest} onValueChange={(v) => setField("interest", v)}>
                  <SelectTrigger id="interest" className="h-12 rounded-none border-[#071128]/15 bg-white focus:border-[#1f7f39]">
                    <SelectValue placeholder={t("form.interest")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="buying">Buying a Property</SelectItem>
                    <SelectItem value="investment">Investment / Live or Earn</SelectItem>
                    <SelectItem value="sinai-spaces">Sinai Spaces</SelectItem>
                    <SelectItem value="sinai-residence">Sinai Residence</SelectItem>
                    <SelectItem value="crest-residence">Crest Residence</SelectItem>
                    <SelectItem value="realtor">Realtor Partnership</SelectItem>
                    <SelectItem value="diaspora">Diaspora Investment</SelectItem>
                    <SelectItem value="general">General Enquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="message" className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#071128]">
                  {t("form.message")}
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setField("message", e.target.value)}
                  className="resize-none rounded-none border-[#071128]/15 bg-white focus:border-[#1f7f39]"
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="mt-2 h-12 w-full rounded-none bg-[#071128] px-8 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-[#1f7f39] disabled:opacity-50 sm:w-auto sm:self-start"
              >
                {loading ? "Sending…" : t("form.submit")}
              </Button>
              <p className="max-w-md text-[10px] leading-relaxed text-[#596174]">
                By submitting, you agree that Engrite may contact you about this
                enquiry. See our <a href="/privacy" className="underline underline-offset-2 hover:text-[#071128]">privacy notice</a>.
              </p>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
