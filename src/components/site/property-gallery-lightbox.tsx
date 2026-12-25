"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type {
  GalleryCategory,
  Property,
  PropertyGalleryItem,
} from "@/lib/properties";

type FilterValue = "all" | GalleryCategory;

export function PropertyGalleryLightbox({ property }: { property: Property }) {
  const items: PropertyGalleryItem[] = useMemo(() => {
    if (property.mediaGallery && property.mediaGallery.length > 0) {
      return property.mediaGallery;
    }
    return property.gallery.map((src, idx) => ({
      src,
      caption: `${property.name} — View 0${idx + 1}`,
      category: "exterior" as const,
    }));
  }, [property.gallery, property.mediaGallery, property.name]);

  const [filter, setFilter] = useState<FilterValue>("all");
  const [showAllGrid, setShowAllGrid] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tabs = useMemo(() => {
    const actualLabel =
      property.status === "completed" ? "Completed & Site" : "Site Captures";
    const candidates: Array<{ value: FilterValue; label: string; count: number }> = [
      { value: "all", label: "All Visuals", count: items.length },
      {
        value: "actual",
        label: actualLabel,
        count: items.filter((i) => i.category === "actual").length,
      },
      {
        value: "exterior",
        label: "Exterior",
        count: items.filter((i) => i.category === "exterior").length,
      },
      {
        value: "interior",
        label: "Interiors & Amenities",
        count: items.filter((i) => i.category === "interior").length,
      },
    ];
    return candidates.filter((c) => c.value === "all" || c.count > 0);
  }, [items, property.status]);

  const filteredItems = useMemo(
    () => (filter === "all" ? items : items.filter((i) => i.category === filter)),
    [filter, items],
  );

  const visibleItems = showAllGrid ? filteredItems : filteredItems.slice(0, 5);
  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filteredItems.length, lightboxIndex]);

  const categoryBadge = (item: PropertyGalleryItem) => {
    if (item.category === "actual") {
      return property.status === "completed" ? "Actual Capture" : "Site Photo";
    }
    if (item.category === "interior") return "Interior & Detail";
    return "Architectural View";
  };

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="eyebrow text-[#1f7f39]">Inside the development</div>
            <h2 className="mt-4 font-serif text-[clamp(34px,4.4vw,56px)] font-normal leading-[1.05] tracking-[-0.03em] text-[#071128]">
              Visual archive.
            </h2>
          </div>

          {tabs.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => {
                const active = filter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => {
                      setFilter(tab.value);
                      setShowAllGrid(false);
                      setLightboxIndex(null);
                    }}
                    className={`border px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors ${
                      active
                        ? "border-[#071128] bg-[#071128] text-white"
                        : "border-[#071128]/15 bg-[#f7f7f2] text-[#071128] hover:border-[#071128]/40"
                    }`}
                  >
                    {tab.label}{" "}
                    <span className={active ? "text-[#9be15d]" : "text-[#596174]"}>
                      ({tab.count})
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="grid auto-rows-[260px] gap-4 md:grid-cols-12 lg:auto-rows-[300px]">
          {visibleItems.map((item, index) => {
            const isLead = index === 0 && visibleItems.length >= 3;
            const colClass = isLead
              ? "md:col-span-7 md:row-span-2"
              : index === 1 || index === 2
                ? "md:col-span-5"
                : "md:col-span-6";

            return (
              <button
                key={`${item.src}-${index}`}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className={`group relative overflow-hidden bg-[#071128] text-left ${colClass}`}
              >
                <Image
                  src={item.src}
                  alt={item.caption}
                  fill
                  sizes={
                    isLead
                      ? "(min-width: 768px) 58vw, 100vw"
                      : "(min-width: 768px) 45vw, 100vw"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071128]/80 via-transparent to-[#071128]/25 opacity-90 transition-opacity group-hover:opacity-100" />

                <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 border border-white/15 bg-[#071128]/70 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                    {item.category === "actual" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#9be15d]" />
                    )}
                    {categoryBadge(item)}
                    {item.date ? ` · ${item.date}` : ""}
                  </span>
                  {item.isPlaceholder && (
                    <span className="border border-[#9be15d]/40 bg-[#071128]/80 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.16em] text-[#9be15d]">
                      Placeholder Slot
                    </span>
                  )}
                </div>

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                  <p className="line-clamp-2 text-xs font-light leading-relaxed text-white/90 sm:text-[13px]">
                    {item.caption}
                  </p>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/20 bg-[#071128]/60 text-white transition-colors group-hover:border-[#9be15d] group-hover:text-[#9be15d]">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {filteredItems.length > 5 && (
          <div className="mt-6 flex items-center justify-between border-t border-[#071128]/10 pt-5">
            <span className="text-xs text-[#596174]">
              Showing {visibleItems.length} of {filteredItems.length} visuals
            </span>
            <button
              type="button"
              onClick={() => setShowAllGrid((prev) => !prev)}
              className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#071128] underline decoration-[#071128]/30 underline-offset-4 hover:text-[#1f7f39]"
            >
              {showAllGrid ? "Collapse grid" : `Show all ${filteredItems.length} photos`}
            </button>
          </div>
        )}
      </div>

      <Dialog
        open={lightboxIndex !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxIndex(null);
        }}
      >
        <DialogContent className="max-w-5xl border border-white/10 bg-[#071128] p-0 text-white shadow-2xl [&>button]:hidden">
          <DialogHeader className="sr-only">
            <DialogTitle>{property.name} photo viewer</DialogTitle>
            <DialogDescription>
              Full-size visual archive for {property.name}
            </DialogDescription>
          </DialogHeader>

          {activeItem && lightboxIndex !== null && (
            <div className="flex flex-col">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em]">
                  <span className="text-[#9be15d]">
                    {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                    {String(filteredItems.length).padStart(2, "0")}
                  </span>
                  <span className="text-white/40">·</span>
                  <span className="text-white/80">{categoryBadge(activeItem)}</span>
                  {activeItem.date && (
                    <>
                      <span className="text-white/40">·</span>
                      <span className="text-white/60">{activeItem.date}</span>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="flex h-8 w-8 items-center justify-center border border-white/15 text-white/75 transition-colors hover:border-white hover:text-white"
                  aria-label="Close photo viewer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-black/50">
                <Image
                  src={activeItem.src}
                  alt={activeItem.caption}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredItems.length) %
                            filteredItems.length,
                        )
                      }
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-[#071128]/75 text-white transition-colors hover:border-[#9be15d] hover:text-[#9be15d]"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                      }
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-[#071128]/75 text-white transition-colors hover:border-[#9be15d] hover:text-[#9be15d]"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-2 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center">
                <p className="text-sm font-light text-white/85">{activeItem.caption}</p>
                {activeItem.isPlaceholder && (
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#9be15d]">
                    Placeholder image — swap via /admin/
                  </span>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
