"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { CurtainWaveEdges, CurtainCaptionOverlay } from "./CurtainWaveEdges";

interface CurtainImageRevealProps {
  imageSrc?: string;
  alt?: string;
  heightClass?: string;
  tag?: string;
  quote?: string;
  subQuote?: string;
  portalZIndex?: number;
}

export default function CurtainImageReveal({
  imageSrc = "/images/generated/hero-kerala.webp",
  alt = "Misty Western Ghats and Waterways of Kerala",
  heightClass = "h-[60vh] sm:h-[72vh] lg:h-[82vh]",
  tag,
  quote,
  subQuote,
  portalZIndex = 2,
}: CurtainImageRevealProps) {
  const content = useWebsiteContent();
  const about = content?.about;
  const effectiveImageSrc = about?.curtainImage || imageSrc;
  const effectiveTag = about?.curtain2Tag || tag;
  const effectiveQuote = about?.curtain2Quote || quote;
  const effectiveSubQuote = about?.curtain2SubQuote || subQuote;
  const isVideo =
    /\.(mp4|webm|mov|m4v)(\?|$)/i.test(effectiveImageSrc) ||
    (effectiveImageSrc.includes("/video/") &&
      !/\.(webp|jpg|jpeg|png|avif)(\?|$)/i.test(effectiveImageSrc));

  const [mounted, setMounted] = useState(false);
  const [shouldPreloadPortal, setShouldPreloadPortal] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const spacerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: spacerRef,
    offset: ["start end", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.04, 1.0]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lazy-mount portal only when user scrolls within 500px so initial load fetches 0 bytes
  useEffect(() => {
    const el = spacerRef.current;
    if (!el || !mounted) return;

    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldPreloadPortal(true);
          nearObserver.disconnect();
        }
      },
      { rootMargin: "500px 0px", threshold: 0 }
    );

    const activeObserver = new IntersectionObserver(
      ([entry]) => {
        setIsActive(entry.isIntersecting);
      },
      { rootMargin: "0px", threshold: 0 }
    );

    nearObserver.observe(el);
    activeObserver.observe(el);
    return () => {
      nearObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [mounted]);

  const fixedImagePortal =
    mounted && shouldPreloadPortal && typeof document !== "undefined"
      ? createPortal(
          <div
            className={`fixed inset-0 w-full h-[100dvh] pointer-events-none overflow-hidden transition-opacity duration-300 ease-out bg-[#183D2B] ${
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
              style={
                shouldReduceMotion
                  ? undefined
                  : { scale: mediaScale, y: mediaY, willChange: "transform" }
              }
              className="relative w-full h-full"
            >
              {isVideo ? (
                <video
                  src={effectiveImageSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-hidden="true"
                  preload="metadata"
                  className="w-full h-full object-cover brightness-[1.12] contrast-[1.03] saturate-[1.05]"
                />
              ) : (
                <Image
                  src={effectiveImageSrc}
                  alt={alt}
                  fill
                  sizes="100vw"
                  quality={75}
                  className="object-cover select-none brightness-[1.12] contrast-[1.03] saturate-[1.05]"
                />
              )}
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#183D2B]/15 pointer-events-none" />
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {fixedImagePortal}
      <div
        ref={spacerRef}
        className={`relative z-[25] w-full ${heightClass} pointer-events-none select-none overflow-x-clip`}
        aria-hidden="true"
      >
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
