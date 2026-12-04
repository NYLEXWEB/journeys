"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bed, Check, MapPin, X } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { buildWhatsAppUrl, type ResolvedContactInfo } from "@/lib/businessConfig";
import { StaggerItem } from "./motion/EditorialReveal";

export interface StayDisplayItem {
  id: string;
  _id?: string;
  name: string;
  location: string;
  destinationId?: string;
  category?: string;
  shortVibe?: string;
  overview?: string;
  description?: string;
  highlights?: string[];
  image?: string;
  status?: "published" | "draft";
}

interface HandpickedStaysProps {
  stays: StayDisplayItem[];
  contact: ResolvedContactInfo;
  maxInitialCount?: number;
  variant?: "embedded" | "standalone";
}

export default function HandpickedStays({
  stays,
  contact,
  maxInitialCount = 6,
  variant = "embedded",
}: HandpickedStaysProps) {
  const [selectedStay, setSelectedStay] = useState<StayDisplayItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [showAll, setShowAll] = useState(false);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    stays.forEach((s) => {
      const cat = (s.category || "Heritage Stay").trim();
      counts.set(cat, (counts.get(cat) || 0) + 1);
    });
    return Array.from(counts.entries()).map(([label, count]) => ({ label, count }));
  }, [stays]);

  const filteredStays = useMemo(() => {
    if (activeCategory === "all") return stays;
    return stays.filter((s) => (s.category || "Heritage Stay").trim() === activeCategory);
  }, [stays, activeCategory]);

  const visibleStays = showAll
    ? filteredStays
    : filteredStays.slice(0, maxInitialCount);

  useEffect(() => {
    if (!selectedStay) return;
    document.body.classList.add("modal-open");
    document.documentElement.classList.add("modal-open");

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedStay(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.classList.remove("modal-open");
      document.documentElement.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedStay]);

  if (!stays || stays.length === 0) return null;

  return (
    <div
      id="stays"
      className={
        variant === "embedded"
          ? "mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-[#E9E0D2]"
          : "space-y-8"
      }
    >
      {/* Editorial Section Intro */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
        <div className="max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#8B5E35]/70" />
            <span className="text-[11px] font-sans tracking-[0.22em] uppercase text-[#8B5E35] font-medium">
              Handpicked Stays &amp; Retreats
            </span>
          </div>
          <h3 className="editorial-heading text-2xl sm:text-3xl lg:text-[2.35rem]">
            Intimate Bungalows, Retreats &amp;{" "}
            <span className="editorial-accent">Heritage Homes</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#242424]/75 font-light leading-relaxed max-w-xl">
            Selected independently for atmosphere, quiet surroundings, and warm regional hosting across Kerala and neighbouring South India.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/plan-your-journey"
            className="btn-kinetic group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] text-[#FFFCF5] text-[11px] uppercase tracking-[0.18em] font-semibold"
          >
            <span>Request Stay Ideas</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      {/* Category Filter Pills (shown cleanly only when > 1 stay category exists and >= 4 stays) */}
      {stays.length >= 4 && categories.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6 sm:mb-8">
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setShowAll(false);
            }}
            className={`px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-medium transition-colors whitespace-nowrap cursor-pointer border ${
              activeCategory === "all"
                ? "bg-[#183D2B] text-[#FFFCF5] border-[#183D2B]"
                : "bg-white text-[#183D2B] border-[#E9E0D2] hover:border-[#8B5E35]"
            }`}
          >
            All Stays ({stays.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.label}
              type="button"
              onClick={() => {
                setActiveCategory(cat.label);
                setShowAll(false);
              }}
              className={`px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-medium transition-colors whitespace-nowrap cursor-pointer border ${
                activeCategory === cat.label
                  ? "bg-[#183D2B] text-[#FFFCF5] border-[#183D2B]"
                  : "bg-white text-[#183D2B] border-[#E9E0D2] hover:border-[#8B5E35]"
              }`}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>
      )}

      {/* Uniform-Height Architectural Folio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {visibleStays.map((stay, idx) => {
          const fullText = (stay.overview || stay.description || stay.shortVibe || "").trim();
          const hasExtraDetails =
            fullText.length > 135 ||
            (Array.isArray(stay.highlights) && stay.highlights.filter(Boolean).length > 0);
          const highlightsList = Array.isArray(stay.highlights)
            ? stay.highlights.filter(Boolean)
            : [];

          return (
            <StaggerItem key={stay.id || stay._id || idx} index={idx}>
              <article className="group h-full bg-white border border-[#E9E0D2] hover:border-[#8B5E35]/60 transition-all duration-400 flex flex-col relative shadow-[0_10px_28px_rgba(24,61,43,0.04)] hover:shadow-[0_18px_42px_rgba(24,61,43,0.09)]">
                {/* Architectural Photo Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#183D2B]/10 border-b border-[#E9E0D2]">
                  <Image
                    src={stay.image || "/images/ways-to-travel/30.jpg"}
                    alt={`${stay.name} in ${stay.location}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover media-film-hover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 pointer-events-none" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-2.5 py-1 bg-[#FFFCF5]/95 border border-[#E9E0D2] text-[10px] font-sans uppercase tracking-[0.18em] text-[#183D2B] font-semibold truncate max-w-[75%]">
                      {stay.category || "Handpicked Stay"}
                    </span>
                    <span className="px-2 py-1 bg-black/50 backdrop-blur-sm text-[10px] font-serif italic text-[#E9E0D2] shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* Uniform Copy & Action Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4 min-w-0">
                  <div className="space-y-2.5 min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#8B5E35] font-medium min-w-0">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{stay.location}</span>
                    </div>

                    <h4 className="font-serif text-xl sm:text-[1.35rem] text-[#183D2B] font-normal leading-snug line-clamp-2 break-words group-hover:text-[#8B5E35] transition-colors">
                      {stay.name}
                    </h4>

                    {stay.shortVibe && (
                      <p className="font-serif italic text-xs sm:text-[13px] text-[#8B5E35] line-clamp-1 break-words">
                        {stay.shortVibe}
                      </p>
                    )}

                    <p className="text-xs sm:text-[13px] text-[#242424]/75 font-light leading-relaxed line-clamp-3 break-words">
                      {fullText}
                    </p>

                    {highlightsList.length > 0 && (
                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {highlightsList.slice(0, 2).map((hl, hIdx) => (
                          <span
                            key={hIdx}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#FFFCF5] border border-[#E9E0D2] text-[10.5px] text-[#183D2B]/85 max-w-full truncate"
                          >
                            <Check className="w-2.5 h-2.5 text-[#8B5E35] shrink-0" />
                            <span className="truncate">{hl}</span>
                          </span>
                        ))}
                        {highlightsList.length > 2 && (
                          <span className="px-2 py-0.5 text-[10.5px] text-[#8B5E35] font-medium">
                            +{highlightsList.length - 2} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Card Footer Always Aligned */}
                  <div className="pt-4 border-t border-[#E9E0D2]/80 flex items-center justify-between gap-3">
                    {hasExtraDetails ? (
                      <button
                        type="button"
                        onClick={() => setSelectedStay(stay)}
                        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#183D2B] hover:text-[#8B5E35] transition-colors cursor-pointer"
                      >
                        <span>View Stay Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#8B5E35] font-medium">
                        <Bed className="w-3.5 h-3.5" />
                        <span>Curated Selection</span>
                      </span>
                    )}

                    <Link
                      href={`/plan-your-journey?experience=${encodeURIComponent(stay.name)}`}
                      className="text-[11px] uppercase tracking-[0.16em] font-medium text-[#8B5E35] hover:text-[#183D2B] transition-colors shrink-0"
                    >
                      Inquire &rarr;
                    </Link>
                  </div>
                </div>

                {/* Subtle Bottom Bronze Accent Sweep */}
                <div className="h-[2px] w-full bg-[#C49A58] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              </article>
            </StaggerItem>
          );
        })}
      </div>

      {/* Expand / Collapse All Stays on Homepage */}
      {filteredStays.length > maxInitialCount && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#183D2B]/25 bg-white hover:bg-[#183D2B] text-[#183D2B] hover:text-[#FFFCF5] text-xs uppercase tracking-[0.18em] font-semibold transition-all cursor-pointer"
          >
            <span>
              {showAll
                ? "Show Fewer Stays"
                : `View More Stays (${filteredStays.length - maxInitialCount} more)`}
            </span>
          </button>
        </div>
      )}

      {/* Editorial Stay Details Modal (Clean Reading View Without Overflow) */}
      {selectedStay && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedStay(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedStay.name}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFCF5] border border-[#E9E0D2] max-w-2xl w-full max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl my-auto"
          >
            <div className="relative h-56 sm:h-64 w-full shrink-0 bg-[#183D2B]">
              <Image
                src={selectedStay.image || "/images/ways-to-travel/30.jpg"}
                alt={selectedStay.name}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedStay(null)}
                aria-label="Close stay details"
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-[#183D2B] flex items-center justify-center shadow-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 text-white space-y-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#E9E0D2] font-medium block">
                  {selectedStay.category || "Handpicked Stay"} &middot; {selectedStay.location}
                </span>
                <h4 className="font-serif text-2xl sm:text-3xl text-white font-normal leading-tight">
                  {selectedStay.name}
                </h4>
              </div>
            </div>

            <div className="p-5 sm:p-7 overflow-y-auto space-y-5 flex-1">
              {selectedStay.shortVibe && (
                <p className="font-serif italic text-base sm:text-lg text-[#8B5E35] border-b border-[#E9E0D2] pb-3">
                  {selectedStay.shortVibe}
                </p>
              )}

              <p className="text-sm sm:text-[15px] text-[#242424]/85 font-light leading-relaxed whitespace-pre-line">
                {selectedStay.overview || selectedStay.description || selectedStay.shortVibe}
              </p>

              {Array.isArray(selectedStay.highlights) && selectedStay.highlights.filter(Boolean).length > 0 && (
                <div className="pt-2 space-y-2.5">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#183D2B] font-semibold block">
                    What Makes This Stay Special
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedStay.highlights.filter(Boolean).map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 p-3 bg-white border border-[#E9E0D2] text-xs text-[#242424]/85"
                      >
                        <Check className="w-3.5 h-3.5 text-[#8B5E35] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 sm:p-5 border-t border-[#E9E0D2] bg-white flex flex-wrap items-center justify-between gap-3 shrink-0">
              <a
                href={buildWhatsAppUrl(
                  contact,
                  `Hello Jibu, could you share more about including "${selectedStay.name}" (${selectedStay.location}) in our itinerary?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ask Jibu on WhatsApp about ${selectedStay.name}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#183D2B]/25 hover:bg-[#183D2B]/5 text-[#183D2B] text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                <span>Ask Jibu</span>
              </a>

              <Link
                href={`/plan-your-journey?experience=${encodeURIComponent(selectedStay.name)}`}
                onClick={() => setSelectedStay(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                <span>Include in My Route</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
