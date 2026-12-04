"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Quote, Star, X } from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import {
  buildWhatsAppUrl,
  isGenuinePublishedReview,
  resolveContactInfo,
} from "@/lib/businessConfig";
import { VERIFIED_REVIEWS_DATA } from "@/data/reviews";
import { SectionHeader, StaggerItem } from "./motion/EditorialReveal";
import { GoogleOfficialIcon } from "./GoogleOfficialIcon";
import { WhatsAppIcon } from "./WhatsAppIcon";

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
  ownerResponse?: {
    date?: string;
    text?: string;
  };
  status?: "published" | "draft";
  isVerifiedGenuine?: boolean;
}

export const REVIEWS_DATA = VERIFIED_REVIEWS_DATA;

const DEFAULT_GOOGLE_PROFILE_SEARCH =
  "https://www.google.com/maps/search/?api=1&query=Journeys+by+Jibu+Thomas+Kozhikode";

export function useResolvedReviews(): ReviewItem[] {
  const content = useWebsiteContent();

  return useMemo(() => {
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
}

export function ReviewEditorialCard({
  review,
  index,
  onReadMore,
}: {
  review: ReviewItem;
  index: number;
  onReadMore: (rev: ReviewItem) => void;
}) {
  const displayName = (review.name || review.author || "Guest Traveller").trim();
  const displayExcerpt = (review.excerpt || review.text || "").trim();
  const displaySource = (
    review.sourceLabel ||
    review.source ||
    review.tripType ||
    "Google Review"
  ).trim();
  const displayDate = (review.date || review.relativeTime || "").trim();
  const displayLink = (review.link || review.sourceUrl || "").trim();
  const hasOwnerReply = Boolean(review.ownerResponse?.text?.trim());
  const isGoogleSource = /google/i.test(displaySource) || Boolean(displayLink && /google/i.test(displayLink));
  const needsExpand = displayExcerpt.length > 215 || hasOwnerReply;
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "JT";

  return (
    <article className="group h-full bg-white border border-[#E9E0D2] hover:border-[#8B5E35]/65 transition-all duration-400 p-6 sm:p-8 flex flex-col justify-between gap-6 relative shadow-[0_10px_28px_rgba(24,61,43,0.035)] hover:shadow-[0_18px_42px_rgba(24,61,43,0.08)] min-w-0">
      {/* Subtle Top Bronze Edge Accent on Hover */}
      <span
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[2px] bg-[#C49A58] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />

      <div className="space-y-4 min-w-0">
        {/* Top Row: Index + Star Rating + Source Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[#E9E0D2]/70">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-serif italic text-sm text-[#8B5E35] shrink-0">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="h-3.5 w-[1px] bg-[#E9E0D2] shrink-0" />
            <span className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.16em] text-[#183D2B]/80 font-medium truncate">
              {isGoogleSource && <GoogleOfficialIcon className="w-3.5 h-3.5 shrink-0" />}
              <span className="truncate">{displaySource}</span>
            </span>
          </div>

          <div
            className="flex items-center gap-0.5 shrink-0"
            aria-label={`${review.rating || 5} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={`w-3.5 h-3.5 ${
                  s <= (review.rating || 5)
                    ? "fill-[#C49A58] text-[#C49A58]"
                    : "fill-[#E9E0D2] text-[#E9E0D2]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Review Excerpt (Strictly Clamped to Keep All Cards Uniform) */}
        <div className="space-y-3 min-w-0">
          <Quote className="w-5 h-5 text-[#C49A58]/55" aria-hidden="true" />
          <p className="font-serif text-base sm:text-[1.1rem] leading-[1.68] text-[#183D2B] font-normal line-clamp-5 break-words">
            &ldquo;{displayExcerpt}&rdquo;
          </p>

          {needsExpand && (
            <button
              type="button"
              onClick={() => onReadMore(review)}
              className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#8B5E35] hover:text-[#183D2B] transition-colors cursor-pointer"
            >
              <span>Read full reflection</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Bottom Reviewer Attribution (Uniform Footer Alignment) */}
      <div className="pt-4 border-t border-[#E9E0D2]/80 flex items-center justify-between gap-3 min-w-0">
        <div className="flex items-center gap-3 min-w-0">
          <div
            aria-hidden="true"
            className="w-9 h-9 rounded-full bg-[#183D2B] text-[#E9E0D2] flex items-center justify-center font-serif text-xs tracking-wider shrink-0"
          >
            {initials}
          </div>
          <div className="min-w-0">
            <p className="font-serif text-base text-[#183D2B] font-normal truncate">
              {displayName}
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-[#242424]/70 font-light truncate">
              {review.location && (
                <span className="inline-flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 text-[#8B5E35] shrink-0" />
                  <span className="truncate">{review.location}</span>
                </span>
              )}
              {review.location && review.tripType && (
                <span className="text-[#8B5E35]/60">&middot;</span>
              )}
              {review.tripType && <span className="truncate">{review.tripType}</span>}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {displayDate && (
            <span className="text-[11px] text-[#242424]/60 font-light whitespace-nowrap">
              {displayDate}
            </span>
          )}
          {displayLink && (
            <a
              href={displayLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View review by ${displayName} on Google`}
              className="w-7 h-7 rounded-full border border-[#E9E0D2] hover:border-[#8B5E35] flex items-center justify-center text-[#8B5E35] hover:text-[#183D2B] transition-colors"
              title="View original review"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ReviewDetailModal({
  review,
  googleProfileUrl,
  onClose,
}: {
  review: ReviewItem | null;
  googleProfileUrl: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!review) return;
    document.body.classList.add("modal-open");
    document.documentElement.classList.add("modal-open");

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.classList.remove("modal-open");
      document.documentElement.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [review, onClose]);

  if (!review) return null;

  const displayName = (review.name || review.author || "Guest Traveller").trim();
  const displayExcerpt = (review.excerpt || review.text || "").trim();
  const displaySource = (review.sourceLabel || review.source || "Google Review").trim();
  const displayLink = (review.link || review.sourceUrl || googleProfileUrl).trim();

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Review by ${displayName}`}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FFFCF5] border border-[#E9E0D2] max-w-xl w-full max-h-[88dvh] flex flex-col overflow-hidden shadow-2xl my-auto"
      >
        <div className="p-5 sm:p-6 border-b border-[#E9E0D2] bg-white flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2">
              <GoogleOfficialIcon className="w-4 h-4 shrink-0" />
              <span className="text-[10.5px] uppercase tracking-[0.18em] text-[#8B5E35] font-semibold">
                {displaySource}
              </span>
            </div>
            <h4 className="font-serif text-xl sm:text-2xl text-[#183D2B] font-normal">
              {displayName}
            </h4>
            <p className="text-xs text-[#242424]/70 font-light">
              {[review.location, review.tripType, review.date || review.relativeTime]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close review modal"
            className="w-9 h-9 rounded-full border border-[#E9E0D2] bg-[#FFFCF5] hover:bg-[#E9E0D2]/40 text-[#183D2B] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-7 overflow-y-auto space-y-5 flex-1">
          <div className="flex items-center gap-1" aria-label={`${review.rating || 5} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={`w-4 h-4 ${
                  s <= (review.rating || 5)
                    ? "fill-[#C49A58] text-[#C49A58]"
                    : "fill-[#E9E0D2] text-[#E9E0D2]"
                }`}
              />
            ))}
          </div>

          <p className="font-serif text-base sm:text-lg leading-relaxed text-[#183D2B] whitespace-pre-line break-words">
            &ldquo;{displayExcerpt}&rdquo;
          </p>

          {review.ownerResponse?.text?.trim() && (
            <div className="p-4 sm:p-5 bg-white border border-[#E9E0D2] border-l-2 border-l-[#8B5E35] space-y-1.5">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#8B5E35] font-semibold block">
                Reply from Jibu Thomas
                {review.ownerResponse.date ? ` · ${review.ownerResponse.date}` : ""}
              </span>
              <p className="text-xs sm:text-sm text-[#242424]/80 font-light leading-relaxed">
                {review.ownerResponse.text}
              </p>
            </div>
          )}
        </div>

        <div className="p-4 sm:p-5 border-t border-[#E9E0D2] bg-white flex flex-wrap items-center justify-between gap-3 shrink-0">
          {displayLink ? (
            <a
              href={displayLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#183D2B] hover:text-[#8B5E35] transition-colors"
            >
              <GoogleOfficialIcon className="w-4 h-4" />
              <span>Open Google Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#183D2B] text-white text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer hover:bg-[#8B5E35] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GoogleReviews() {
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content?.contactInfo);
  const reviews = useResolvedReviews();
  const [activeReview, setActiveReview] = useState<ReviewItem | null>(null);

  const googleProfileUrl =
    contact.googleBusinessProfileUrl || DEFAULT_GOOGLE_PROFILE_SEARCH;
  const featuredReviews = reviews.slice(0, 4);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return null;
    const sum = reviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const gridColsClass =
    featuredReviews.length === 1
      ? "grid-cols-1 max-w-2xl mx-auto"
      : featuredReviews.length === 3
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 md:grid-cols-2";

  return (
    <section
      id="reviews"
      className="pt-14 sm:pt-20 pb-16 sm:pb-24 bg-[#FFFCF5] relative overflow-hidden"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-12">
        <SectionHeader
          eyebrow="Guest Reflections"
          heading={
            <>
              Words from Travellers Who{" "}
              <span className="editorial-accent">Journeyed With Jibu</span>
            </>
          }
          subtitle="Unfiltered reflections shared directly by families, couples, and independent travellers after their South India journeys."
          className="mb-0"
        />

        {/* Editorial Google Trust & Direct Profile Ledger Bar */}
        <div className="max-w-[1440px] mx-auto bg-white border border-[#E9E0D2] p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-[0_12px_34px_rgba(24,61,43,0.04)]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FFFCF5] border border-[#E9E0D2] flex items-center justify-center shrink-0">
              <GoogleOfficialIcon className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#8B5E35] font-semibold">
                  Google Business Profile
                </span>
                {averageRating && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#FFFCF5] border border-[#E9E0D2] text-[11px] font-medium text-[#183D2B]">
                    <Star className="w-3 h-3 fill-[#C49A58] text-[#C49A58]" />
                    <span>{averageRating} / 5.0</span>
                  </span>
                )}
              </div>

              <h3 className="font-serif text-lg sm:text-xl text-[#183D2B] font-normal">
                {reviews.length > 0
                  ? `${reviews.length} Published Guest ${reviews.length === 1 ? "Reflection" : "Reflections"}`
                  : "Verified Reviews on Google"}
              </h3>
              <p className="text-xs text-[#242424]/70 font-light">
                Read authentic traveller notes directly on Google or explore our curated guest archive.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-kinetic group inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full bg-[#183D2B] text-[#FFFCF5] text-xs uppercase tracking-[0.16em] font-semibold shadow-sm"
            >
              <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0">
                <GoogleOfficialIcon className="w-3.5 h-3.5" />
              </span>
              <span>View Google Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <Link
              href="/reviews"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#183D2B]/25 bg-[#FFFCF5] hover:bg-[#183D2B] text-[#183D2B] hover:text-[#FFFCF5] text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
            >
              <span>
                {reviews.length > 4
                  ? `View All ${reviews.length} Reviews`
                  : reviews.length > 0
                  ? "Open Reviews Page"
                  : "Guest Reviews Archive"}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Up to 4 Uniform Editorial Review Cards on Homepage */}
        {featuredReviews.length > 0 ? (
          <div className={`max-w-[1440px] mx-auto grid ${gridColsClass} gap-6 sm:gap-8`}>
            {featuredReviews.map((rev, index) => (
              <StaggerItem key={rev.id || rev._id || `rev-${index}`} index={index}>
                <ReviewEditorialCard
                  review={rev}
                  index={index}
                  onReadMore={(r) => setActiveReview(r)}
                />
              </StaggerItem>
            ))}
          </div>
        ) : (
          <div className="max-w-[1440px] mx-auto bg-white border border-[#E9E0D2] p-7 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#8B5E35] font-semibold">
                <GoogleOfficialIcon className="w-4 h-4" />
                <span>Direct Guest Feedback</span>
              </div>
              <h4 className="font-serif text-xl sm:text-2xl text-[#183D2B] font-normal">
                Explore Verified Feedback on Our Google Profile
              </h4>
              <p className="text-xs sm:text-sm text-[#242424]/75 font-light leading-relaxed">
                Visit our Google Business listing to read guest reviews directly, or speak with Jibu Thomas to ask about recent journeys shaped across Kerala and South India.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href={googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0">
                  <GoogleOfficialIcon className="w-3.5 h-3.5" />
                </span>
                <span>Read Reviews on Google</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={buildWhatsAppUrl(contact)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ask Jibu on WhatsApp about South India guest journeys and reviews"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#183D2B]/25 hover:bg-[#183D2B]/5 text-[#183D2B] text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                <span>Ask Jibu</span>
              </a>
            </div>
          </div>
        )}
      </div>

      <ReviewDetailModal
        review={activeReview}
        googleProfileUrl={googleProfileUrl}
        onClose={() => setActiveReview(null)}
      />
    </section>
  );
}
