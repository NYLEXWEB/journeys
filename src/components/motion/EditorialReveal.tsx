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
 * Editorial baseline clip-unfold with subtle kinetic skew settle:
 * letters glide cleanly out of an editorial mask with bespoke magazine poise.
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
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "85%", opacity: 0.01, skewY: 2 }}
        animate={
          isVisible
            ? { y: "0%", opacity: 1, skewY: 0 }
            : { y: "85%", opacity: 0.01, skewY: 2 }
        }
        transition={{
          duration: 0.85,
          delay,
          ease: EDITORIAL_EASE,
        }}
        style={{ transformOrigin: "left bottom" }}
      >
        {children}
      </motion.div>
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
