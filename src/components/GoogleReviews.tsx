"use client";

import React, { useMemo } from "react";
import { Star } from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { isGenuinePublishedReview } from "@/lib/businessConfig";
import { HeadingReveal, TextReveal, StaggerItem } from "./motion/EditorialReveal";

export interface ReviewItem {
  id: string;
  _id?: string;
  author: string;
  avatarInitial?: string;
  avatarColor?: string;
  isLocalGuide?: boolean;
  guideStats?: string;
  location: string;
  rating: number;
  relativeTime: string;
  tripType: string;
  text: string;
  status?: "published" | "draft";
  isVerifiedGenuine?: boolean;
  sourceLabel?: string;
  sourceUrl?: string;
}

export const REVIEWS_DATA: ReviewItem[] = [];

export default function GoogleReviews() {
  const content = useWebsiteContent();

  const reviews: ReviewItem[] = useMemo(() => {
    const raw = (content?.reviews || []) as ReviewItem[];
    return raw.filter((rev) => isGenuinePublishedReview(rev));
  }, [content?.reviews]);

  // Do not display demonstration testimonials or unverified review counts when no verified genuine reviews are published.
  if (reviews.length === 0) {
    return null;
  }

  return (
    <section id="reviews" className="pt-12 sm:pt-16 pb-14 sm:pb-16 bg-[#FFFCF5] relative">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#E9E0D2]">
            <div className="space-y-2.5">
              <TextReveal>
                <span className="text-[11px] font-sans tracking-[0.22em] uppercase text-[#8B5E35] font-medium block">
                  Guest Reflections
                </span>
              </TextReveal>
              <HeadingReveal delay={0.08}>
                <h2 className="editorial-heading text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl">
                  Words from Travellers Who <span className="editorial-accent">Journeyed With Jibu</span>
                </h2>
              </HeadingReveal>
            </div>
            <TextReveal delay={0.14} className="self-start md:self-end">
              <p className="text-xs sm:text-sm font-light text-[#242424]/75 max-w-sm leading-relaxed">
                Shared notes from guests who travelled across Kerala and South India.
              </p>
            </TextReveal>
          </div>
        </div>

        <div className="editorial-focus-group grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((rev, index) => {
            const itemKey = rev.id || rev._id || `rev-${index}`;

            return (
              <StaggerItem key={itemKey} index={index}>
                <div
                  className="editorial-focus-card center-rule-hover pt-6 border-t border-[#E9E0D2] flex flex-col justify-between space-y-5 h-full"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      {rev.tripType ? (
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#8B5E35] font-medium">
                          {rev.tripType}
                        </span>
                      ) : (
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#8B5E35] font-medium">
                          {rev.sourceLabel || "Guest Note"}
                        </span>
                      )}

                      <div className="flex items-center gap-0.5 shrink-0">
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
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-sans font-medium text-[#183D2B]">{rev.author}</p>
                      {rev.location && (
                        <p className="text-[11px] text-[#242424]/55 font-light">{rev.location}</p>
                      )}
                    </div>
                    {rev.relativeTime && (
                      <span className="text-[11px] text-[#242424]/50 font-light">{rev.relativeTime}</span>
                    )}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}
