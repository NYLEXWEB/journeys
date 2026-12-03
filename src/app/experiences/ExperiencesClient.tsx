"use client";

import React, { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Clock,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { EXPERIENCES_DATA, type ExperienceFilterCategory } from "@/data/experiences";
import {
  buildWhatsAppUrl,
  isPubliclyPublished,
  resolveContactInfo,
} from "@/lib/businessConfig";

const STATIC_EXP_MAP = new Map(EXPERIENCES_DATA.map((e) => [e.id, e]));

const EXPERIENCE_ALIAS_MAP: Record<string, string> = {
  "coastal-escapes": "beaches-coastal",
  "culinary-tours": "culinary-food",
  "village-encounters": "village-community",
};

const CATEGORY_OPTIONS: { id: ExperienceFilterCategory; label: string }[] = [
  { id: "all", label: "All Experiences" },
  { id: "waterways", label: "Waterways & Villages" },
  { id: "highlands", label: "Hills & Scenic Drives" },
  { id: "wildlife", label: "Nature & Wildlife" },
  { id: "heritage", label: "Heritage & Arts" },
  { id: "culinary", label: "Food & Markets" },
  { id: "coastal", label: "Beaches & Coast" },
  { id: "wellness", label: "Wellness & Ayurveda" },
];

export default function ExperiencesClient() {
  const [activeCategory, setActiveCategory] = useState<ExperienceFilterCategory>("all");
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content.contactInfo);

  const experiencesData = useMemo(() => {
    const raw = content.experiences?.length ? content.experiences : EXPERIENCES_DATA;
    return raw
      .filter((e: any) => isPubliclyPublished(e))
      .map((e: any) => {
        const canonicalId = EXPERIENCE_ALIAS_MAP[e.id] || e.id;
        const fallback = STATIC_EXP_MAP.get(canonicalId);
        return {
          ...fallback,
          ...e,
          categories:
            Array.isArray(e.categories) && e.categories.length > 0
              ? e.categories
              : fallback?.categories || [],
          suitability: e.suitability || fallback?.suitability,
          seasonality: e.seasonality || fallback?.seasonality,
          bookingNotes: e.bookingConditions || e.bookingNotes || fallback?.bookingNotes,
        };
      });
  }, [content.experiences]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const targetId = window.location.hash.replace("#", "");
      setActiveCategory("all");
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 250);
    }
  }, []);

  const matchesCategory = (exp: any, catId: ExperienceFilterCategory) => {
    if (catId === "all") return true;
    if (Array.isArray(exp.categories) && exp.categories.includes(catId)) return true;
    const cat = String(exp.category || "").toLowerCase();
    return cat === catId || String(exp.id || "").includes(catId);
  };

  const categoriesWithCounts = useMemo(
    () =>
      CATEGORY_OPTIONS.map((c) => ({
        ...c,
        count:
          c.id === "all"
            ? experiencesData.length
            : experiencesData.filter((e: any) => matchesCategory(e, c.id)).length,
      })).filter((c) => c.id === "all" || c.count > 0),
    [experiencesData]
  );

  const filtered =
    activeCategory === "all"
      ? experiencesData
      : experiencesData.filter((e: any) => matchesCategory(e, activeCategory));

  return (
    <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
      <div>
        <Link
          href="/#experiences"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B5E35] hover:text-[#183D2B] transition-colors font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Home</span>
        </Link>
      </div>

      {/* Editorial Header */}
      <header className="max-w-4xl space-y-4 pb-6 border-b border-[#E9E0D2]">
        <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#8B5E35] font-medium block">
          Curated Experiences
        </span>
        <h1 className="editorial-heading text-3xl min-[400px]:text-4xl sm:text-6xl">
          Meaningful Experiences,{" "}
          <span className="editorial-accent">
            At Your Own Pace
          </span>
        </h1>
        <p className="text-base sm:text-xl text-[#242424]/80 font-light leading-relaxed pt-2">
          Walking tea ridges at dawn, drifting quietly down small village canals, learning regional family recipes, and exploring living traditions across South India with local hosts.
        </p>
      </header>

      {/* Dynamic Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
        {categoriesWithCounts.map((tab) => (
          <button
            key={tab.id}
            type="button"
            suppressHydrationWarning
            onClick={() => setActiveCategory(tab.id)}
            className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-colors whitespace-nowrap cursor-pointer border ${
              activeCategory === tab.id
                ? "bg-[#183D2B] text-[#FFFCF5] border-[#183D2B]"
                : "bg-white border-[#E9E0D2] text-[#242424]/75 hover:border-[#183D2B] hover:text-[#183D2B]"
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Experiences Alternating Editorial Showcase */}
      <div className="space-y-14 sm:space-y-18">
        {filtered.map((exp: any, idx: number) => {
          const isEven = idx % 2 === 1;
          const cardWhatsApp = buildWhatsAppUrl(
            contact,
            `Hello Jibu, I am interested in including "${exp.title}" in my Kerala itinerary.`
          );

          return (
            <article
              key={exp.id}
              id={exp.id}
              className="scroll-mt-32 pb-12 sm:pb-16 border-b border-[#E9E0D2] last:border-b-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Visual Image Column */}
                <div
                  className={`lg:col-span-5 relative h-[320px] sm:h-[400px] lg:h-[450px] rounded-2xl overflow-hidden border border-[#E9E0D2] bg-[#183D2B] ${
                    isEven ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={exp.image || "/images/generated/houseboat-backwaters.webp"}
                    alt={exp.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                  {exp.categoryLabel && (
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3.5 py-1.5 rounded-full bg-[#FFFCF5]/95 text-[10px] uppercase font-bold tracking-wider text-[#183D2B]">
                        {exp.categoryLabel}
                      </span>
                    </div>
                  )}

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <span className="text-[11px] uppercase tracking-widest text-[#E9E0D2] font-semibold flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#E9E0D2]" />
                      <span>{exp.location || exp.locations || "Kerala & South India"}</span>
                    </span>
                  </div>
                </div>

                {/* Content Column */}
                <div className={`lg:col-span-7 space-y-6 ${isEven ? "lg:order-1" : ""}`}>
                  <div>
                    <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-[#8B5E35] font-semibold mb-2">
                      <span>{`Theme ${String(idx + 1).padStart(2, "0")}`}</span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{exp.duration || exp.idealDuration || "Customised"}</span>
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-4xl font-serif text-[#183D2B] font-light leading-snug">
                      {exp.title}
                    </h2>
                    {exp.leadQuote && (
                      <p className="font-serif italic text-sm text-[#8B5E35] mt-2">
                        {exp.leadQuote}
                      </p>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-[#242424]/85 font-light leading-relaxed line-clamp-5 break-words">
                    {exp.description}
                  </p>

                  <div className="pt-3 border-t border-[#E9E0D2] space-y-3">
                    <h3 className="text-xs uppercase tracking-widest text-[#183D2B] font-semibold">
                      What to Expect:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(exp.highlights || []).slice(0, 6).map((hl: any, hIdx: number) => (
                        <div key={hIdx} className="flex items-start gap-2 text-xs text-[#242424]/80 break-words min-w-0">
                          <CheckCircle2 className="w-4 h-4 text-[#8B5E35] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                    {(exp.highlights?.length || 0) > 6 && (
                      <Link
                        href={`/experiences/${exp.id}`}
                        className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-semibold text-[#8B5E35] hover:text-[#183D2B] transition-colors"
                      >
                        <span>+{exp.highlights.length - 6} more highlights in full details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>

                  {(exp.insiderTip || exp.seasonality || exp.bookingNotes || exp.suitability) && (
                    <div className="p-4 rounded-xl bg-white border border-[#E9E0D2] text-xs text-[#242424]/80 space-y-2">
                      {(exp.seasonality || exp.suitability) && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pb-2 border-b border-[#E9E0D2]/70">
                          {exp.suitability && (
                            <div>
                              <strong className="text-[#8B5E35] uppercase tracking-wider text-[10px] block">Suitability</strong>
                              <span>{exp.suitability}</span>
                            </div>
                          )}
                          {exp.seasonality && (
                            <div>
                              <strong className="text-[#8B5E35] uppercase tracking-wider text-[10px] block">Seasonality</strong>
                              <span>{exp.seasonality}</span>
                            </div>
                          )}
                        </div>
                      )}
                      {(exp.bookingNotes || exp.insiderTip) && (
                        <div className="flex items-start gap-2.5">
                          <Sparkles className="w-4 h-4 text-[#8B5E35] shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-[#183D2B] font-semibold">Practical Note: </strong>
                            <span>{exp.bookingNotes || exp.insiderTip}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/experiences/${exp.id}`}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-widest font-semibold transition-colors"
                    >
                      <span>View Experience Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>

                    <Link
                      href={`/plan-your-journey?experience=${encodeURIComponent(exp.title)}`}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#183D2B]/30 hover:bg-[#183D2B] hover:text-white text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
                    >
                      <span>Include in Journey</span>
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
    </div>
  );
}
