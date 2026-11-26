"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./SignatureReels.module.css";

type Reel = {
  id: string;
  label: string;
  number: string;
  instagramEmbed: string;
  // Optional direct HTTPS video URL (e.g. Six7's approved video CDN).
  // Leave blank to show Instagram's own embedded player instead.
  videoSrc: string;
  poster?: string;
};

const reels: Reel[] = [
  {
    id: "DaqSMV_Iq1x",
    number: "01",
    label: "THE SIX7 EXPERIENCE",
    instagramEmbed: "https://www.instagram.com/reel/DaqSMV_Iq1x/embed/",
    videoSrc: "",
  },
  {
    id: "DdChy67qfOF",
    number: "02",
    label: "SIX7 IN MOTION",
    instagramEmbed: "https://www.instagram.com/reel/DdChy67qfOF/embed/",
    videoSrc: "",
  },
];

function ReelPlayer({ reel, expanded = false }: { reel: Reel; expanded?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !reel.videoSrc || expanded) return;

    // Play only while the preview is visible, always muted for browser autoplay policy.
    video.muted = true;
    if (!("IntersectionObserver" in window)) {
      void video.play().catch(() => undefined);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [reel.videoSrc, expanded]);

  if (reel.videoSrc) {
    return (
      <video
        ref={videoRef}
        className={styles.media}
        src={reel.videoSrc}
        poster={reel.poster}
        muted
        playsInline
        loop={!expanded}
        controls={expanded}
        autoPlay={expanded}
        preload="metadata"
        aria-label={`Six7 video ${reel.number}`}
      />
    );
  }

  return (
    <iframe
      className={styles.media}
      src={reel.instagramEmbed}
      title={`Six7 Instagram Reel ${reel.number}`}
      loading={expanded ? "eager" : "lazy"}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}

export default function SignatureReels() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const activeReel = reels.find((reel) => reel.id === activeId);

  useEffect(() => {
    if (!activeId) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
      if (event.key === "Tab") {
        // One focusable control outside of Instagram's own embedded player.
        // The player has its own keyboard controls in the frame.
        const close = closeRef.current;
        if (close && document.activeElement === close && event.shiftKey) {
          event.preventDefault();
          close.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
      openerRef.current?.focus();
    };
  }, [activeId]);

  return (
    <div className={styles.area} aria-label="Six7 på film">
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>THIS IS SIX7 / WATCH THE MOMENT</p>
          <h3 className={styles.headingTitle}>Känn känslan.</h3>
        </div>
        <span className={styles.headingIndex}>01 — 02</span>
      </div>

      <div className={styles.grid}>
        {reels.map((reel) => (
          <div className={styles.card} key={reel.id}>
            <div className={styles.cardTop}>
              <span>{reel.label}</span>
              <span>{reel.number} / 02</span>
            </div>
            <div className={styles.frame}>
              {activeId === reel.id ? (
                <div className={styles.expandedPlaceholder} aria-hidden="true">
                  <span>67</span>
                </div>
              ) : (
                <ReelPlayer reel={reel} />
              )}
            </div>
            <button
              type="button"
              className={styles.expand}
              aria-label={`Förstora Six7 video ${reel.number} på sidan`}
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setActiveId(reel.id);
              }}
            >
              <span>FÖRSTORA VIDEO</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5" />
              </svg>
            </button>
          </div>
        ))}
      </div>
      <p className={styles.swipeNote}>SVEP FÖR ATT SE MER <span aria-hidden="true">→</span></p>

      {activeReel && typeof document !== "undefined" && createPortal(
        <div
          className={styles.overlay}
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveId(null);
          }}
        >
          <div className={styles.dialog} role="dialog" aria-modal="true" aria-label={`Six7 video ${activeReel.number}`}>
            <div className={styles.dialogHeader}>
              <span>SIX7 / VIDEO {activeReel.number}</span>
              <button ref={closeRef} className={styles.close} type="button" onClick={() => setActiveId(null)} aria-label="Stäng videon">
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className={styles.dialogFrame}>
              <ReelPlayer reel={activeReel} expanded />
            </div>
          </div>
        </div>, document.body,
      )}
    </div>
  );
}
