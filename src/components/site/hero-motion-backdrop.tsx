"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const SCENES = [
  {
    label: "Rooftop aerial",
    src: "/video/crest-rooftop-aerial.mp4",
  },
  {
    label: "Sunset lounge",
    src: "/video/crest-sunset-lounge.mp4",
  },
  {
    label: "Private pool",
    src: "/video/crest-pool.mp4",
  },
] as const;

export function HeroMotionBackdrop() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeScene, setActiveScene] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      setReducedMotion(media.matches);
      if (media.matches) setPlaying(false);
    };

    syncPreference();
    media.addEventListener("change", syncPreference);
    return () => media.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    if (playing) {
      void video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }, [activeScene, playing, ready, reducedMotion]);

  const advanceScene = () => {
    if (!playing) return;
    setReady(false);
    setActiveScene((current) => (current + 1) % SCENES.length);
  };

  return (
    <div className="absolute inset-0 overflow-hidden">
      <Image
        src="/img/crest-residence-cover-v2.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {!reducedMotion && (
        <video
          key={SCENES[activeScene].src}
          ref={videoRef}
          src={SCENES[activeScene].src}
          poster="/img/crest-residence-cover-v2.webp"
          muted
          autoPlay={playing}
          playsInline
          preload={activeScene === 0 ? "auto" : "metadata"}
          onCanPlay={() => setReady(true)}
          onEnded={advanceScene}
          className={`hero-motion-video absolute inset-0 h-full w-full object-cover object-center ${
            ready ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden="true"
        />
      )}

      {!reducedMotion && (
        <button
          type="button"
          onClick={() => setPlaying((current) => !current)}
          className="absolute bottom-6 right-4 z-20 flex h-9 w-9 items-center justify-center border border-white/15 bg-[#071128]/50 text-white/70 backdrop-blur-sm transition-colors hover:border-white/40 hover:text-white sm:bottom-8 sm:right-6 lg:right-10"
          aria-label={playing ? "Pause background film" : "Play background film"}
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      )}
    </div>
  );
}
