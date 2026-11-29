"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowUp,
  CalendarCheck,
  Map,
  HandHeart,
} from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { isPubliclyPublished } from "@/lib/businessConfig";
import { HeadingReveal, TextReveal, StaggerItem } from "./motion/EditorialReveal";
import { SIGNATURE_JOURNEYS, type JourneyItem } from "@/data/journeys";

export { SIGNATURE_JOURNEYS, type JourneyItem };

export interface BespokePillarItem {
  id: string;
  number: string;
  title: string;
  shortVibe: string;
  overview: string;
  details: string[];
  icon: React.ComponentType<{ className?: string }>;
}

export const BESPOKE_PILLARS: BespokePillarItem[] = [
  {
    id: "planning",
    number: "01",
    title: "Personalised Holiday Planning",
    shortVibe: "Direct conversation with Jibu Thomas shaped around how you prefer to travel.",
    overview:
      "Rather than automated forms or rigid brochures, Jibu works with you directly to understand your travel pace, dietary preferences, mobility needs, stay preferences, and budget range.",
    details: [
      "Direct planning guidance from founder Jibu Thomas",
      "Tailored around your exact flight arrivals and travel dates",
      "Comfortable pacing for families, couples, and senior travellers",
      "Honest advice on regional weather and seasonal highlights",
    ],
    icon: CalendarCheck,
  },
  {
    id: "itinerary-design",
    number: "02",
    title: "Custom Itinerary Design",
    shortVibe: "Day-by-day routing built around logical distances and unhurried stays.",
    overview:
      "Every journey balances scenic driving distances with generous stays so you settle in rather than living out of a suitcase.",
    details: [
      "Clear day-by-day routing with coordinated transfers",
      "Dedicated private air-conditioned vehicle and experienced driver",
      "Thoughtful recommendations for regional dining and sights",
      "Flexibility to adjust timing naturally along the road",
    ],
    icon: Map,
  },
  {
    id: "experiences",
    number: "03",
    title: "Tailor-Made Local Experiences",
    shortVibe: "Heritage bungalows, backwater cruises, and genuine local encounters.",
    overview:
      "From hillside tea bungalow stays to quiet country-boat canals and heritage walks, we include experiences suited to your interests rather than scripted tourist stops.",
    details: [
      "Coordinated boat cruises, spice estate visits, and local guides",
      "Meaningful introductions to regional craft and culinary traditions",
      "Direct personal support from Jibu during your trip",
      "Characterful accommodation selected to match your comfort",
    ],
    icon: HandHeart,
  },
];

interface MobileDeckCardProps {
  journey: JourneyItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isFront: boolean;
}

