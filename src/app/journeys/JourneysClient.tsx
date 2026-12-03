"use client";

import React, { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Map,
  HandHeart,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { SIGNATURE_JOURNEYS, type JourneyFilterCategory } from "@/data/journeys";
import { resolveFounderPortrait } from "@/config/siteConfig";
import {
  buildWhatsAppUrl,
  isPubliclyPublished,
  resolveContactInfo,
} from "@/lib/businessConfig";

const STATIC_JOURNEY_MAP = new globalThis.Map(SIGNATURE_JOURNEYS.map((j) => [j.id, j]));

const JOURNEY_FILTER_TABS: { id: JourneyFilterCategory; label: string }[] = [
  { id: "all", label: "All Journeys" },
  { id: "classic", label: "Classic" },
  { id: "couples", label: "Couples" },
  { id: "family", label: "Family" },
  { id: "senior", label: "Senior" },
  { id: "solo", label: "Solo" },
  { id: "nature", label: "Nature" },
  { id: "heritage", label: "Heritage" },
  { id: "slow-travel", label: "Slow Travel" },
  { id: "short-breaks", label: "Short Breaks" },
];

export default function JourneysClient() {
  const [selectedCategory, setSelectedCategory] = useState<JourneyFilterCategory>("all");
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content.contactInfo);
  const founderPortrait = resolveFounderPortrait(content.about?.jibuImage);

  const journeysData = useMemo(() => {
    const raw = content.journeys?.length ? content.journeys : SIGNATURE_JOURNEYS;
    return raw
      .filter((j: any) => isPubliclyPublished(j))
      .map((j: any) => {
        const lookupId = j.id === "nature-wildlife-circuit" ? "nature-wildlife" : j.id;
        const fallback = STATIC_JOURNEY_MAP.get(lookupId);
        return {
          ...fallback,
          ...j,
          bestFor: j.bestFor || fallback?.bestFor,
          stayStyle: j.stayStyle || fallback?.stayStyle,
          pace: j.pace || fallback?.pace,
          categories: Array.isArray(j.categories) && j.categories.length > 0
            ? j.categories
            : fallback?.categories || [],
        };
      });
  }, [content.journeys]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash.replace("#", "");
      setSelectedCategory("all");
      setTimeout(() => {
        let el = document.getElementById(hash);
        if (!el) {
          const matched = journeysData.find(
            (j: any) => j.id === hash || (j.aliases && j.aliases.includes(hash))
          );
          if (matched) el = document.getElementById(matched.id);
        }
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 250);
    }
  }, [journeysData]);

  const matchesJourneyCategory = (j: any, catId: JourneyFilterCategory) => {
    if (catId === "all") return true;
    if (Array.isArray(j.categories) && j.categories.includes(catId)) return true;
    return j.category === catId;
  };

  const categories = useMemo(
    () =>
      JOURNEY_FILTER_TABS.map((tab) => ({
        ...tab,
        count:
          tab.id === "all"
            ? journeysData.length
            : journeysData.filter((j: any) => matchesJourneyCategory(j, tab.id)).length,
      })).filter((tab) => tab.id === "all" || tab.count > 0),
    [journeysData]
  );

  const filteredJourneys =
    selectedCategory === "all"
      ? journeysData
      : journeysData.filter((j: any) => matchesJourneyCategory(j, selectedCategory));

  const jibuGeneralWhatsApp = buildWhatsAppUrl(
    contact,
    "Hello Jibu, I am interested in planning a tailored journey to Kerala or South India."
  );

  return (
    <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
      <div>
        <Link
          href="/#journeys"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B5E35] hover:text-[#183D2B] transition-colors font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Home</span>
        </Link>
      </div>

      {/* Editorial Header */}
      <header className="max-w-4xl space-y-4 pb-6 border-b border-[#E9E0D2]">
        <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#8B5E35] font-medium block">
          Tailored Itineraries
        </span>
        <h1 className="editorial-heading text-4xl sm:text-6xl">
          Journeys,{" "}
          <span className="editorial-accent">
            never packages
          </span>
        </h1>
        <p className="text-base sm:text-xl text-[#242424]/80 font-light leading-relaxed pt-2">
          We do not run fixed-departure coach tours or rigid group schedules. Every route below serves as inspiration—adapted around your arrival dates, preferred travel pace, accommodation style, and personal interests.
        </p>

        {/* Founder Quote Strip */}
        <div className="mt-8 p-6 rounded-2xl bg-white border border-[#E9E0D2] flex flex-col sm:flex-row items-start sm:items-center gap-5">
          {founderPortrait ? (
            <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-[#E9E0D2] bg-[#183D2B]">
              {founderPortrait.toLowerCase().endsWith(".svg") ? (
                <img
                  src={founderPortrait}
                  alt="Jibu Thomas — Founder of Journeys by Jibu Thomas"
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <Image
                  src={founderPortrait}
                  alt="Jibu Thomas — Founder of Journeys by Jibu Thomas"
                  fill
                  className="object-cover object-top"
                />
              )}
            </div>
          ) : (
            <div
              className="w-16 h-16 rounded-full shrink-0 border border-[#E9E0D2] bg-[#183D2B] text-[#FFFCF5] flex items-center justify-center font-serif text-lg tracking-wider"
              aria-hidden="true"
            >
              JT
            </div>
          )}
          <div className="space-y-1.5">
            <p className="font-serif italic text-base sm:text-lg text-[#183D2B] leading-snug">
              &ldquo;The biggest mistake people make in Kerala is rushing between destinations. South India is best absorbed slowly—one highland morning and one quiet canal at a time.&rdquo;
            </p>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B5E35] font-semibold">
              <span>Jibu Thomas</span>
              <span>&bull;</span>
              <span>Founder</span>
            </div>
          </div>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
        {categories.map((tab) => (
          <button
            key={tab.id}
            type="button"
            suppressHydrationWarning
            onClick={() => setSelectedCategory(tab.id)}
            className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-colors whitespace-nowrap cursor-pointer border ${
              selectedCategory === tab.id
                ? "bg-[#183D2B] text-[#FFFCF5] border-[#183D2B]"
                : "bg-white border-[#E9E0D2] text-[#242424]/75 hover:border-[#183D2B] hover:text-[#183D2B]"
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Journeys Alternating Showcase List */}
      <div className="space-y-16 sm:space-y-20">
        {filteredJourneys.map((journey: any, idx: number) => {
          const isEven = idx % 2 === 1;
          const cardWhatsApp = buildWhatsAppUrl(
            contact,
            `Hello Jibu, I am interested in tailoring the "${journey.title}" (${journey.duration}).`
          );

          return (
            <article
              key={journey.id}
              id={journey.id}
              className="scroll-mt-32 pb-14 sm:pb-16 border-b border-[#E9E0D2] last:border-b-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div
                  className={`lg:col-span-5 relative h-[340px] sm:h-[420px] lg:h-[470px] rounded-2xl overflow-hidden border border-[#E9E0D2] bg-[#183D2B] ${
                    isEven ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={journey.image || "/images/generated/fort-kochi-heritage.webp"}
                    alt={journey.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3.5 py-1.5 rounded-full bg-[#FFFCF5]/95 text-[10px] uppercase font-bold tracking-wider text-[#183D2B] inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#8B5E35]" />
                      {journey.duration}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <span className="text-[10px] uppercase tracking-widest text-[#E9E0D2] font-semibold block mb-1">
                      Sample Route
                    </span>
                    <p className="text-xs text-white/95 font-serif leading-snug line-clamp-2 break-words">
                      {Array.isArray(journey.route)
                        ? journey.route.join(" → ")
                        : journey.route || ""}
                    </p>
                  </div>
                </div>

                <div className={`lg:col-span-7 space-y-6 ${isEven ? "lg:order-1" : ""}`}>
                  <div>
                    <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-[#8B5E35] font-semibold mb-2">
                      <span>{`Journey ${String(idx + 1).padStart(2, "0")}`}</span>
                      <span>&bull;</span>
                      <span>Pace: {journey.pace || "Unhurried"}</span>
                    </div>
                    <h2 className="text-2xl sm:text-4xl font-serif text-[#183D2B] font-light leading-snug break-words">
                      {journey.title}
                    </h2>
                    {(journey.subtitle || journey.shortVibe) && (
                      <p className="font-serif italic text-sm text-[#8B5E35] mt-2 line-clamp-2 break-words">
                        &ldquo;{journey.subtitle || journey.shortVibe}&rdquo;
                      </p>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-[#242424]/85 font-light leading-relaxed line-clamp-5 break-words">
                    {journey.overview}
                  </p>

                  <div className="pt-3 border-t border-[#E9E0D2] space-y-3">
                    <h3 className="text-xs uppercase tracking-widest text-[#183D2B] font-semibold">
                      What your journey could include:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(Array.isArray(journey.highlights) ? journey.highlights : [])
                        .slice(0, 6)
                        .map((hl: any, hIdx: number) => (
                          <div key={hIdx} className="flex items-start gap-2 text-xs text-[#242424]/80 break-words min-w-0">
                            <CheckCircle2 className="w-4 h-4 text-[#8B5E35] shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </div>
                        ))}
                    </div>
                    {Array.isArray(journey.highlights) && journey.highlights.length > 6 && (
                      <Link
                        href={`/journeys/${journey.id}`}
                        className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-semibold text-[#8B5E35] hover:text-[#183D2B] transition-colors"
                      >
                        <span>+{journey.highlights.length - 6} more highlights in full route</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-[#E9E0D2] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-[#8B5E35] block">
                        Accommodation Style
                      </span>
                      <span className="text-[#183D2B] font-medium block mt-0.5">
                        {journey.stayStyle || "Heritage bungalows & boutique retreats"}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-[#8B5E35] block">
                        Ideal For
                      </span>
                      <span className="text-[#183D2B] font-medium block mt-0.5">
                        {journey.bestFor || "Couples, families & private small groups"}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/journeys/${journey.id}`}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-widest font-semibold transition-colors"
                    >
                      <span>View Full Route Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>

                    <Link
                      href={`/plan-your-journey?journey=${encodeURIComponent(journey.title)}`}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#183D2B]/30 hover:bg-[#183D2B] hover:text-white text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
                    >
                      <span>Tailor This Journey</span>
                    </Link>

                    <a
                      href={cardWhatsApp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 text-xs uppercase tracking-wider font-semibold text-[#183D2B] hover:text-[#8B5E35] transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                      <span>Ask Jibu</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* DEDICATED BESPOKE PROCESS SECTION */}
      <section id="bespoke" className="scroll-mt-32 pt-10 border-t border-[#E9E0D2] space-y-10">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[#8B5E35] font-semibold block">
            HOW BESPOKE PLANNING WORKS
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#183D2B] font-light">
            Designed around your travel pace.
          </h2>
          <p className="text-sm sm:text-base text-[#242424]/80 font-light leading-relaxed">
            Every custom itinerary balances arrival timing, preferred hotel comfort, realistic scenic road distances, and quiet moments along the way.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="pt-5 border-t border-[#E9E0D2] space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-serif italic text-2xl text-[#8B5E35]">01</span>
              <Map className="w-4 h-4 text-[#8B5E35]" />
            </div>
            <h3 className="text-xl font-serif text-[#183D2B]">100% Tailor-Made Routes</h3>
            <p className="text-xs sm:text-sm text-[#242424]/75 font-light leading-relaxed">
              Every route is adjusted around your arrival airport, travel month, group composition, and special interests.
            </p>
          </div>

          <div className="pt-5 border-t border-[#E9E0D2] space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-serif italic text-2xl text-[#8B5E35]">02</span>
              <Clock className="w-4 h-4 text-[#8B5E35]" />
            </div>
            <h3 className="text-xl font-serif text-[#183D2B]">Unhurried Travel Pace</h3>
            <p className="text-xs sm:text-sm text-[#242424]/75 font-light leading-relaxed">
              We recommend multi-night stays where possible so mornings remain calm and road fatigue never sets in.
            </p>
          </div>

          <div className="pt-5 border-t border-[#E9E0D2] space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-serif italic text-2xl text-[#8B5E35]">03</span>
              <HandHeart className="w-4 h-4 text-[#8B5E35]" />
            </div>
            <h3 className="text-xl font-serif text-[#183D2B]">Personal Support From Jibu</h3>
            <p className="text-xs sm:text-sm text-[#242424]/75 font-light leading-relaxed">
              Speak directly with Jibu Thomas while refining your itinerary and stay connected during your travels.
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-10 rounded-2xl bg-[#183D2B] text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-serif font-light text-[#FFFCF5]">
              Ready to shape your South India route?
            </h3>
            <p className="text-xs sm:text-sm text-[#E9E0D2]/85 font-light max-w-xl">
              Share your travel dates and priorities in our guided four-step planner, or start a conversation with Jibu.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/plan-your-journey"
              className="px-7 py-3.5 rounded-full bg-[#FFFCF5] hover:bg-[#E9E0D2] text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
            >
              Plan Your Journey
            </Link>
            <a
              href={jibuGeneralWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-white text-xs uppercase tracking-widest font-semibold transition-colors flex items-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4 fill-white" />
              <span>WhatsApp Jibu</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
