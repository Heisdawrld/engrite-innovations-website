"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Instagram,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Property } from "@/lib/properties";
import { SETTINGS } from "@/lib/settings";

export function PropertyProgressShowcase({ property }: { property: Property }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);

  const handover = property.handoverMedia;
  const milestones = property.milestones ?? [];

  if (!handover && milestones.length === 0) return null;

  const isCompleted = property.status === "completed";

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  return (
    <section
      id="handover-log"
      className="scroll-mt-20 border-b border-white/10 bg-[#071128] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-[400px_1fr] lg:gap-20">
          {/* Left: 9:16 Vertical Reel / Site Media Frame */}
          {handover && (
            <div className="mx-auto w-full max-w-[360px] lg:mx-0">
              <div className="border border-white/12 bg-white/[0.03] p-3">
                <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#050c1d]">
                  {handover.videoSrc ? (
                    <video
                      ref={videoRef}
                      src={handover.videoSrc}
                      poster={handover.posterSrc ?? property.image}
                      autoPlay
                      loop
                      muted={muted}
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Image
                      src={handover.posterSrc ?? property.image}
                      alt={handover.title}
                      fill
                      sizes="360px"
                      className="object-cover"
                    />
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071128]/90 via-transparent to-[#071128]/40" />

                  <div className="absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 border border-white/15 bg-[#071128]/75 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.18em] text-[#9be15d] backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#9be15d]" />
                      {handover.eyebrow ?? (isCompleted ? "Handover Film" : "Site Reel")}
                    </span>
                    {handover.isPlaceholder && (
                      <span className="border border-[#9be15d]/40 bg-[#071128]/85 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.14em] text-white/80">
                        Sample Reel
                      </span>
                    )}
                  </div>

                  {handover.videoSrc && (
                    <div className="absolute right-3 bottom-3 z-10 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={toggleMute}
                        className="flex h-9 items-center gap-1.5 border border-white/20 bg-[#071128]/80 px-2.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-colors hover:border-[#9be15d] hover:text-[#9be15d]"
                        aria-label={muted ? "Unmute video" : "Mute video"}
                      >
                        {muted ? (
                          <>
                            <VolumeX className="h-3.5 w-3.5 text-[#9be15d]" />
                            <span>Sound</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5 text-[#9be15d]" />
                            <span>On</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="flex h-9 w-9 items-center justify-center border border-white/20 bg-[#071128]/80 text-white backdrop-blur-sm transition-colors hover:border-[#9be15d] hover:text-[#9be15d]"
                        aria-label={playing ? "Pause video" : "Play video"}
                      >
                        {playing ? (
                          <Pause className="h-3.5 w-3.5" />
                        ) : (
                          <Play className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 pr-32">
                    {handover.date && (
                      <div className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9be15d]">
                        {handover.date}
                      </div>
                    )}
                    <div className="mt-1 font-serif text-xl leading-snug text-white">
                      {handover.title}
                    </div>
                  </div>
                </div>

                <div className="px-1 pt-4 pb-1">
                  <p className="text-xs font-light leading-relaxed text-white/65">
                    {handover.summary}
                  </p>

                  <a
                    href={handover.instagramUrl || SETTINGS.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#9be15d] transition-colors hover:text-white"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Instagram className="h-3.5 w-3.5" />
                      {isCompleted
                        ? "View handover post on Instagram"
                        : "Watch site reel on Instagram"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Right: Milestone & Delivery Timeline */}
          <div>
            <div className="eyebrow text-[#9be15d]">
              {isCompleted ? "Delivery & handover record" : "Site progress log"}
            </div>
            <h2 className="mt-4 max-w-2xl font-serif text-[clamp(34px,4.2vw,54px)] font-normal leading-[1.06] tracking-[-0.03em] text-white">
              {isCompleted ? (
                <>
                  Built, finished, and{" "}
                  <em className="italic text-[#9be15d]">handed over.</em>
                </>
              ) : (
                <>
                  Documented progress,{" "}
                  <em className="italic text-[#9be15d]">stage by stage.</em>
                </>
              )}
            </h2>
            <p className="mt-4 max-w-xl text-sm font-light leading-[1.85] text-white/60 sm:text-[15px]">
              {isCompleted
                ? `${property.name} has completed construction and entered handover. Review key delivery milestones below or schedule a private physical walkthrough.`
                : `Track verified site milestones at ${property.name}. Dated site captures are added as each engineering stage is signed off.`}
            </p>

            {milestones.length > 0 && (
              <ol className="mt-10 divide-y divide-white/10 border-y border-white/10">
                {milestones.map((m, idx) => {
                  const isDone = m.status === "completed";
                  const isActive = m.status === "active";

                  return (
                    <li
                      key={`${m.stage}-${idx}`}
                      className="grid gap-4 py-6 sm:grid-cols-[44px_1fr]"
                    >
                      <div className="flex items-start pt-0.5">
                        <span
                          className={`flex h-8 w-8 items-center justify-center border text-[10px] font-bold ${
                            isDone
                              ? "border-[#9be15d] bg-[#9be15d] text-[#071128]"
                              : isActive
                                ? "border-[#9be15d] text-[#9be15d]"
                                : "border-white/20 text-white/35"
                          }`}
                        >
                          {isDone ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            String(idx + 1).padStart(2, "0")
                          )}
                        </span>
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-serif text-xl text-white sm:text-2xl">
                            {m.stage}
                          </h3>
                          <div className="flex items-center gap-2">
                            {isActive && (
                              <span className="border border-[#9be15d]/40 bg-[#9be15d]/10 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#9be15d]">
                                Current Stage
                              </span>
                            )}
                            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
                              {m.date}
                            </span>
                          </div>
                        </div>

                        <p className="mt-2 max-w-2xl text-[13px] font-light leading-[1.75] text-white/60 sm:text-sm">
                          {m.summary}
                        </p>

                        {m.photos && m.photos.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2.5">
                            {m.photos.map((photo, pIdx) => (
                              <button
                                key={`${photo}-${pIdx}`}
                                type="button"
                                onClick={() => setPreviewPhoto(photo)}
                                className="group relative h-20 w-28 overflow-hidden border border-white/15 bg-black/40 transition-colors hover:border-[#9be15d]"
                                aria-label={`View ${m.stage} capture ${pIdx + 1}`}
                              >
                                <Image
                                  src={photo}
                                  alt={`${m.stage} photo ${pIdx + 1}`}
                                  fill
                                  sizes="120px"
                                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </div>
      </div>

      <Dialog
        open={previewPhoto !== null}
        onOpenChange={(open) => {
          if (!open) setPreviewPhoto(null);
        }}
      >
        <DialogContent className="max-w-4xl border border-white/10 bg-[#071128] p-0 text-white [&>button]:hidden">
          <DialogHeader className="sr-only">
            <DialogTitle>Site milestone photo</DialogTitle>
            <DialogDescription>Enlarged milestone capture</DialogDescription>
          </DialogHeader>
          {previewPhoto && (
            <div>
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9be15d]">
                  Site Milestone Capture
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewPhoto(null)}
                  className="flex h-8 w-8 items-center justify-center border border-white/15 text-white/75 hover:border-white hover:text-white"
                  aria-label="Close preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative aspect-[16/10] w-full bg-black/60">
                <Image
                  src={previewPhoto}
                  alt="Site milestone capture"
                  fill
                  sizes="85vw"
                  className="object-contain"
                />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
