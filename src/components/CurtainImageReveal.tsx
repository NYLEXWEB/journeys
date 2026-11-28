"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";

interface CurtainImageRevealProps {
  imageSrc?: string;
  alt?: string;
  heightClass?: string;
  portalZIndex?: number;
}

export default function CurtainImageReveal({
  imageSrc = "/images/generated/hero-kerala.webp",
  alt = "Misty Western Ghats and Waterways of Kerala",
  heightClass = "h-[48vh] sm:h-[58vh] lg:h-[64vh]",
  portalZIndex = 2,
}: CurtainImageRevealProps) {
  const content = useWebsiteContent();
  const effectiveImageSrc = content?.about?.curtainImage || imageSrc;

  const [mounted, setMounted] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const spacerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: spacerRef,
    offset: ["start end", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.04, 1.0]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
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
        setIsActive(entry.isIntersecting);
      },
      {
        rootMargin: "0px",
        threshold: 0,
      }
    );

    observer.observe(spacerRef.current);
    return () => observer.disconnect();
  }, [mounted]);

  const fixedImagePortal =
    mounted && typeof document !== "undefined"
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
              style={shouldReduceMotion ? undefined : { clipPath: irisClip }}
              className="w-full h-full overflow-hidden"
            >
              <motion.img
                src={effectiveImageSrc}
                alt={alt}
                style={
                  shouldReduceMotion
                    ? undefined
                    : { scale: mediaScale, y: mediaY, willChange: "transform" }
                }
                className="w-full h-full object-cover select-none"
                loading="lazy"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-b from-[#183D2B]/25 via-transparent to-[#183D2B]/40 pointer-events-none" />
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {fixedImagePortal}
      <div
        ref={spacerRef}
        className={`relative w-full ${heightClass} bg-[#183D2B]/10 pointer-events-none`}
        aria-hidden="true"
      />
    </>
  );
}
