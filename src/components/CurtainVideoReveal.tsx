"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { CurtainWaveEdges, CurtainCaptionOverlay } from "./CurtainWaveEdges";

function isVideoMediaUrl(url?: string): boolean {
  if (!url) return false;
  if (/\.(webp|jpg|jpeg|png|avif|gif)(\?|$)/i.test(url)) return false;
  return /\.(mp4|webm|mov|m4v)(\?|$)/i.test(url) || url.includes("/video/");
}

interface CurtainVideoRevealProps {
  slot?: 1 | 2;
  videoSrc?: string;
  heightClass?: string;
  tag?: string;
  quote?: string;
  subQuote?: string;
  portalZIndex?: number;
  isFullCover?: boolean;
}

export default function CurtainVideoReveal({
  slot = 1,
  videoSrc = "/video/video-1.mp4",
  heightClass = "h-[64vh] sm:h-[76vh] lg:h-[86vh]",
  tag,
  quote,
  subQuote,
  portalZIndex = 2,
  isFullCover = false,
}: CurtainVideoRevealProps) {
  const content = useWebsiteContent();
  const about = content?.about;
  const effectiveSrc =
    slot === 2
      ? about?.curtainVideo2 || videoSrc
      : about?.curtainVideo1 || videoSrc;
  const effectiveTag =
    slot === 2 ? about?.curtain3Tag || tag : about?.curtain1Tag || tag;
  const effectiveQuote =
    slot === 2 ? about?.curtain3Quote || quote : about?.curtain1Quote || quote;
  const effectiveSubQuote =
    slot === 2
      ? about?.curtain3SubQuote || subQuote
      : about?.curtain1SubQuote || subQuote;
  const isVideo = isVideoMediaUrl(effectiveSrc);

  const [mounted, setMounted] = useState(false);
  const [shouldPreloadPortal, setShouldPreloadPortal] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const spacerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useHydratedReducedMotion();

  const { scrollYProgress } = useScroll({
    target: spacerRef,
    offset: ["start end", "end start"],
  });

  const videoScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.03, 1.0]);
  const videoY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Preload portal ahead of scroll and activate early so transition stays seamless
  useEffect(() => {
    const el = spacerRef.current;
    if (!el || !mounted || shouldReduceMotion) return;

    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldPreloadPortal(true);
          nearObserver.disconnect();
        }
      },
      { rootMargin: "1200px 0px", threshold: 0 }
    );

    const activeObserver = new IntersectionObserver(
      ([entry]) => {
        const active = entry.isIntersecting;
        setIsActive(active);
        if (videoRef.current) {
          if (active) {
            videoRef.current.play().catch(() => {});
          } else {
            videoRef.current.pause();
          }
        }
      },
      { rootMargin: "320px 0px", threshold: 0 }
    );

    nearObserver.observe(el);
    activeObserver.observe(el);
    return () => {
      nearObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [mounted, shouldReduceMotion]);

  if (isFullCover) {
    return (
      <div
        ref={spacerRef}
        className={`relative w-full ${heightClass} min-h-[380px] overflow-hidden bg-[#183D2B]`}
      >
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay={!shouldReduceMotion}
          loop
          muted
          playsInline
          aria-hidden="true"
          preload="none"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#183D2B]/30 via-transparent to-[#183D2B]/40 pointer-events-none" />
      </div>
    );
  }

  const showParallaxPortal = !shouldReduceMotion && mounted && shouldPreloadPortal && isActive;

  const fixedVideoPortal =
    !shouldReduceMotion && mounted && shouldPreloadPortal && typeof document !== "undefined"
      ? createPortal(
          <div
            className={`fixed inset-0 w-full h-[100dvh] pointer-events-none transition-opacity duration-300 ease-out overflow-hidden bg-[#183D2B] ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
            style={{
              zIndex: isActive ? portalZIndex : -50,
              transform: "translateZ(0)",
              willChange: "opacity",
            }}
            aria-hidden="true"
          >
            <motion.div
              style={{ scale: videoScale, y: videoY, willChange: "transform" }}
              className="w-full h-full"
            >
              {isVideo ? (
                <video
                  ref={videoRef}
                  src={effectiveSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-hidden="true"
                  preload="metadata"
                  className="w-full h-full object-cover brightness-[1.12] contrast-[1.03] saturate-[1.05]"
                />
              ) : (
                <div className="relative w-full h-full">
                  <Image
                    src={effectiveSrc}
                    alt={effectiveQuote || "Kerala & South India"}
                    fill
                    sizes="100vw"
                    quality={75}
                    className="object-cover select-none brightness-[1.12] contrast-[1.03] saturate-[1.05]"
                  />
                </div>
              )}
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#183D2B]/15 pointer-events-none" />
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {fixedVideoPortal}
      <div
        ref={spacerRef}
        className={`relative z-[25] w-full ${heightClass} ${
          showParallaxPortal ? "" : "bg-[#183D2B]"
        } pointer-events-none select-none overflow-hidden`}
        aria-hidden="true"
      >
        {!showParallaxPortal && (
          <div className="absolute inset-0 z-0 overflow-hidden">
            <Image
              src={isVideo ? "/video/video-1-poster.webp" : effectiveSrc}
              alt={effectiveQuote || "Kerala & South India"}
              fill
              sizes="100vw"
              quality={75}
              className="object-cover brightness-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#183D2B]/30" />
          </div>
        )}
        <CurtainCaptionOverlay
          tag={effectiveTag}
          quote={effectiveQuote}
          subQuote={effectiveSubQuote}
          scrollYProgress={scrollYProgress}
        />
        <CurtainWaveEdges />
      </div>
    </>
  );
}
