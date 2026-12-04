"use client";

import React from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";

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
 * Single-line bottom editorial caption overlay for curtain video and photo interludes.
 * Places the eyebrow tag and main serif heading together on one cohesive baseline
 * just above the bottom organic wave, leaving the scenic visual unobstructed.
 */
export function CurtainCaptionOverlay({
  tag,
  quote,
  scrollYProgress,
}: CurtainCaptionOverlayProps) {
  const shouldReduceMotion = useHydratedReducedMotion();

  const y = useTransform(scrollYProgress, [0, 0.5, 1], [6, 0, -6]);
  const opacity = useTransform(scrollYProgress, [0, 0.08, 0.92, 1], [0.85, 1, 1, 0.85]);
  const lineScale = useTransform(scrollYProgress, [0.1, 0.45, 0.85], [0.65, 1, 0.7]);

  if (!tag && !quote) return null;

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
    <div className="absolute inset-0 z-10 flex items-end justify-center px-4 sm:px-8 lg:px-12 pb-14 sm:pb-20 md:pb-24 pointer-events-none">
      {/* Slim Bottom-Focused Contrast Veil: keeps upper & middle ~60% of photography/video completely clear */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[48%] sm:h-[42%] bg-gradient-to-t from-[#091810]/78 via-[#091810]/32 to-transparent"
      />

      <motion.div
        style={shouldReduceMotion ? undefined : { y, opacity, willChange: "transform, opacity" }}
        className="relative z-10 w-full max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-center gap-2 sm:gap-2.5 md:gap-5 lg:gap-6 text-center md:text-left"
      >
        {/* Left Subtle Framing Line (Desktop) */}
        <motion.span
          aria-hidden="true"
          style={shouldReduceMotion ? undefined : { scaleX: lineScale, transformOrigin: "right" }}
          className="hidden lg:block h-[1px] w-8 xl:w-12 bg-gradient-to-r from-transparent to-[#E9E0D2]/75 shrink-0"
        />

        {/* Eyebrow Tag */}
        {tag && (
          <div className="inline-flex items-center justify-center gap-2.5 shrink-0 max-w-full">
            <span
              aria-hidden="true"
              className="md:hidden h-[1px] w-5 bg-gradient-to-r from-transparent to-[#E9E0D2]/75"
            />
            <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.22em] lg:tracking-[0.25em] text-[#E9E0D2] font-medium truncate max-w-[260px] sm:max-w-[320px] drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
              {tag}
            </span>
            <span
              aria-hidden="true"
              className="md:hidden h-[1px] w-5 bg-gradient-to-l from-transparent to-[#E9E0D2]/75"
            />
          </div>
        )}

        {/* Inline Diamond + Hairline Connector between Tag & Heading on md+ Single Line */}
        {tag && quote && (
          <div aria-hidden="true" className="hidden md:flex items-center gap-2 shrink-0">
            <span className="h-[1px] w-5 lg:w-8 bg-[#E9E0D2]/45" />
            <span className="w-1.5 h-1.5 rotate-45 border border-[#C49A58] bg-[#C49A58]/45" />
            <span className="h-[1px] w-5 lg:w-8 bg-[#E9E0D2]/45" />
          </div>
        )}

        {/* Main Editorial Heading aligned on the same single line on md+ and safely bounded on all screens */}
        {quote && (
          <h3 className="font-serif text-[1.45rem] min-[400px]:text-[1.7rem] sm:text-[2rem] md:text-[1.65rem] lg:text-[2.1rem] xl:text-[2.45rem] font-light text-[#FFFCF5] leading-[1.14] tracking-[-0.015em] text-balance max-w-full md:max-w-[min(62vw,42ch)] line-clamp-2 md:line-clamp-1 break-words drop-shadow-[0_4px_22px_rgba(0,0,0,0.7)]">
            {renderStyledHeading(quote)}
          </h3>
        )}

        {/* Right Subtle Framing Line (Desktop) */}
        <motion.span
          aria-hidden="true"
          style={shouldReduceMotion ? undefined : { scaleX: lineScale, transformOrigin: "left" }}
          className="hidden lg:block h-[1px] w-8 xl:w-12 bg-gradient-to-l from-transparent to-[#E9E0D2]/75 shrink-0"
        />
      </motion.div>
    </div>
  );
}
