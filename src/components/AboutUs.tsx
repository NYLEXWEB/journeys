"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
} from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { resolveFounderPortrait, siteConfig } from "@/config/siteConfig";
import { TextReveal, PhotoReveal, ParallaxPhoto, SectionHeader } from "./motion/EditorialReveal";

export default function AboutUs() {
  const content = useWebsiteContent();
  const about = content?.about || {};
  const founderPortraitUrl = resolveFounderPortrait(about.jibuImage);

  const [activeTab, setActiveTab] = useState<"story" | "jibu" | "philosophy" | "whyUs">("story");
  const tabs = [
    { id: "story", label: "Our Story", number: "01" },
    { id: "jibu", label: "Meet Jibu Thomas", number: "02" },
    { id: "philosophy", label: "Our Travel Philosophy", number: "03" },
    { id: "whyUs", label: "Why Travel With Us", number: "04" },
  ] as const;

  const customJibuStats =
    Array.isArray(about.jibuStats) && about.jibuStats.length > 0
      ? about.jibuStats.filter(
          (st: any) =>
            st?.value &&
            !/20\+|24\/7|4\.9|5\.0/i.test(String(st.value)) &&
            !/concierge|atelier/i.test(String(st.label || ""))
        )
      : [];

  const displayStats =
    customJibuStats.length > 0
      ? customJibuStats
      : [
          { value: "Private", label: "Chauffeur-Guided" },
          { value: "100%", label: "Tailored Routes" },
          { value: "Direct", label: "Founder Support" },
        ];

  return (
    <section id="about" className="pt-12 sm:pt-16 md:pt-20 pb-20 sm:pb-24 md:pb-28 bg-[#FFFCF5] relative overflow-hidden">
      {/* Recognizable, Minimal Travel Line-Art Accents with Element-Logic Hover Animations */}
      <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 overflow-hidden z-20">
        {/* Top-Right: Curved Flight Route (Plane flies forward & route dash flows on hover) */}
        <div className="hidden md:block pointer-events-auto group/el travel-motif cursor-default absolute right-6 lg:right-14 top-10 lg:top-14 w-56 lg:w-80">
          <svg
            viewBox="0 0 360 200"
            fill="none"
            className="w-full h-auto text-[#8B5E35]/[0.44] group-hover/el:text-[#8B5E35]/[0.82] transition-colors duration-500"
          >
            {/* Start Location Pin */}
            <path
              d="M44 150 C44 138 62 138 62 150 C62 160 53 170 53 170 C53 170 44 160 44 150 Z"
              stroke="currentColor"
              strokeWidth="1.35"
              fill="currentColor"
              fillOpacity="0.14"
              className="origin-bottom [transform-box:fill-box] transition-transform duration-500 group-hover/el:scale-110"
            />
            <circle cx="53" cy="150" r="3" fill="currentColor" />

            {/* Dashed Curved Journey Route */}
            <path
              d="M66 154 C128 168 158 92 224 88 C258 86 280 68 302 44"
              stroke="currentColor"
              strokeWidth="1.45"
              strokeDasharray="4 6"
              strokeLinecap="round"
              className="travel-dash-animated"
            />

            {/* Airplane Icon gliding along trajectory on hover */}
            <g className="origin-center [transform-box:fill-box] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/el:translate-x-5 group-hover/el:-translate-y-3 group-hover/el:scale-110">
              <g transform="translate(216 74) rotate(-22)">
                <path
                  d="M0 10 L18 10 L26 2 L30 2 L24 10 L34 10 L38 6 L41 6 L39 11 L41 16 L38 16 L34 12 L24 12 L30 20 L26 20 L18 12 L0 12 Z"
                  fill="#183D2B"
                  fillOpacity="0.32"
                  stroke="#183D2B"
                  strokeOpacity="0.48"
                  strokeWidth="1.15"
                  strokeLinejoin="round"
                />
              </g>
            </g>

            {/* Destination Pin */}
            <g className="origin-bottom [transform-box:fill-box] transition-transform duration-500 delay-75 group-hover/el:-translate-y-1 group-hover/el:scale-115">
              <path
                d="M300 32 C300 22 316 22 316 32 C316 40 308 49 308 49 C308 49 300 40 300 32 Z"
                stroke="#183D2B"
                strokeOpacity="0.45"
                strokeWidth="1.35"
                fill="#183D2B"
                fillOpacity="0.18"
              />
              <circle cx="308" cy="32" r="2.6" fill="#183D2B" fillOpacity="0.5" />
            </g>
          </svg>
        </div>

        {/* Bottom-Right: Kerala Houseboat & Coconut Palm (Boat glides & palm sways on hover) */}
        <div className="hidden lg:block pointer-events-auto group/el travel-motif cursor-default absolute right-10 bottom-3 w-64 xl:w-80">
          <svg
            viewBox="0 0 380 160"
            fill="none"
            className="w-full h-auto text-[#183D2B]/[0.34] group-hover/el:text-[#183D2B]/[0.68] transition-colors duration-500"
          >
            {/* Sun Arc */}
            <path
              d="M236 92 A26 26 0 0 1 288 92"
              stroke="#8B5E35"
              strokeOpacity="0.44"
              strokeWidth="1.25"
              strokeDasharray="3 4"
              className="origin-bottom [transform-box:fill-box] transition-transform duration-700 group-hover/el:-translate-y-1.5 group-hover/el:scale-105"
            />
            {/* Kettuvallam Houseboat Gliding */}
            <g className="origin-bottom [transform-box:fill-box] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/el:-translate-x-3.5 group-hover/el:-rotate-[1.8deg]">
              <path
                d="M72 110 C96 126 210 126 238 106 L252 98 L62 102 Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
                fill="currentColor"
                fillOpacity="0.1"
              />
              <path
                d="M98 101 C104 72 184 70 196 100"
                stroke="#8B5E35"
                strokeOpacity="0.52"
                strokeWidth="1.4"
              />
              <path
                d="M126 80 L126 101 M150 77 L150 100 M174 79 L174 100"
                stroke="#8B5E35"
                strokeOpacity="0.38"
                strokeWidth="1.1"
              />
            </g>
            {/* Swaying Palm Tree */}
            <g className="origin-bottom [transform-box:fill-box] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/el:rotate-[4deg]">
              <path d="M306 116 C308 90 314 66 322 44" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
              <path
                d="M322 44 C308 38 294 42 284 52 M322 44 C312 28 296 24 282 28 M322 44 C334 30 350 32 360 44 M322 44 C338 42 352 50 358 64 M322 44 C310 54 304 64 304 74"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </g>
            {/* Water Ripples */}
            <path d="M40 132 Q120 126 196 132 T346 130" stroke="#8B5E35" strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round" className="transition-transform duration-700 group-hover/el:translate-x-2" />
            <path d="M74 142 Q150 138 228 142 T326 141" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.05" strokeLinecap="round" className="transition-transform duration-700 group-hover/el:-translate-x-2" />
          </svg>
        </div>
      </div>

      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <SectionHeader
          eyebrow="Our Approach"
          heading={
            <>
              South India, experienced with <span className="editorial-accent">warmth &amp; clarity</span>
            </>
          }
          className="mb-8 sm:mb-10"
        />

        {/* Tab Navigation Bar with fluid sliding underline */}
        <TextReveal
          delay={0.1}
          className="w-full overflow-x-auto no-scrollbar mb-8 sm:mb-10 pb-1 flex justify-start sm:justify-center"
        >
          <div className="inline-flex items-center gap-2 sm:gap-5 border-b border-[#E9E0D2] w-max">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 px-3 sm:px-4 py-3 text-xs sm:text-sm font-sans tracking-wide transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "text-[#183D2B] font-medium"
                      : "text-[#242424]/80 hover:text-[#183D2B]"
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="about-active-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#183D2B]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </TextReveal>

        {/* Interactive Tab Panels */}
        <div className="max-w-[1440px] mx-auto">
        <AnimatePresence mode="wait">
          {/* TAB 1: OUR STORY */}
          {activeTab === "story" && (
            <motion.div
              key="story"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              <div className="lg:col-span-5 group">
                <div className="relative max-w-[490px] mx-auto lg:mx-0">
                  <div className="relative p-2.5 sm:p-3 rounded-t-full rounded-b-none border border-[#8B5E35]/35 bg-[#FFFCF5] shadow-[0_18px_45px_rgba(24,61,43,0.09)] transition-colors duration-500 group-hover:border-[#183D2B]/60">
                    <PhotoReveal className="relative h-[390px] sm:h-[470px] lg:h-[490px] rounded-t-full rounded-b-none overflow-hidden bg-[#E9E0D2]/40 [transform:translateZ(0)]">
                      <ParallaxPhoto className="w-full h-full relative">
                        <Image
                          src={about.storyImage || "/images/generated/tea-plantation-approach.webp"}
                          alt="Munnar tea highlands and hill bungalow landscape"
                          fill
                          sizes="(max-width: 1024px) 100vw, 45vw"
                          className="object-cover media-film-hover"
                        />
                      </ParallaxPhoto>
                    </PhotoReveal>
                  </div>
                </div>
                <div className="mt-4 max-w-[490px] mx-auto lg:mx-0 flex items-center justify-between gap-4 text-xs text-[#242424]/70">
                  <span className="uppercase tracking-[0.2em] text-[10px] text-[#8B5E35] font-medium shrink-0">
                    Western Ghats &middot; Kerala
                  </span>
                  <p className="font-serif italic text-sm sm:text-base text-[#183D2B] text-right">
                    {about.storyQuote || "South India, experienced at a thoughtful pace."}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-[1px] w-6 bg-[#8B5E35]/60" />
                  <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#8B5E35] font-medium">
                    {about.storyBadge || "Our Story"}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-serif text-[#183D2B] font-normal leading-[1.18] line-clamp-3 break-words">
                  {about.storyTitle || "Thoughtful journeys away from rushed tour circuits."}
                </h3>
                <p className="text-base sm:text-[17px] lg:text-lg text-[#242424]/80 font-light leading-relaxed max-w-2xl line-clamp-5 break-words">
                  {about.storyDescription ||
                    "Travel should be designed around the traveller, not the other way around. As an owner-led boutique travel company based in Calicut (Kozhikode), Journeys by Jibu Thomas specialises in personalised, private, chauffeur-driven journeys across Kerala and South India—shaped around your pace, comfort level, stays across budgets, and genuine local encounters."}
                </p>

                {/* Minimal Factual Editorial Pillars Strip */}
                <div className="flex flex-wrap items-center gap-6 sm:gap-10 py-5 border-y border-[#E9E0D2]/90">
                  {displayStats.map((st: any, sIdx: number) => (
                    <React.Fragment key={sIdx}>
                      {sIdx > 0 && <div className="w-[1px] h-9 bg-[#E9E0D2] hidden sm:block" />}
                      <div>
                        <p className="font-serif text-2xl sm:text-[1.75rem] text-[#183D2B] font-light">{st.value}</p>
                        <p className="text-[11px] text-[#8B5E35] uppercase tracking-wider mt-0.5">{st.label}</p>
                      </div>
                    </React.Fragment>
                  ))}
                </div>

                <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <Link
                    prefetch={true}
                    href="/about#story"
                    className="btn-kinetic group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#183D2B] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold cursor-pointer"
                  >
                    <span>Read Our Full Story</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link
                    href="/plan-your-journey"
                    className="inline-flex items-center justify-center gap-1.5 px-6 py-3.5 rounded-full border border-[#183D2B]/25 text-[#183D2B] text-xs uppercase tracking-widest font-semibold hover:bg-[#183D2B]/5 transition-colors"
                  >
                    <span>Plan Your Journey</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: MEET JIBU THOMAS */}
          {activeTab === "jibu" && (
            <motion.div
              key="jibu"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              <div className="lg:col-span-5 group">
                {founderPortraitUrl ? (
                  <>
                    <div className="relative max-w-[490px] mx-auto lg:mx-0">
                      <div className="relative p-2.5 sm:p-3 rounded-t-full rounded-b-none border border-[#8B5E35]/35 bg-[#FFFCF5] shadow-[0_18px_45px_rgba(24,61,43,0.09)] transition-colors duration-500 group-hover:border-[#183D2B]/60">
                        <PhotoReveal className="relative h-[390px] sm:h-[470px] lg:h-[490px] rounded-t-full rounded-b-none overflow-hidden bg-[#183D2B] [transform:translateZ(0)]">
                          <ParallaxPhoto className="w-full h-full relative">
                            {founderPortraitUrl.toLowerCase().endsWith(".svg") ? (
                              <img
                                src={founderPortraitUrl}
                                alt={siteConfig.founderMedia.portraitAlt}
                                className="w-full h-full object-cover object-top media-film-hover"
                              />
                            ) : (
                              <Image
                                src={founderPortraitUrl}
                                alt={siteConfig.founderMedia.portraitAlt}
                                fill
                                sizes="(max-width: 1024px) 100vw, 45vw"
                                className="object-cover object-top media-film-hover"
                              />
                            )}
                          </ParallaxPhoto>
                        </PhotoReveal>
                      </div>
                    </div>
                    <div className="mt-4 max-w-[490px] mx-auto lg:mx-0 flex items-center justify-between text-xs">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#8B5E35] font-medium">
                        {about.jibuBadge || "Founder & Travel Curator"}
                      </span>
                      <span className="font-serif italic text-base sm:text-lg text-[#183D2B]">Jibu Thomas</span>
                    </div>
                  </>
                ) : (
                  <div className="max-w-[490px] mx-auto lg:mx-0 p-8 sm:p-10 rounded-2xl bg-[#183D2B] text-[#FFFCF5] border border-[#8B5E35]/40 space-y-6">
                    <div className="flex items-center justify-between border-b border-white/15 pb-4">
                      <span className="font-serif text-3xl text-[#E9E0D2] italic">JT</span>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#E9E0D2]/80">
                        {siteConfig.brand.homeBase}
                      </span>
                    </div>
                    <blockquote className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#FFFCF5]/95">
                      &ldquo;{about.jibuSubtitle || "Every journey carrying my name receives my personal attention from initial route ideas through your return flight."}&rdquo;
                    </blockquote>
                    <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs">
                      <span className="uppercase tracking-[0.2em] text-[#E9E0D2] font-medium">
                        {about.jibuBadge || "Founder & Travel Curator"}
                      </span>
                      <span className="font-serif text-base text-white">Jibu Thomas</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-[1px] w-6 bg-[#8B5E35]/60" />
                  <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#8B5E35] font-medium">
                    Meet Jibu Thomas
                  </span>
                </div>
                <h3 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-serif text-[#183D2B] font-normal leading-[1.18] line-clamp-3 break-words">
                  {about.jibuTitle && !/two decades/i.test(about.jibuTitle)
                    ? about.jibuTitle
                    : "Personal oversight from first conversation to departure."}
                </h3>
                <p className="text-base sm:text-[17px] lg:text-lg text-[#242424]/80 font-light leading-relaxed max-w-2xl line-clamp-5 break-words">
                  {about.jibuDescription && !/24\/7|two decades|inspects every/i.test(about.jibuDescription)
                    ? about.jibuDescription
                    : "Jibu personally listens to your interests, pace, comfort requirements, and preferred budget before curating a tailored route with an experienced private chauffeur—backed by personalised assistance before, during, and throughout your journey, with dedicated on-trip support."}
                </p>

                <div className="flex flex-wrap items-center gap-6 sm:gap-10 py-5 border-y border-[#E9E0D2]/90">
                  {displayStats.map((st: any, sIdx: number) => (
                    <React.Fragment key={sIdx}>
                      {sIdx > 0 && <div className="w-[1px] h-9 bg-[#E9E0D2] hidden sm:block" />}
                      <div>
                        <p className="font-serif text-2xl sm:text-[1.75rem] text-[#183D2B] font-light">{st.value}</p>
                        <p className="text-[11px] text-[#8B5E35] uppercase tracking-wider mt-0.5">{st.label}</p>
                      </div>
                    </React.Fragment>
                  ))}
                </div>

                <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <Link
                    prefetch={true}
                    href="/about#jibu"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer"
                  >
                    <span>Meet Jibu Thomas</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/plan-your-journey"
                    className="inline-flex items-center justify-center gap-1.5 px-6 py-3.5 rounded-full border border-[#183D2B]/25 text-[#183D2B] text-xs uppercase tracking-widest font-semibold hover:bg-[#183D2B]/5 transition-colors"
                  >
                    <span>Start a Conversation</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: OUR TRAVEL PHILOSOPHY */}
          {activeTab === "philosophy" && (
            <motion.div
              key="philosophy"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
                {[
                  {
                    num: "01",
                    title: "Unhurried Travel Pace",
                    desc: "Unhurried multi-night stays allow time to settle into highland mornings, quiet canals, and coastal evenings.",
                  },
                  {
                    num: "02",
                    title: "Authentic Cultural Depth",
                    desc: "Meaningful introductions to plantation hosts, local kitchens, heritage architecture, and coastal crafts.",
                  },
                  {
                    num: "03",
                    title: "Privately Tailored",
                    desc: "Designed from scratch around your travel dates, group makeup, comfort preferences, and curiosities.",
                  },
                  {
                    num: "04",
                    title: "Respect for Place",
                    desc: "Thoughtful partnerships with independent properties, community hosts, and natural landscapes across South India.",
                  },
                ].map((p) => (
                  <div key={p.num} className="pt-5 border-t border-[#E9E0D2] space-y-2">
                    <span className="font-serif italic text-xl text-[#8B5E35] block">{p.num}</span>
                    <h4 className="font-serif text-xl text-[#183D2B]">{p.title}</h4>
                    <p className="text-xs sm:text-sm text-[#242424]/75 font-light leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center pt-2">
                <Link
                  prefetch={true}
                  href="/about#philosophy"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer"
                >
                  <span>Explore Our Philosophy</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          )}

          {/* TAB 4: WHY TRAVEL WITH US */}
          {activeTab === "whyUs" && (
            <motion.div
              key="whyUs"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                {[
                  {
                    title: "Built Around Your Group",
                    desc: "Every route is shaped around your flight schedule, walking comfort, and travel priorities rather than fixed group departures.",
                  },
                  {
                    title: "Experienced Private Chauffeurs",
                    desc: "Well-maintained air-conditioned vehicles paired with courteous, English-speaking chauffeurs familiar with scenic backroads.",
                  },
                  {
                    title: "Handpicked Character Stays",
                    desc: "Tea estate bungalows, heritage homes, serene backwater retreats, and coastal properties chosen for warmth and setting.",
                  },
                  {
                    title: "Clear, Honest Advice",
                    desc: "Practical routing guidance on driving times, regional seasons, and what truly fits your itinerary—never scripted tourist stops.",
                  },
                  {
                    title: "Personal Support From Jibu",
                    desc: "Direct guidance before you arrive and ongoing support from Jibu throughout your journey across South India.",
                  },
                  {
                    title: "Regional Insight Beyond Guidebooks",
                    desc: "Lesser-visited spice hills, coastal towns like Kozhikode and Bekal, and calm stops matched to your travel style.",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="pt-5 border-t border-[#E9E0D2] space-y-1.5">
                    <h4 className="font-serif text-lg text-[#183D2B] font-medium">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-[#242424]/75 font-light leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center pt-2">
                <Link
                  prefetch={true}
                  href="/about#why-us"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer"
                >
                  <span>Explore How We Work</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
