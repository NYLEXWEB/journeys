"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { GoogleOfficialIcon } from "@/components/GoogleOfficialIcon";
import {
  ReviewDetailModal,
  ReviewEditorialCard,
  useResolvedReviews,
  type ReviewItem,
} from "@/components/GoogleReviews";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { buildWhatsAppUrl, resolveContactInfo } from "@/lib/businessConfig";
import { ArrowLeft, ArrowUpRight, Search, Star } from "lucide-react";

const DEFAULT_GOOGLE_PROFILE_SEARCH =
  "https://www.google.com/maps/search/?api=1&query=Journeys+by+Jibu+Thomas+Kozhikode";

export default function ReviewsClient() {
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content?.contactInfo);
  const reviews = useResolvedReviews();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRating, setSelectedRating] = useState<number | "all">("all");
  const [activeReview, setActiveReview] = useState<ReviewItem | null>(null);

  const googleProfileUrl =
    contact.googleBusinessProfileUrl || DEFAULT_GOOGLE_PROFILE_SEARCH;

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return null;
    const sum = reviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reviews.filter((rev) => {
      const ratingMatch =
        selectedRating === "all" || Math.round(Number(rev.rating) || 5) === selectedRating;
      const textBlob = [
        rev.name,
        rev.author,
        rev.location,
        rev.tripType,
        rev.sourceLabel,
        rev.source,
        rev.excerpt,
        rev.text,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const queryMatch = !q || textBlob.includes(q);
      return ratingMatch && queryMatch;
    });
  }, [reviews, searchQuery, selectedRating]);

  return (
    <div className="min-h-screen bg-[#FFFCF5] text-[#242424] flex flex-col font-sans selection:bg-[#183D2B] selection:text-[#FFFCF5]">
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-36 pb-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <ol className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B5E35] font-medium">
            <li>
              <Link href="/" className="hover:text-[#183D2B] transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">&bull;</li>
            <li className="text-[#183D2B] font-semibold" aria-current="page">
              Guest Reviews
            </li>
          </ol>
        </nav>

        {/* Page Header */}
        <header className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-[#E9E0D2]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <Link
                href="/#reviews"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B5E35] hover:text-[#183D2B] transition-colors font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Home</span>
              </Link>
              <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#8B5E35] font-medium block pt-1">
                Verified Guest Reflections
              </span>
              <h1 className="editorial-heading text-3xl min-[400px]:text-4xl sm:text-6xl">
                Guest Stories &amp;{" "}
                <span className="editorial-accent">Google Reviews</span>
              </h1>
              <p className="text-base sm:text-lg text-[#242424]/80 font-light leading-relaxed">
                Notes from travellers who explored Kerala, Malabar, and neighbouring South India with Jibu Thomas and our private chauffeurs.
              </p>
            </div>

            {/* Official Google Profile Summary Card */}
            <div className="bg-white border border-[#E9E0D2] p-5 sm:p-6 space-y-4 shrink-0 lg:min-w-[340px] shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <GoogleOfficialIcon className="w-5 h-5" />
                  <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#183D2B]">
                    Google Profile
                  </span>
                </div>
                {averageRating && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#FFFCF5] border border-[#E9E0D2] text-xs font-semibold text-[#183D2B]">
                    <Star className="w-3.5 h-3.5 fill-[#C49A58] text-[#C49A58]" />
                    <span>{averageRating}</span>
                  </span>
                )}
              </div>

              <p className="text-xs text-[#242424]/70 font-light">
                {reviews.length > 0
                  ? `${reviews.length} published traveller ${reviews.length === 1 ? "review" : "reviews"} archived below.`
                  : "Visit our official Google listing directly for live traveller reviews."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-[0.16em] font-semibold transition-colors flex-1"
                >
                  <span className="w-4 h-4 rounded-full bg-white flex items-center justify-center shrink-0">
                    <GoogleOfficialIcon className="w-3 h-3" />
                  </span>
                  <span>Open on Google</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                {contact.tripAdvisorUrl && (
                  <a
                    href={contact.tripAdvisorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#E9E0D2] hover:border-[#183D2B] text-xs uppercase tracking-[0.14em] font-semibold text-[#183D2B] transition-colors"
                  >
                    <span>TripAdvisor</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Search & Filter Row when reviews > 3 */}
          {reviews.length > 3 && (
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#8B5E35] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by guest name, country, or destination..."
                  className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-[#E9E0D2] text-xs text-[#242424] focus:outline-none focus:border-[#183D2B]"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                {(["all", 5, 4] as const).map((r) => (
                  <button
                    key={String(r)}
                    type="button"
                    onClick={() => setSelectedRating(r)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer border transition-colors ${
                      selectedRating === r
                        ? "bg-[#183D2B] text-white border-[#183D2B]"
                        : "bg-white text-[#183D2B] border-[#E9E0D2] hover:border-[#8B5E35]"
                    }`}
                  >
                    {r === "all" ? `All (${reviews.length})` : `${r} Stars`}
                  </button>
                ))}
              </div>
            </div>
          )}
        </header>

        {/* All Reviews Grid */}
        <section className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          {filteredReviews.length === 0 ? (
            <div className="p-10 sm:p-14 bg-white border border-[#E9E0D2] text-center space-y-4 max-w-2xl mx-auto">
              <div className="w-12 h-12 rounded-2xl bg-[#FFFCF5] border border-[#E9E0D2] flex items-center justify-center mx-auto">
                <GoogleOfficialIcon className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl text-[#183D2B]">
                {reviews.length === 0
                  ? "Read Verified Guest Reflections on Google"
                  : "No reviews match your search"}
              </h2>
              <p className="text-xs sm:text-sm text-[#242424]/75 font-light max-w-md mx-auto leading-relaxed">
                {reviews.length === 0
                  ? "Open our official Google Business listing to explore reviews shared by travellers, or contact Jibu directly."
                  : "Try clearing your search words or selecting All ratings."}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                {reviews.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedRating("all");
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#183D2B] text-white text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer"
                  >
                    Show All Reviews
                  </button>
                )}
                <a
                  href={googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#183D2B]/25 text-[#183D2B] hover:bg-[#183D2B] hover:text-white text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                >
                  <GoogleOfficialIcon className="w-4 h-4" />
                  <span>Visit Google Profile</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredReviews.map((rev, idx) => (
                <ReviewEditorialCard
                  key={rev.id || rev._id || `all-rev-${idx}`}
                  review={rev}
                  index={idx}
                  onReadMore={(r) => setActiveReview(r)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Bottom Planning Invitation */}
        <section className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="p-8 sm:p-12 bg-[#183D2B] text-[#FFFCF5] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#E9E0D2] font-medium block">
                Begin Planning With Jibu
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-light text-white">
                Shape a South India journey around your own pace.
              </h2>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <Link
                href="/plan-your-journey"
                className="px-6 py-3 rounded-full bg-[#FFFCF5] hover:bg-[#E9E0D2] text-[#183D2B] text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                Plan Your Journey
              </Link>
              <a
                href={buildWhatsAppUrl(contact)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 hover:bg-white/10 text-white text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                <span>WhatsApp Jibu</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />

      <ReviewDetailModal
        review={activeReview}
        googleProfileUrl={googleProfileUrl}
        onClose={() => setActiveReview(null)}
      />
    </div>
  );
}
