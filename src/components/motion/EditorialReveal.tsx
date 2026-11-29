"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Reliable viewport trigger attached strictly to an untransformed outer container
 * so clip-masks, translations, or 3D tilts never block IntersectionObserver.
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

    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });
    return () => window.removeEventListener("scroll", checkPosition);
  }, [inView, forceShown, ref]);

  return inView || forceShown;
}

interface HeadingRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Editorial baseline clip-unfold with optical blur-to-sharp & kinetic settle:
 * letters glide cleanly out of an editorial mask with generous headroom so italic
 * descenders and metallic gradient shadows never clip.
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
        initial={{ y: "92%", opacity: 0.01, skewY: 1.6, filter: "blur(5px)" }}
        animate={
          isVisible
            ? { y: "0%", opacity: 1, skewY: 0, filter: "blur(0px)" }
            : { y: "92%", opacity: 0.01, skewY: 1.6, filter: "blur(5px)" }
        }
        transition={{
          duration: 0.92,
          delay,
          ease: EDITORIAL_EASE,
        }}
        style={{ transformOrigin: "left bottom" }}
        className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/header:translate-x-1"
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
 * Unified Luxury Editorial Section Header:
 * Dual-color metallic gradient heading, animated bronze eyebrow bar,
 * clean responsive alignment, and scroll-revealed bottom gradient hairline.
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
      <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-8 pb-6 sm:pb-7 border-b border-[#E9E0D2]">
        <div className="space-y-3 max-w-3xl">
          <TextReveal>
            <div className="inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-7 group-hover/header:w-12 rounded-full bg-gradient-to-r from-[#8B5E35] to-[#D6A868] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <span className="editorial-eyebrow">{eyebrow}</span>
            </div>
          </TextReveal>

          <HeadingReveal delay={0.08}>
            <h2 className="editorial-heading text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.15rem]">
              {heading}
            </h2>
          </HeadingReveal>

          {subtitle && <TextReveal delay={0.14}>{subtitle}</TextReveal>}
        </div>

        {rightSlot && (
          <TextReveal delay={0.14} className="self-start md:self-end shrink-0">
            {rightSlot}
          </TextReveal>
        )}

        {/* Animated Architectural Bottom Accent Rule */}
        {shouldReduceMotion ? (
          <span
            aria-hidden="true"
            className="absolute -bottom-[1px] left-0 h-[2px] w-24 bg-gradient-to-r from-[#183D2B] via-[#8B5E35] to-[#D6A868]"
          />
        ) : (
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={isVisible ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.95, delay: 0.18, ease: EDITORIAL_EASE }}
            style={{ transformOrigin: "left center" }}
            className="absolute -bottom-[1px] left-0 h-[2px] w-20 sm:w-28 group-hover/header:w-44 sm:group-hover/header:w-56 bg-gradient-to-r from-[#183D2B] via-[#8B5E35] to-[#D6A868] transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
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
 * Smooth lateral + vertical reveal for eyebrows and editorial paragraphs.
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
        initial={{ opacity: 0.01, y: yOffset }}
        animate={
          isVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0.01, y: yOffset }
        }
        transition={{
          duration: 0.68,
          delay,
          ease: EDITORIAL_EASE,
        }}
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
 * Analog exposure + shutter unveil:
 * opens cleanly with warm tonal development (brightness + saturation settle)
 * and slow optical scale-in, observed safely from the outer frame.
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
    <div ref={containerRef} className={className}>
      <motion.div
        className="w-full h-full"
        initial={{
          scale: 1.09,
          clipPath: "inset(14% 0% 0% 0%)",
          filter: "brightness(1.1) saturate(0.75)",
        }}
        animate={
          isVisible
            ? {
                scale: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                filter: "brightness(1) saturate(1)",
              }
            : {
                scale: 1.09,
                clipPath: "inset(14% 0% 0% 0%)",
                filter: "brightness(1.1) saturate(0.75)",
              }
        }
        transition={{
          duration: 1.05,
          delay,
          ease: EDITORIAL_EASE,
        }}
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
          opacity: 0.01,
          y: 18,
          clipPath: "inset(8% 0% 0% 0%)",
        }}
        animate={
          isVisible
            ? {
                opacity: 1,
                y: 0,
                clipPath: "inset(0% 0% 0% 0%)",
              }
            : {
                opacity: 0.01,
                y: 18,
                clipPath: "inset(8% 0% 0% 0%)",
              }
        }
        transition={{
          duration: 0.78,
          delay: Math.min(index * 0.07, 0.35),
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
