import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, MapPin, Play } from "lucide-react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";
import { PropertyGalleryLightbox } from "@/components/site/property-gallery-lightbox";
import { PropertyProgressShowcase } from "@/components/site/property-progress-showcase";
import { PropertyVirtualTourSection } from "@/components/site/property-virtual-tour-section";
import { PROPERTIES, getProperty } from "@/lib/properties";
import { SETTINGS } from "@/lib/settings";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROPERTIES.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getProperty(slug);
  if (!property) return {};

  return {
    title: `${property.name} — ${property.location}`,
    description: property.shortDesc,
    alternates: {
      canonical: `https://engriteinnovations.com/properties/${property.slug}`,
    },
    openGraph: {
      title: `${property.name} | Engrite Innovations`,
      description: property.shortDesc,
      url: `https://engriteinnovations.com/properties/${property.slug}`,
      images: [{ url: property.image, alt: `${property.name} in ${property.location}` }],
    },
  };
}

function formatNaira(value: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getProperty(slug);
  if (!property) notFound();

  const whatsAppMessage = encodeURIComponent(
    `Hi Engrite, I would like the current offer document for ${property.name}.`,
  );
  const hasProgressOrHandover = Boolean(
    property.handoverMedia || (property.milestones && property.milestones.length > 0),
  );

  return (
    <>
      <Navbar />
      <main className="bg-[#f7f7f2]">
        <section className="relative isolate flex min-h-[720px] items-end overflow-hidden bg-[#071128] pb-16 pt-28 text-white sm:pb-20 lg:min-h-[800px]">
          <Image
            src={property.image}
            alt={`${property.name} — ${property.tagline}`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071128] via-[#071128]/50 to-[#071128]/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071128]/92 via-[#071128]/45 to-transparent" />

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <Link
              href="/#projects"
              className="mb-10 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.22em] text-white/70 transition-colors hover:text-[#9be15d]"
            >
              <ArrowLeft className="h-4 w-4" />
              All developments
            </Link>
            <div className="grid items-end gap-10 lg:grid-cols-[1fr_360px]">
              <div>
                <div className="eyebrow text-[#9be15d]">{property.statusLabel}</div>
                <h1 className="mt-4 max-w-[900px] font-serif text-[clamp(48px,7.5vw,108px)] font-normal leading-[0.9] tracking-[-0.04em]">
                  {property.name}
                </h1>
                <p className="mt-6 max-w-[620px] text-base font-light leading-[1.8] text-white/75">
                  {property.tagline}
                </p>
              </div>
              <div className="border border-white/15 bg-[#071128]/75 p-6 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs text-white/70">
                  <MapPin className="h-4 w-4 text-[#9be15d]" />
                  {property.location}
                </div>
                <div className="mt-5 border-t border-white/12 pt-5">
                  <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">
                    Starting from
                  </div>
                  <div className="mt-1.5 font-serif text-3xl text-[#9be15d] sm:text-4xl">
                    {formatNaira(property.startingPrice)}
                  </div>
                </div>
                <a
                  href={`https://wa.me/${SETTINGS.contact.whatsappNumber}?text=${whatsAppMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex min-h-12 items-center justify-between bg-[#9be15d] px-5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#071128] transition-colors hover:bg-white"
                >
                  Request offer document
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                {hasProgressOrHandover && (
                  <a
                    href="#handover-log"
                    className="mt-2.5 flex min-h-12 items-center justify-between border border-white/20 px-5 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-[#9be15d] hover:text-[#9be15d]"
                  >
                    <span>
                      {property.status === "completed"
                        ? "Watch handover & log"
                        : "View site progress log"}
                    </span>
                    <Play className="h-3.5 w-3.5 text-[#9be15d]" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-10">
            <div>
              <div className="eyebrow text-[#1f7f39]">The residence</div>
              <h2 className="mt-4 max-w-[740px] font-serif text-[clamp(36px,4.6vw,62px)] leading-[1.02] tracking-[-0.03em] text-[#071128]">
                Designed for the life you are building.
              </h2>
              <p className="mt-6 max-w-[740px] text-[15px] font-light leading-[1.9] text-[#596174]">
                {property.description}
              </p>

              <div className="mt-10 grid gap-px border border-[#071128]/10 bg-[#071128]/10 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex min-h-14 items-center gap-3 bg-white px-5 text-sm text-[#071128]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#1f7f39]" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <aside className="bg-[#071128] p-6 text-white sm:p-8">
              <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#9be15d]">
                Development brief
              </div>
              <dl className="mt-6 divide-y divide-white/10">
                <div className="py-4">
                  <dt className="text-[9px] uppercase tracking-[0.18em] text-white/40">Location</dt>
                  <dd className="mt-1.5 text-sm">{property.location}</dd>
                </div>
                <div className="py-4">
                  <dt className="text-[9px] uppercase tracking-[0.18em] text-white/40">Status</dt>
                  <dd className="mt-1.5 text-sm">{property.completionDate}</dd>
                </div>
                <div className="py-4">
                  <dt className="text-[9px] uppercase tracking-[0.18em] text-white/40">Typologies</dt>
                  <dd className="mt-1.5 text-sm">{property.units.map((unit) => unit.size).join(" · ")}</dd>
                </div>
                <div className="py-4">
                  <dt className="text-[9px] uppercase tracking-[0.18em] text-white/40">Ownership model</dt>
                  <dd className="mt-1.5 text-sm">Live or Earn options available</dd>
                </div>
              </dl>
              <p className="mt-6 text-[10px] leading-relaxed text-white/45">
                Availability, yields, delivery dates and transaction terms are
                subject to the current offer documents and executed agreements.
              </p>
            </aside>
          </div>
        </section>

        <PropertyGalleryLightbox property={property} />

        <PropertyProgressShowcase property={property} />

        {property.matterportUrl && (
          <PropertyVirtualTourSection slug={property.slug} />
        )}

        <section className="bg-[#0a1733] py-20 text-white sm:py-24 lg:py-28">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-[340px_1fr]">
              <div>
                <div className="eyebrow text-[#9be15d]">Units & pricing</div>
                <h2 className="mt-4 font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                  Find your fit.
                </h2>
                <p className="mt-4 text-sm font-light leading-[1.8] text-white/60">
                  Request the latest availability sheet before reserving a unit.
                </p>
              </div>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {property.units.map((unit) => (
                  <div
                    key={unit.name}
                    className="grid gap-4 py-6 sm:grid-cols-[1fr_140px_190px] sm:items-center"
                  >
                    <div>
                      <div className="font-serif text-xl">{unit.name}</div>
                      <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/45">
                        {unit.features.join(" · ")}
                      </div>
                    </div>
                    <div className="text-sm text-white/60">{unit.size}</div>
                    <div className="font-serif text-2xl text-[#9be15d]">
                      {formatNaira(unit.price)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[#f7f7f2] py-18 text-[#071128] sm:py-22">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-10">
            <div>
              <div className="eyebrow text-[#1f7f39]">Private consultation</div>
              <h2 className="mt-3 max-w-2xl font-serif text-[clamp(32px,4.2vw,54px)] leading-[1.02] tracking-[-0.03em]">
                See whether {property.name} fits your next move.
              </h2>
            </div>
            <a
              href={`https://wa.me/${SETTINGS.contact.whatsappNumber}?text=${whatsAppMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-13 flex-shrink-0 items-center gap-3 bg-[#071128] px-7 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#1f7f39]"
            >
              Speak with Engrite
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