function MobileDeckCard({
  journey,
  index,
  total,
  progress,
  isFront,
}: MobileDeckCardProps) {
  const isLast = index === total - 1;
  const segments = Math.max(total - 1, 1);
  const step = 1 / segments;

  const enterStart = Math.max(0, (index - 1) * step);
  const activePoint = index * step;
  const exitEnd = Math.min(1, (index + 1) * step);

  // Build strictly monotonically increasing input keyframes for Framer Motion useTransform
  let yInput: number[];
  let yOutput: string[];
  let scaleInput: number[];
  let scaleOutput: number[];
  let dimInput: number[];
  let dimOutput: number[];

  if (total <= 1) {
    yInput = [0, 1];
    yOutput = ["0%", "0%"];
    scaleInput = [0, 1];
    scaleOutput = [1, 1];
    dimInput = [0, 1];
    dimOutput = [0, 0];
  } else if (index === 0) {
    yInput = [0, exitEnd];
    yOutput = ["0%", "-128%"];
    scaleInput = [0, exitEnd];
    scaleOutput = [1, 0.94];
    dimInput = [0, 1];
    dimOutput = [0, 0];
  } else if (index === 1 && isLast) {
    yInput = [0, 1];
    yOutput = ["14px", "0px"];
    scaleInput = [0, 1];
    scaleOutput = [0.94, 1];
    dimInput = [0, 1];
    dimOutput = [0.3, 0];
  } else if (index === 1) {
    yInput = [0, activePoint, exitEnd];
    yOutput = ["14px", "0px", "-128%"];
    scaleInput = [0, activePoint, exitEnd];
    scaleOutput = [0.94, 1, 0.94];
    dimInput = [0, activePoint];
    dimOutput = [0.3, 0];
  } else if (isLast) {
    yInput = [0, enterStart, 1];
    yOutput = ["24px", "14px", "0px"];
    scaleInput = [0, enterStart, 1];
    scaleOutput = [0.9, 0.94, 1];
    dimInput = [0, enterStart, 1];
    dimOutput = [0.42, 0.3, 0];
  } else {
    yInput = [0, enterStart, activePoint, exitEnd];
    yOutput = ["24px", "14px", "0px", "-128%"];
    scaleInput = [0, enterStart, activePoint, exitEnd];
    scaleOutput = [0.9, 0.94, 1, 0.94];
    dimInput = [0, enterStart, activePoint];
    dimOutput = [0.42, 0.3, 0];
  }

  const y = useTransform(progress, yInput, yOutput);
  const scale = useTransform(progress, scaleInput, scaleOutput);
  const backdropDim = useTransform(progress, dimInput, dimOutput);

  const rotate = useTransform(
    progress,
    isLast ? [0, 1] : [activePoint, exitEnd],
    isLast ? [0, 0] : [0, -3.5]
  );

  const opacity = useTransform(
    progress,
    isLast
      ? [0, 1]
      : index === 0
      ? [0, exitEnd * 0.78, exitEnd]
      : [0, activePoint, activePoint + (exitEnd - activePoint) * 0.78, exitEnd],
    isLast ? [1, 1] : index === 0 ? [1, 1, 0] : [1, 1, 1, 0]
  );

  return (
    <motion.div
      style={{
        y,
        scale,
        rotate,
        opacity,
        zIndex: total - index,
        pointerEvents: isFront ? "auto" : "none",
        willChange: "transform, opacity",
      }}
      className="absolute inset-0 origin-bottom"
    >
      <Link
        href={`/journeys/${journey.id}`}
        className="group relative w-full h-full rounded-none overflow-hidden cursor-pointer bg-[#183D2B] select-none block border border-[#E9E0D2]/60 shadow-[0_22px_50px_rgba(24,61,43,0.28)]"
      >
        <Image
          src={journey.image}
          alt={`${journey.title} (${journey.duration}) - Tailored South India route`}
          fill
          sizes="(max-width: 640px) 92vw, 380px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          priority={index < 2}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/28 to-black/15" />

        {/* Dynamic depth shading when stacked behind front card */}
        <motion.div
          style={{ opacity: backdropDim }}
          className="absolute inset-0 bg-[#0B1B13] pointer-events-none z-10"
        />

        {/* Top Badge Row */}
        <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-between">
          <span className="px-2.5 py-1 bg-[#183D2B]/85 backdrop-blur-md border border-[#E9E0D2]/30 text-[10px] font-mono tracking-[0.2em] text-[#E9E0D2]">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span className="px-2.5 py-1 bg-black/45 backdrop-blur-md text-[10px] uppercase tracking-[0.16em] text-white/90">
            {journey.duration}
          </span>
        </div>

        {/* Bottom Bronze Accent Bar */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#C49A58] z-20" />

        {/* Card Content */}
        <div className="absolute inset-x-0 bottom-0 z-20 p-5 flex flex-col justify-end space-y-2">
          <p className="text-[10px] font-sans text-[#E9E0D2]/90 tracking-[0.16em] uppercase font-medium line-clamp-1">
            {journey.route}
          </p>

          <h3 className="text-2xl font-serif text-white font-normal leading-snug">
            {journey.title}
          </h3>

          <p className="text-xs text-white/75 font-light line-clamp-2 leading-relaxed">
            {journey.shortVibe}
          </p>

          <div className="pt-1.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#E9E0D2]">
              <span>Explore Itinerary</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function MobileJourneyDeck({ journeys }: { journeys: JourneyItem[] }) {
  const deckRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const total = journeys.length;
    if (total <= 1) return;
    const step = 1 / (total - 1);
    const idx = Math.min(total - 1, Math.max(0, Math.round(latest / step)));
    if (idx !== activeIdx) {
      setActiveIdx(idx);
    }
  });

  if (shouldReduceMotion) {
    return (
      <div className="sm:hidden grid grid-cols-1 gap-5">
        {journeys.map((j) => (
          <Link
            key={j.id}
            href={`/journeys/${j.id}`}
            className="group relative aspect-square w-full rounded-none overflow-hidden bg-[#183D2B] block border border-[#E9E0D2]/40"
          >
            <Image
              src={j.image}
              alt={j.title}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 space-y-1.5">
              <p className="text-[10px] text-[#E9E0D2]/90 tracking-[0.16em] uppercase">{j.duration}</p>
              <h3 className="text-xl font-serif text-white">{j.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    );
  }

  const activeJourney = journeys[activeIdx] || journeys[0];

  return (
    <div
      ref={deckRef}
      className="sm:hidden relative -mx-4 px-4"
      style={{ height: `${Math.max(journeys.length, 2) * 72}vh` }}
    >
      <div className="sticky top-0 h-[100dvh] flex flex-col justify-center overflow-hidden pt-16 pb-8">
        {/* Mini Live Deck Status Row */}
        <div className="max-w-[380px] w-full mx-auto mb-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5E35]" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#8B5E35]">
              Journey {String(activeIdx + 1).padStart(2, "0")} of{" "}
              {String(journeys.length).padStart(2, "0")}
            </span>
          </div>

          {activeIdx < journeys.length - 1 ? (
            <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] text-[#183D2B]/70 font-medium">
              <span>Scroll up</span>
              <ArrowUp className="w-3 h-3 animate-bounce text-[#8B5E35]" />
            </span>
          ) : (
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#183D2B] font-semibold">
              All {journeys.length} Viewed
            </span>
          )}
        </div>

        {/* Stacked Square Card Deck */}
        <div className="relative w-full max-w-[380px] mx-auto aspect-square">
          {journeys.map((journey, idx) => (
            <MobileDeckCard
              key={journey.id}
              journey={journey}
              index={idx}
              total={journeys.length}
              progress={smoothProgress}
              isFront={idx === activeIdx}
            />
          ))}
        </div>

        {/* Progress Indicator & Active Route Summary Below Card */}
        <div className="max-w-[380px] w-full mx-auto mt-6 space-y-3">
          <div className="flex items-center gap-1.5">
            {journeys.map((j, idx) => (
              <div
                key={j.id}
                className={`h-[3px] transition-all duration-300 ${
                  idx === activeIdx
                    ? "flex-[2.2] bg-[#183D2B]"
                    : idx < activeIdx
                    ? "flex-1 bg-[#8B5E35]"
                    : "flex-1 bg-[#E9E0D2]"
                }`}
              />
            ))}
          </div>

          {activeJourney && (
            <div className="flex items-center justify-between text-[11px] text-[#242424]/70">
              <span className="font-serif italic text-[#183D2B] truncate pr-2">
                {activeJourney.title}
              </span>
              <span className="font-mono text-[10px] text-[#8B5E35] shrink-0">
                {activeJourney.duration}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TravelWithJibu() {
  const content = useWebsiteContent();

  const signatureJourneys: JourneyItem[] = useMemo(() => {
    const raw =
      content.journeys && content.journeys.length > 0
        ? content.journeys
        : SIGNATURE_JOURNEYS;
    return raw.filter((j: any) => isPubliclyPublished(j));
  }, [content.journeys]);

  const [activeTab, setActiveTab] = useState<"signature" | "bespoke">("signature");

  return (
    <section
      id="journeys"
      className="pt-12 sm:pt-16 md:pt-20 pb-12 sm:pb-24 md:pb-28 bg-[#FFFCF5] relative overflow-x-clip"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 sm:pb-6 border-b border-[#E9E0D2]">
            <div className="space-y-2.5">
              <TextReveal>
                <span className="text-[11px] font-sans tracking-[0.22em] uppercase text-[#8B5E35] font-medium block">
                  Travel With Jibu
                </span>
              </TextReveal>
              <HeadingReveal delay={0.08}>
                <h2 className="editorial-heading text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl">
                  Journeys, <span className="editorial-accent">never packages</span>
                </h2>
              </HeadingReveal>
            </div>

            {/* Tab Selector with spring pill */}
            <TextReveal delay={0.14} className="self-start md:self-end max-w-full overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-1.5 p-1 rounded-full border border-[#E9E0D2]">
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setActiveTab("signature")}
                  className={`relative px-4 py-2 rounded-full text-xs font-sans transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === "signature"
                      ? "text-white font-medium"
                      : "text-[#242424]/75 hover:text-[#183D2B]"
                  }`}
                >
                  {activeTab === "signature" && (
                    <motion.span
                      layoutId="journeys-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#183D2B] -z-10"
                    />
                  )}
                  Sample Journeys ({signatureJourneys.length})
                </button>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setActiveTab("bespoke")}
                  className={`relative px-4 py-2 rounded-full text-xs font-sans transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === "bespoke"
                      ? "text-white font-medium"
                      : "text-[#242424]/75 hover:text-[#183D2B]"
                  }`}
                >
                  {activeTab === "bespoke" && (
                    <motion.span
                      layoutId="journeys-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#183D2B] -z-10"
                    />
                  )}
                  Bespoke Process ({BESPOKE_PILLARS.length})
                </button>
              </div>
            </TextReveal>
          </div>
        </div>

        {/* Tab 1: SIGNATURE JOURNEYS */}
        {activeTab === "signature" && (
          <>
            {/* Mobile (< 640px): Scroll-Driven Peel-Upward Stacked Square Card Deck */}
            <MobileJourneyDeck journeys={signatureJourneys} />

            {/* Tablet & Desktop (sm+): Full Square Cards Grid */}
            <div className="hidden sm:grid editorial-focus-group sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 sm:gap-6">
              {signatureJourneys.map((j, idx) => (
                <StaggerItem key={j.id} index={idx}>
                  <Link
                    href={`/journeys/${j.id}`}
                    className="editorial-focus-card group relative aspect-square w-full rounded-none overflow-hidden cursor-pointer bg-[#183D2B] select-none block border border-[#E9E0D2]/40"
                  >
                    <Image
                      src={j.image}
                      alt={`${j.title} (${j.duration}) - Tailored South India route`}
                      fill
                      sizes="(max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
                      className="object-cover media-film-hover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                    {/* Bottom bronze hairline sweep on hover */}
                    <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#E9E0D2] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-20" />

                    <div className="absolute inset-x-0 bottom-0 z-10 p-5 flex flex-col justify-end space-y-1.5">
                      <p className="text-[10px] font-sans text-[#E9E0D2]/90 tracking-[0.16em] uppercase font-medium line-clamp-1">
                        {j.duration} &middot; {j.route}
                      </p>

                      <h3 className="text-xl sm:text-[22px] font-serif text-white font-normal leading-snug group-hover:text-[#E9E0D2] transition-colors">
                        {j.title}
                      </h3>

                      {/* Masked vertical kinetic slot CTA */}
                      <div className="pt-1 h-5 overflow-hidden relative">
                        <div className="flex flex-col transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2">
                          <span className="h-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-medium text-[#E9E0D2]">
                            <span>Explore Itinerary</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                          <span className="h-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-medium text-white">
                            <span>View Full Route</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </div>
          </>
        )}

        {/* Tab 2: BESPOKE PROCESS */}
        {activeTab === "bespoke" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BESPOKE_PILLARS.map((p, idx) => (
              <StaggerItem key={p.id} index={idx}>
                <div className="group pt-6 border-t border-[#E9E0D2] hover:border-[#8B5E35] transition-colors flex flex-col justify-between space-y-6 h-full">
                  <div>
                    <span className="font-serif italic text-xl text-[#8B5E35] block mb-2.5">
                      {p.number}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif text-[#183D2B] font-normal group-hover:text-[#8B5E35] transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#242424]/75 font-light mt-2 leading-relaxed">
                      {p.shortVibe}
                    </p>
                  </div>

                  <Link
                    prefetch={true}
                    href="/journeys#bespoke"
                    className="editorial-link text-xs uppercase tracking-[0.18em] font-medium text-[#183D2B] hover:text-[#8B5E35] transition-colors w-fit"
                  >
                    <span>See How It Works</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
