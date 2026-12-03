"use client";

import React, { useMemo } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { isGenuinePublishedReview } from "@/lib/businessConfig";
import { VERIFIED_REVIEWS_DATA } from "@/data/reviews";
import { siteConfig } from "@/config/siteConfig";
import { SectionHeader, StaggerItem } from "./motion/EditorialReveal";

export interface ReviewItem {
  id: string;
  _id?: string;
  name?: string;
  author?: string;
  location?: string;
  rating: number;
  date?: string;
  relativeTime?: string;
  source?: string;
  sourceLabel?: string;
  tripType?: string;
  excerpt?: string;
  text?: string;
  link?: string;
  sourceUrl?: string;
  status?: "published" | "draft";
  isVerifiedGenuine?: boolean;
}

export const REVIEWS_DATA = VERIFIED_REVIEWS_DATA;

export default function GoogleReviews() {
  const content = useWebsiteContent();

  const reviews: ReviewItem[] = useMemo(() => {
    // Prefer verified data file entries if populated, plus verified CMS reviews
    const fromDataFile: ReviewItem[] = VERIFIED_REVIEWS_DATA.map((r) => ({
      id: r.id,
      name: r.name,
      author: r.name,
      rating: r.rating,
      date: r.date,
      relativeTime: r.date,
      source: r.source,
      sourceLabel: r.source,
      excerpt: r.excerpt,
      text: r.excerpt,
      link: r.link,
      sourceUrl: r.link,
      isVerifiedGenuine: true,
      status: "published",
    }));

    const fromCms = Array.isArray(content?.reviews)
      ? (content.reviews as ReviewItem[]).filter((rev) => isGenuinePublishedReview(rev))
      : [];

    return [...fromDataFile, ...fromCms];
  }, [content?.reviews]);

  const hasProfileLinks = Boolean(
    siteConfig.reviewProfiles.googleBusinessProfileUrl || siteConfig.reviewProfiles.tripAdvisorUrl
  );

  // Gracefully hide the section when zero verified guest reviews AND zero profile links exist
  if (reviews.length === 0 && !hasProfileLinks) {
    return null;
  }

  return (
    <section id="reviews" className="pt-12 sm:pt-16 pb-14 sm:pb-16 bg-[#FFFCF5] relative">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="Guest Reflections"
          heading={
            <>
              Words from Travellers Who{" "}
              <span className="editorial-accent">Journeyed With Jibu</span>
            </>
          }
          rightSlot={
            hasProfileLinks ? (
              <div className="flex flex-wrap items-center gap-3">
                {siteConfig.reviewProfiles.googleBusinessProfileUrl && (
                  <a
                    href={siteConfig.reviewProfiles.googleBusinessProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-[#183D2B] hover:text-[#8B5E35] transition-colors"
                  >
                    <span>Google Business Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {siteConfig.reviewProfiles.tripAdvisorUrl && (
                  <a
                    href={siteConfig.reviewProfiles.tripAdvisorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-[#183D2B] hover:text-[#8B5E35] transition-colors"
                  >
                    <span>TripAdvisor</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ) : undefined
          }
          className="mb-8 sm:mb-10"
        />

        {reviews.length > 0 && (
          <div className="editorial-focus-group grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((rev, index) => {
              const itemKey = rev.id || rev._id || `rev-${index}`;
              const displayName = rev.name || rev.author || "Guest";
              const displayExcerpt = rev.excerpt || rev.text || "";
              const displaySource = rev.source || rev.sourceLabel || rev.tripType || "Guest Reflection";
              const displayDate = rev.date || rev.relativeTime || "";
              const displayLink = rev.link || rev.sourceUrl;

              return (
                <StaggerItem key={itemKey} index={index}>
                  <div className="editorial-focus-card center-rule-hover pt-6 border-t border-[#E9E0D2] flex flex-col justify-between space-y-5 h-full">
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#8B5E35] font-medium">
                          {displaySource}
                        </span>

                        <div className="flex items-center gap-0.5 shrink-0" aria-label={`${rev.rating} out of 5 stars`}>
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`w-3 h-3 ${
                                s <= rev.rating
                                  ? "fill-[#8B5E35] text-[#8B5E35]"
                                  : "fill-[#E9E0D2] text-[#E9E0D2]"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <p className="font-serif text-base sm:text-lg leading-relaxed text-[#183D2B]/90 font-normal break-words">
                        &ldquo;{displayExcerpt}&rdquo;
                      </p>
                    </div>

                    <div className="pt-2 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-sans font-medium text-[#183D2B]">{displayName}</p>
                        {rev.location && (
                          <p className="text-[11px] text-[#242424]/75 font-light">{rev.location}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {displayDate && (
                          <span className="text-[11px] text-[#242424]/75 font-light">{displayDate}</span>
                        )}
                        {displayLink && (
                          <a
                            href={displayLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Read review by ${displayName} on ${displaySource}`}
                            className="text-[#8B5E35] hover:text-[#183D2B]"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
