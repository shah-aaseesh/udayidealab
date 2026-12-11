"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// The video only loads on larger screens with a normal connection. Phones, data-saver mode and slow
// connections keep the poster image, which saves visitors data and saves CDN bandwidth.
const WIDE = "(min-width: 761px)";
function subscribe(onChange: () => void) {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
function shouldLoadVideo() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const slow = conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "");
  return window.matchMedia(WIDE).matches && !slow;
}

export default function HeroVideo({
  src = "/hero.mp4",
  poster = "/work/karkhana-documentary.webp",
}: {
  src?: string;
  poster?: string;
  videoId?: string;
  start?: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // false while pre-rendering (no window), then decided in the browser
  const load = useSyncExternalStore(subscribe, shouldLoadVideo, () => false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !load) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      if (reducedMotion.matches) video.pause();
      else void video.play().catch(() => {});
    };
    syncMotion();
    reducedMotion.addEventListener("change", syncMotion);
    return () => reducedMotion.removeEventListener("change", syncMotion);
  }, [load]);

  const toggle = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      void videoRef.current.play().catch(() => {});
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        className="hero__video-local"
        src={load ? src : undefined}
        poster={poster}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      {load && (
      <button
        type="button"
        className="hero__pause"
        onClick={toggle}
        aria-label={playing ? "Pause background video" : "Play background video"}
      >
        {playing ? "II" : "▶"}
      </button>
      )}
    </>
  );
}
