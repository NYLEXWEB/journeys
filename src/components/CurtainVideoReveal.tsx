"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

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
  videoSrc = "/video/video-1.mp4",
  heightClass = "h-[48vh] sm:h-[58vh] lg:h-[64vh]",
  portalZIndex = 2,
  isFullCover = false,
}: CurtainVideoRevealProps) {
  const [mounted, setMounted] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const spacerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: spacerRef,
    offset: ["start end", "end start"],
  });

  const videoScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.03, 1.0]);
  const videoY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const irisClip = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [
      "inset(8% 5% 8% 5% round 24px)",
      "inset(0% 0% 0% 0% round 0px)",
      "inset(0% 0% 0% 0% round 0px)",
      "inset(6% 4% 6% 4% round 20px)",
    ]
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!spacerRef.current) return;

    const observer = new IntersectionObserver(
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
      {
        rootMargin: "0px",
        threshold: 0,
      }
    );

    observer.observe(spacerRef.current);
    return () => observer.disconnect();
  }, [mounted]);

  if (isFullCover) {
    return (
      <div
        ref={spacerRef}
        className={`relative w-full ${heightClass} min-h-[380px] overflow-hidden bg-[#183D2B]`}
      >
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#183D2B]/30 via-transparent to-[#183D2B]/40 pointer-events-none" />
      </div>
    );
  }

  const fixedVideoPortal =
    mounted && typeof document !== "undefined"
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
              style={shouldReduceMotion ? undefined : { clipPath: irisClip }}
              className="w-full h-full overflow-hidden"
            >
              <motion.video
                ref={videoRef}
                src={videoSrc}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                style={
                  shouldReduceMotion
                    ? undefined
                    : { scale: videoScale, y: videoY, willChange: "transform" }
                }
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-b from-[#183D2B]/25 via-transparent to-[#183D2B]/35 pointer-events-none" />
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {fixedVideoPortal}
      <div
        ref={spacerRef}
        className={`relative w-full ${heightClass} bg-[#183D2B]/10 pointer-events-none`}
        aria-hidden="true"
      />
    </>
  );
}
