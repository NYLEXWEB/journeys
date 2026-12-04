"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useHydratedReducedMotion } from "@/hooks/useHydratedReducedMotion";
import { ArrowUpRight } from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { isPubliclyPublished } from "@/lib/businessConfig";
import { InteractiveFrame, SectionHeader } from "./motion/EditorialReveal";
import {
  EXPERIENCES_DATA as STATIC_EXPERIENCES_DATA,
  type StaticExperienceItem,
} from "@/data/experiences";

export type ExperienceItem = StaticExperienceItem;
export const EXPERIENCES_DATA = STATIC_EXPERIENCES_DATA;

export default function CuratedExperiences() {
  const content = useWebsiteContent();
  const shouldReduceMotion = useHydratedReducedMotion();

  const experiencesData: ExperienceItem[] = useMemo(() => {
    const raw =
      content.experiences && content.experiences.length > 0
        ? content.experiences
        : STATIC_EXPERIENCES_DATA;
    return raw.filter((e: any) => isPubliclyPublished(e));
  }, [content.experiences]);

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxScroll, setMaxScroll] = useState(1400);

  useEffect(() => {
    const updateBounds = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const viewportWidth = viewportRef.current.clientWidth;
      const overflow = Math.max(0, trackWidth - viewportWidth + 48);
      setMaxScroll(overflow);
    };

    updateBounds();
    const ro = new ResizeObserver(updateBounds);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", updateBounds, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateBounds);
    };
  }, [experiencesData.length]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    restDelta: 0.001,
  });

  // Cards glide smoothly from right to left as visitor scrolls down, then normal scroll continues downward
  const x = useTransform(smoothProgress, [0, 1], [48, -maxScroll]);

  return (
    <section
      ref={sectionRef}
      id="experiences"
      style={
        shouldReduceMotion
          ? undefined
          : { height: `calc(100dvh + ${Math.max(680, Math.round(maxScroll * 0.72))}px)` }
      }
      className={`relative bg-[#FFFCF5] ${shouldReduceMotion ? "py-16 sm:py-24" : ""}`}
    >
      <div
        className={`${
          shouldReduceMotion
            ? ""
            : "sticky top-0 h-[100dvh] flex flex-col justify-center overflow-hidden pt-[76px] sm:pt-[88px] pb-6 sm:pb-10"
        }`}
      >
        {/* Subtle decorative background botanical/tea hill accent */}
        <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 overflow-hidden z-20">
          <div className="hidden md:block pointer-events-auto group/el travel-motif cursor-default absolute left-6 lg:left-14 top-20 lg:top-24 w-44 lg:w-56">
            <svg
              viewBox="0 0 280 170"
              fill="none"
              className="w-full h-auto text-[#183D2B]/[0.28] group-hover/el:text-[#183D2B]/[0.65] transition-colors duration-500"
            >
              <g className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-2 group-hover/el:-translate-y-2">
                <circle
                  cx="96"
                  cy="54"
                  r="16"
                  stroke="#8B5E35"
                  strokeOpacity="0.5"
                  strokeWidth="1.35"
                  fill="#8B5E35"
                  fillOpacity="0.12"
                />
              </g>
              <path
                d="M18 118 Q74 74 134 102 T258 92"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M14 138 Q86 98 158 124 T266 116"
                stroke="#8B5E35"
                strokeOpacity="0.42"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Section Header (clean without pause icon or prev/next arrows) */}
        <div className="max-w-[1680px] w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-5 sm:mb-7 shrink-0">
          <SectionHeader
            eyebrow="Curated Experiences"
            heading={
              <>
                Immersive Local Knowledge, <span className="editorial-accent">Privately Guided</span>
              </>
            }
            rightSlot={
              <Link
                prefetch={true}
                href="/experiences"
                className="editorial-link text-xs uppercase tracking-[0.18em] font-medium text-[#183D2B] hover:text-[#8B5E35] transition-colors pb-1"
              >
                <span>All Experiences ({experiencesData.length})</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            }
            className="mb-0"
          />

          {!shouldReduceMotion && (
            <div className="w-32 sm:w-44 md:w-52 mx-auto mt-3 h-[1.5px] bg-[#E9E0D2]/70 overflow-hidden rounded-full">
              <motion.div
                style={{ scaleX: smoothProgress, transformOrigin: "left" }}
                className="h-full bg-[#8B5E35]"
              />
            </div>
          )}
        </div>

        {/* Horizontal Track: Glides Right-to-Left on Downward Scroll */}
        <div
          ref={viewportRef}
          className={`max-w-[1680px] w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 ${
            shouldReduceMotion ? "overflow-x-auto no-scrollbar" : "overflow-visible"
          }`}
        >
          <motion.div
            ref={trackRef}
            style={shouldReduceMotion ? undefined : { x, willChange: "transform" }}
            className="flex flex-nowrap items-stretch gap-5 sm:gap-6 lg:gap-7 w-max"
          >
            {experiencesData.map((exp, idx) => (
              <div
                key={exp.id}
                className="w-[78vw] sm:w-[370px] lg:w-[420px] xl:w-[450px] shrink-0"
              >
                <InteractiveFrame className="rounded-xl h-full">
                  <Link
                    href={`/experiences/${exp.id}`}
                    className="group relative h-[48dvh] min-h-[340px] max-h-[460px] sm:h-[42dvh] lg:h-[44dvh] sm:min-h-[310px] sm:max-h-[460px] rounded-xl overflow-hidden cursor-pointer select-none bg-[#183D2B] block shadow-[0_12px_32px_rgba(24,61,43,0.10)] hover:shadow-[0_24px_55px_rgba(24,61,43,0.22)] transition-shadow duration-500"
                  >
                    <Image
                      src={exp.image}
                      alt={`${exp.title} - Kerala and South India private experience`}
                      fill
                      sizes="(max-width: 640px) 80vw, (max-width: 1024px) 380px, 450px"
                      className="object-cover media-film-hover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/22 to-transparent" />
                    <div className="spotlight-sheen absolute inset-0 z-10" />
                    <div className="pointer-events-none absolute inset-3.5 rounded-lg border border-white/0 scale-[1.02] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-white/30 group-hover:scale-100 z-10" />

                    <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-7 flex flex-col justify-end space-y-2 min-w-0">
                      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#E9E0D2]/90 font-medium min-w-0">
                        <span className="shrink-0">{String(idx + 1).padStart(2, "0")}</span>
                        {exp.idealDuration && (
                          <>
                            <span className="text-white/40 shrink-0">&mdash;</span>
                            <span className="truncate">{exp.idealDuration}</span>
                          </>
                        )}
                      </div>
                      {exp.locations && (
                        <p className="text-[11px] text-white/80 font-light truncate">
                          {exp.locations}
                        </p>
                      )}
                      <h3 className="font-serif text-xl sm:text-2xl lg:text-[26px] text-white font-normal leading-snug line-clamp-2 break-words group-hover:text-[#E9E0D2] transition-colors">
                        {exp.title}
                      </h3>
                      <div className="pt-0.5 overflow-hidden">
                        <span className="editorial-link text-[11px] uppercase tracking-[0.18em] font-medium text-[#E9E0D2] group-hover:text-white transition-colors">
                          <span>Explore Experience</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </InteractiveFrame>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
