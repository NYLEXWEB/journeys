"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
} from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { HeadingReveal, TextReveal, PhotoReveal, ParallaxPhoto } from "./motion/EditorialReveal";

export default function AboutUs() {
  const content = useWebsiteContent();
  const about = content?.about || {};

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
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 sm:pb-7 border-b border-[#E9E0D2]">
            <div className="space-y-2.5">
              <TextReveal>
                <span className="text-[11px] font-sans tracking-[0.22em] uppercase text-[#8B5E35] font-medium block">
                  Our Approach
                </span>
              </TextReveal>
              <HeadingReveal delay={0.08}>
                <h2 className="editorial-heading text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl">
                  South India, experienced with <span className="editorial-accent">warmth &amp; clarity</span>
                </h2>
              </HeadingReveal>
            </div>
            <TextReveal delay={0.14} className="self-start md:self-end">
              <p className="text-xs sm:text-sm font-light text-[#242424]/75 max-w-md leading-relaxed">
                Personally planned routes across Kerala and South India&apos;s Western Ghats, tranquil backwaters, and historic coasts.
              </p>
            </TextReveal>
          </div>
        </div>

        {/* Tab Navigation Bar with fluid sliding underline */}
        <TextReveal delay={0.1} className="w-full overflow-x-auto no-scrollbar mb-8 sm:mb-10 pb-1">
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
                      : "text-[#242424]/60 hover:text-[#183D2B]"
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
        <AnimatePresence mode="wait">
          {/* TAB 1: OUR STORY */}
          {activeTab === "story" && (
            <motion.div
              key="story"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-5 group">
                <div className="max-w-[440px] mx-auto lg:mx-0 p-2 sm:p-2.5 rounded-t-full rounded-b-none border border-[#8B5E35]/35 bg-[#FFFCF5] shadow-[0_18px_45px_rgba(24,61,43,0.09)] transition-colors duration-500 group-hover:border-[#183D2B]/60">
                  <PhotoReveal className="relative h-[360px] sm:h-[430px] rounded-t-full rounded-b-none overflow-hidden bg-[#E9E0D2]/40 [transform:translateZ(0)]">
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
                <div className="mt-3.5 max-w-[440px] mx-auto lg:mx-0 flex items-center justify-between text-xs text-[#242424]/70">
                  <span className="uppercase tracking-[0.2em] text-[10px] text-[#8B5E35] font-medium">
                    Western Ghats &middot; Kerala
                  </span>
                  <p className="font-serif italic text-sm text-[#183D2B]">
                    {about.storyQuote || "South India, experienced at a thoughtful pace."}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#8B5E35] font-medium block">
                  {about.storyBadge || "Our Story"}
                </span>
                <h3 className="text-2xl sm:text-4xl font-serif text-[#183D2B] font-normal leading-snug">
                  {about.storyTitle || "Thoughtful journeys away from rushed tour circuits."}
                </h3>
                <p className="text-sm sm:text-base text-[#242424]/80 font-light leading-relaxed max-w-2xl">
                  {about.storyDescription ||
                    "Journeys by Jibu Thomas was founded to share Kerala and South India at a human pace. Raised along these waterways and highland roads, Jibu crafts private itineraries shaped around unhurried stays, welcoming local hosts, and genuine encounters."}
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    prefetch={true}
                    href="/about#story"
                    className="btn-kinetic group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#183D2B] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold cursor-pointer"
                  >
                    <span>Read Our Full Story</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link
                    href="/plan-your-journey"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full border border-[#183D2B]/25 text-[#183D2B] text-xs uppercase tracking-widest font-semibold hover:bg-[#183D2B]/5 transition-colors"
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
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-5 group">
                <div className="max-w-[440px] mx-auto lg:mx-0 p-2 sm:p-2.5 rounded-t-full rounded-b-none border border-[#8B5E35]/35 bg-[#FFFCF5] shadow-[0_18px_45px_rgba(24,61,43,0.09)] transition-colors duration-500 group-hover:border-[#183D2B]/60">
                  <PhotoReveal className="relative h-[370px] sm:h-[440px] rounded-t-full rounded-b-none overflow-hidden bg-[#E9E0D2]/40 [transform:translateZ(0)]">
                    <ParallaxPhoto className="w-full h-full relative">
                      <Image
                        src={about.jibuImage || "/images/generated/fort-kochi-heritage.webp"}
                        alt="Jibu Thomas - Founder of Journeys by Jibu Thomas"
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover object-top media-film-hover"
                      />
                    </ParallaxPhoto>
                  </PhotoReveal>
                </div>
                <div className="mt-3.5 max-w-[440px] mx-auto lg:mx-0 flex items-center justify-between text-xs">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8B5E35] font-medium">
                    {about.jibuBadge || "Founder · Lead Travel Planner"}
                  </span>
                  <span className="font-serif italic text-base text-[#183D2B]">Jibu Thomas</span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#8B5E35] font-medium block">
                  Meet Jibu Thomas
                </span>
                <h3 className="text-2xl sm:text-4xl font-serif text-[#183D2B] font-normal leading-snug">
                  {about.jibuTitle && !/two decades/i.test(about.jibuTitle)
                    ? about.jibuTitle
                    : "Personal oversight from first conversation to departure."}
                </h3>
                <p className="text-sm sm:text-base text-[#242424]/80 font-light leading-relaxed max-w-2xl">
                  {about.jibuDescription && !/24\/7|two decades|inspects every/i.test(about.jibuDescription)
                    ? about.jibuDescription
                    : "Jibu personally reviews your interests, curates a tailored route across stays he trusts, and pairs your journey with an experienced private chauffeur. Throughout your trip, direct personal support from Jibu keeps logistics calm and effortless."}
                </p>

                <div className="flex flex-wrap items-center gap-6 sm:gap-8 py-4 border-y border-[#E9E0D2]">
                  {displayStats.map((st: any, sIdx: number) => (
                    <React.Fragment key={sIdx}>
                      {sIdx > 0 && <div className="w-[1px] h-8 bg-[#E9E0D2] hidden sm:block" />}
                      <div>
                        <p className="font-serif text-xl sm:text-2xl text-[#183D2B] font-light">{st.value}</p>
                        <p className="text-[10px] text-[#8B5E35] uppercase tracking-wider mt-0.5">{st.label}</p>
                      </div>
                    </React.Fragment>
                  ))}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    prefetch={true}
                    href="/about#jibu"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer"
                  >
                    <span>Meet Jibu Thomas</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/plan-your-journey"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full border border-[#183D2B]/25 text-[#183D2B] text-xs uppercase tracking-widest font-semibold hover:bg-[#183D2B]/5 transition-colors"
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
                    desc: "Well-maintained air-conditioned vehicles paired with courteous, English-speaking drivers familiar with scenic backroads.",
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
    </section>
  );
}
