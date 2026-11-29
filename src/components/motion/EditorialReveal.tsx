"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Reliable viewport trigger attached strictly to an untransformed outer container
 * so masks or translations never block IntersectionObserver.
 */
function useReliableReveal(ref: React.RefObject<HTMLDivElement | null>) {
  const inView = useInView(ref, { once: true });
  const [forceShown, setForceShown] = useState(false);

  useEffect(() => {
    if (inView || forceShown) return;
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.98) {
        setForceShown(true);
      }
    };

    const raf = requestAnimationFrame(checkPosition);
    window.addEventListener("scroll", checkPosition, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", checkPosition);
    };
  }, [inView, forceShown, ref]);

  return inView || forceShown;
}

interface HeadingRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Masked editorial baseline unfold (GPU-composited transform only at full opacity
 * so Accessibility contrast audits always read true typography colors).
 */
export function HeadingReveal({
  children,
  delay = 0,
  className = "",
}: HeadingRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useReliableReveal(containerRef);
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={`overflow-hidden py-1.5 -my-1.5 px-1 -mx-1 ${className}`}>
      <motion.div
        initial={{ y: "92%", skewY: 1.6 }}
        animate={
          isVisible
            ? { y: "0%", skewY: 0 }
            : { y: "92%", skewY: 1.6 }
        }
        transition={{
          duration: 0.92,
          delay,
          ease: EDITORIAL_EASE,
        }}
        style={{ transformOrigin: "center bottom", willChange: "transform" }}
        className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  heading: React.ReactNode;
  subtitle?: React.ReactNode;
  rightSlot?: React.ReactNode;
  className?: string;
}

/**
 * Unified Centered Luxury Editorial Section Header:
 * Dual-color metallic gradient heading, symmetric bronze eyebrow bars,
 * compact centered hairline accent, and optional centered controls/links.
 */
export function SectionHeader({
  eyebrow,
  heading,
  subtitle,
  rightSlot,
  className = "mb-8 sm:mb-12",
}: SectionHeaderProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const isVisible = useReliableReveal(headerRef);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={headerRef} className={`group/header ${className}`}>
      <div className="relative flex flex-col items-center text-center gap-4 sm:gap-5 pb-2">
        <div className="space-y-3 max-w-4xl mx-auto flex flex-col items-center">
          <TextReveal>
            <div className="inline-flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-6 sm:w-8 group-hover/header:w-12 rounded-full bg-gradient-to-r from-transparent via-[#8B5E35] to-[#D6A868] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <span className="editorial-eyebrow">{eyebrow}</span>
              <span
                aria-hidden="true"
                className="h-[1.5px] w-6 sm:w-8 group-hover/header:w-12 rounded-full bg-gradient-to-l from-transparent via-[#8B5E35] to-[#D6A868] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
            </div>
          </TextReveal>

          <HeadingReveal delay={0.08}>
            <h2 className="editorial-heading text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.15rem]">
              {heading}
            </h2>
          </HeadingReveal>

          {subtitle && <TextReveal delay={0.14}>{subtitle}</TextReveal>}
        </div>

        {/* Short Centered Architectural Hairline + Animated Accent Rule */}
        <div className="relative w-32 sm:w-44 md:w-52 mx-auto h-[1px] bg-gradient-to-r from-transparent via-[#E9E0D2] to-transparent">
          {shouldReduceMotion ? (
            <span
              aria-hidden="true"
              className="absolute -top-[0.5px] left-1/2 -translate-x-1/2 h-[2px] w-14 sm:w-16 bg-gradient-to-r from-transparent via-[#8B5E35] to-transparent"
            />
          ) : (
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={isVisible ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.95, delay: 0.18, ease: EDITORIAL_EASE }}
              style={{ transformOrigin: "center center" }}
              className="absolute -top-[0.5px] left-1/2 -translate-x-1/2 h-[2px] w-14 sm:w-16 group-hover/header:w-28 sm:group-hover/header:w-36 bg-gradient-to-r from-transparent via-[#8B5E35] to-transparent transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          )}
        </div>

        {rightSlot && (
          <TextReveal delay={0.14} className="flex justify-center shrink-0 pt-1">
            {rightSlot}
          </TextReveal>
        )}
      </div>
    </div>
  );
}

interface TextRevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Smooth vertical reveal using strict opacity 0 -> 1 (GPU-composited)
 * so unrevealed elements never register as low-contrast translucent text.
 */
export function TextReveal({
  children,
  delay = 0,
  yOffset = 14,
  className = "",
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useReliableReveal(containerRef);
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        initial={{ opacity: 0, y: yOffset }}
        animate={
          isVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: yOffset }
        }
        transition={{
          duration: 0.68,
          delay,
          ease: EDITORIAL_EASE,
        }}
        style={{ willChange: "transform, opacity" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface PhotoRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * GPU-composited optical photo unveil (overflow-hidden frame + smooth scale & opacity settle).
 */
export function PhotoReveal({
  children,
  delay = 0,
  className = "",
}: PhotoRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useReliableReveal(containerRef);
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.div
        className="w-full h-full"
        initial={{
          opacity: 0,
          scale: 1.08,
        }}
        animate={
          isVisible
            ? {
                opacity: 1,
                scale: 1,
              }
            : {
                opacity: 0,
                scale: 1.08,
              }
        }
        transition={{
          duration: 0.95,
          delay,
          ease: EDITORIAL_EASE,
        }}
        style={{ willChange: "transform, opacity" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxPhotoProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Scroll-linked optical counter-parallax inside an overflowing photo frame.
 */
export function ParallaxPhoto({
  children,
  className = "",
}: ParallaxPhotoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        style={{ y, willChange: "transform" }}
        className="w-full h-[112%] -mt-[6%]"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface InteractiveFrameProps {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
}

/**
 * Zero-rerender pointer-reactive surface: updates CSS variables (--mx, --my, --rx, --ry)
 * directly on mousemove for warm golden-hour light sheen and subtle 3D tilt.
 */
export function InteractiveFrame({
  children,
  className = "",
  enableTilt = true,
}: InteractiveFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${x.toFixed(1)}%`);
    el.style.setProperty("--my", `${y.toFixed(1)}%`);

    if (enableTilt) {
      const rx = ((y - 50) / 50) * -2.2;
      const ry = ((x - 50) / 50) * 2.2;
      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    }
  };

  const handleMouseLeave = () => {
    const el = frameRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card ${enableTilt ? "tilt-surface" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  index?: number;
  className?: string;
}

export function StaggerItem({
  children,
  index = 0,
  className = "",
}: StaggerItemProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useReliableReveal(containerRef);
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        className="h-full"
        initial={{
          opacity: 0,
          y: 18,
        }}
        animate={
          isVisible
            ? {
                opacity: 1,
                y: 0,
              }
            : {
                opacity: 0,
                y: 18,
              }
        }
        transition={{
          duration: 0.72,
          delay: Math.min(index * 0.06, 0.3),
          ease: EDITORIAL_EASE,
        }}
        style={{ willChange: "transform, opacity" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
