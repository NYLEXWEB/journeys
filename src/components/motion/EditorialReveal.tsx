"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface HeadingRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Masked editorial headline reveal: glides text up from a crisp baseline clip
 * without any layout shift, respecting reduced motion preferences.
 */
export function HeadingReveal({
  children,
  delay = 0,
  className = "",
}: HeadingRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "28%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 0.78,
          delay,
          ease: EDITORIAL_EASE,
        }}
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
 * Smooth editorial text and eyebrow entrance with soft vertical settle.
 */
export function TextReveal({
  children,
  delay = 0,
  yOffset = 18,
  className = "",
}: TextRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.68,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PhotoRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Architectural photo reveal: gentle inset curtain unfold combined with
 * subtle inner camera scale settle (1.07 -> 1.0) on scroll entry.
 */
export function PhotoReveal({
  children,
  delay = 0,
  className = "",
}: PhotoRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 1.05,
        clipPath: "inset(6% 0% 0% 0%)",
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        clipPath: "inset(0% 0% 0% 0%)",
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.95,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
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
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.72,
        delay: Math.min(index * 0.08, 0.36),
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
