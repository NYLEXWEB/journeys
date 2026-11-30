"use client";

import React from "react";
import { motion, useTransform, useReducedMotion, type MotionValue } from "framer-motion";

/**
 * Shared top and bottom organic #FFFCF5 SVG wave overlays for scroll curtain interludes.
 * Replaces straight horizontal edges between stacked #FFFCF5 sections and fixed media portals.
 */
export function CurtainWaveEdges() {
  return (
    <>
      {/* Top Wave Transition from Preceding #FFFCF5 Section (-top-[3px] seals mobile subpixel seams) */}
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
        className="absolute -top-[3px] left-0 w-full h-10 sm:h-14 md:h-20 pointer-events-none block z-20"
      >
        <path
          d="M0,0 L1440,0 L1440,22 C1180,56 910,8 610,38 C350,62 155,16 0,34 Z"
          fill="#FFFCF5"
        />
        <path
          d="M0,34 C155,16 350,62 610,38 C910,8 1180,56 1440,22"
          fill="none"
          stroke="#E9E0D2"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Bottom Wave Transition into Following #FFFCF5 Section (-bottom-[3px] seals mobile subpixel seams) */}
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
        className="absolute -bottom-[3px] left-0 w-full h-10 sm:h-14 md:h-20 pointer-events-none block z-20"
      >
        <path
          d="M0,64 L1440,64 L1440,28 C1200,8 950,54 650,24 C370,-2 175,48 0,20 Z"
          fill="#FFFCF5"
        />
        <path
          d="M0,20 C175,48 370,-2 650,24 C950,54 1200,8 1440,28"
          fill="none"
          stroke="#E9E0D2"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </>
  );
}

interface CurtainCaptionOverlayProps {
  tag?: string;
  quote?: string;
  subQuote?: string;
  scrollYProgress: MotionValue<number>;
}

/**
 * Scroll-driven editorial typographic overlay floating smoothly across curtain interludes.
 * Uses subtle parallax drift, diamond divider ornament, and two-tone serif styling.
 */
export function CurtainCaptionOverlay({
  tag,
  quote,
  subQuote,
  scrollYProgress,
}: CurtainCaptionOverlayProps) {
  const shouldReduceMotion = useReducedMotion();

  const y = useTransform(scrollYProgress, [0, 0.5, 1], [34, 0, -34]);
  const opacity = useTransform(scrollYProgress, [0.05, 0.28, 0.72, 0.95], [0, 1, 1, 0]);
  const lineScale = useTransform(scrollYProgress, [0.1, 0.45, 0.85], [0.4, 1, 0.5]);

  if (!tag && !quote && !subQuote) return null;

  // Style the final two words in italic champagne gold for editorial contrast
  const renderStyledHeading = (text: string) => {
    const words = text.trim().split(/\s+/);
    if (words.length <= 2) {
      return <span className="italic text-[#E9E0D2] font-normal">{text}</span>;
    }
    const lead = words.slice(0, -2).join(" ");
    const accent = words.slice(-2).join(" ");
    return (
      <>
        <span>{lead} </span>
        <span className="italic text-[#E9E0D2] font-normal">{accent}</span>
      </>
    );
  };

  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center px-5 sm:px-8 pointer-events-none">
      {/* Soft Radial Contrast Veil for Effortless Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,28,19,0.52)_0%,rgba(10,28,19,0.2)_65%,transparent_100%)]"
      />

      <motion.div
        style={shouldReduceMotion ? undefined : { y, opacity, willChange: "transform, opacity" }}
        className="relative z-10 max-w-3xl mx-auto text-center space-y-3 sm:space-y-4"
      >
        {tag && (
          <div className="inline-flex items-center justify-center gap-3">
            <motion.span
              aria-hidden="true"
              style={shouldReduceMotion ? undefined : { scaleX: lineScale, transformOrigin: "right" }}
              className="h-[1px] w-7 sm:w-12 bg-gradient-to-r from-transparent to-[#E9E0D2]/85"
            />
            <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.26em] text-[#E9E0D2] font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
              {tag}
            </span>
            <motion.span
              aria-hidden="true"
              style={shouldReduceMotion ? undefined : { scaleX: lineScale, transformOrigin: "left" }}
              className="h-[1px] w-7 sm:w-12 bg-gradient-to-l from-transparent to-[#E9E0D2]/85"
            />
          </div>
        )}

        {quote && (
          <h3 className="font-serif text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-[3.4rem] font-light text-[#FFFCF5] leading-[1.12] tracking-[-0.015em] text-balance drop-shadow-[0_6px_28px_rgba(0,0,0,0.6)]">
            {renderStyledHeading(quote)}
          </h3>
        )}

        {subQuote && (
          <div className="pt-1 flex flex-col items-center gap-2.5">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rotate-45 border border-[#C49A58] bg-[#C49A58]/40"
            />
            <p className="max-w-xl mx-auto text-xs sm:text-sm md:text-[15px] text-[#FFFCF5]/90 font-light leading-relaxed drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)]">
              {subQuote}
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
