"use client";

import React, { useState } from "react";
import { ArrowUpRight, Film, Image as ImageIcon, Play, Pause } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import {
  AdminCardActionBar,
  CurtainWavePreviewEdges,
  isVideoMedia,
  PreviewStageFrame,
  renderEditorialAccentHeading,
} from "./shared";

/** Live Hero Banner Preview matching Hero.tsx layout, scrim, typography & slide selector. */
export function AdminHeroBannerPreview({
  heroTitleLead,
  heroTitleAccent,
  heroDescription,
  slides,
}: {
  heroTitleLead: string;
  heroTitleAccent: string;
  heroDescription: string;
  slides: any[];
}) {
  const [selectedSlideIdx, setSelectedSlideIdx] = useState(0);
  const safeSlides = Array.isArray(slides) && slides.length > 0 ? slides : [];
  const activeSlide = safeSlides[Math.min(selectedSlideIdx, Math.max(0, safeSlides.length - 1))] || {
    word: "Kerala",
    location: "Malabar & Western Ghats",
    src: "/images/generated/hero-kerala.webp",
    type: "image",
  };
  const isVid = isVideoMedia(activeSlide.src, activeSlide.type || activeSlide.mediaType);

  return (
    <PreviewStageFrame
      title="Home Banner Live View"
      subtitle="Mirrors what visitors first see when opening the homepage"
    >
      <div className="relative rounded-2xl overflow-hidden bg-[#183D2B] min-h-[340px] sm:min-h-[420px] flex flex-col items-center justify-center text-center px-4 py-10 sm:px-8 sm:py-14">
        {/* Background Photo or Video */}
        {activeSlide.src &&
          (isVid ? (
            <video
              key={activeSlide.src}
              src={activeSlide.src}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <img
              src={activeSlide.src}
              alt={activeSlide.word || "Hero backdrop"}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ))}

        {/* Editorial Contrast Scrim matching Hero.tsx */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/30 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.16)_0%,rgba(0,0,0,0.38)_100%)] pointer-events-none" />

        {/* Centered Headline Stage */}
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center space-y-3.5 sm:space-y-4">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[#E9E0D2] text-[10px] sm:text-xs uppercase tracking-[0.2em] font-medium">
            <span>{activeSlide.word || "Journeys"}</span>
            {activeSlide.location && (
              <>
                <span className="text-white/40">&mdash;</span>
                <span className="text-white/90">{activeSlide.location}</span>
              </>
            )}
          </div>

          <h3 className="text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-[#FFFCF5] tracking-[-0.02em] leading-[1.12] drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)] break-words max-w-2xl">
            <span className="block">{heroTitleLead || "Kerala & South India,"}</span>
            <span className="block italic font-normal text-[#E9E0D2]">
              {heroTitleAccent || "thoughtfully planned around you."}
            </span>
          </h3>

          <p className="text-xs sm:text-sm text-white/95 font-light leading-relaxed max-w-xl line-clamp-3 break-words drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
            {heroDescription ||
              "Private, personalised journeys. Handpicked stays. Authentic local experiences. Personally curated by Jibu Thomas."}
          </p>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FFFCF5] text-[#183D2B] text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-semibold shadow-md">
              <span>Plan Your Journey</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
            <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-black/30 text-[#FFFCF5] border border-white/40 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-medium">
              <span>Discover Kerala</span>
            </span>
          </div>
        </div>

        {/* Bottom Slide Switcher Pills */}
        {safeSlides.length > 0 && (
          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-1.5">
            {safeSlides.map((s, idx) => (
              <button
                key={s.slideId || idx}
                type="button"
                onClick={() => setSelectedSlideIdx(idx)}
                className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold transition-all cursor-pointer border ${
                  idx === selectedSlideIdx
                    ? "bg-[#FFFCF5] text-[#183D2B] border-[#FFFCF5]"
                    : "bg-black/40 text-[#FFFCF5]/85 border-white/25 hover:bg-black/60"
                }`}
              >
                Slide {idx + 1}: {s.word || "Scene"}
              </button>
            ))}
          </div>
        )}
      </div>
    </PreviewStageFrame>
  );
}

/** Mini Hero Slide Visual Card with live background thumbnail, overlay typography, and mobile-safe control dock. */
export function AdminHeroSlideCard({
  slide,
  index,
  reorderControls,
  onEdit,
  onDelete,
  previewOnly = false,
}: {
  slide: any;
  index: number;
  reorderControls?: React.ReactNode;
  onEdit?: () => void;
  onDelete?: () => void;
  previewOnly?: boolean;
}) {
  const isVid = isVideoMedia(slide.src, slide.type || slide.mediaType);

  return (
    <div className="rounded-2xl border border-[#E9E0D2] bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col">
      <div className="relative h-48 sm:h-52 w-full bg-[#183D2B] overflow-hidden">
        {slide.src &&
          (isVid ? (
            <video
              src={slide.src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={slide.src}
              alt={slide.word || `Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          ))}

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15" />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full bg-[#183D2B]/90 border border-[#E9E0D2]/30 text-[10px] uppercase tracking-wider text-[#E9E0D2] font-semibold">
            Scene #{String(index + 1).padStart(2, "0")}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-sm text-[10px] uppercase tracking-wider text-white font-medium">
            {isVid ? <Film className="w-3 h-3 text-[#C49A58]" /> : <ImageIcon className="w-3 h-3 text-[#E9E0D2]" />}
            <span>{isVid ? "Video" : "Photo"}</span>
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4 space-y-1 min-w-0">
          <span className="text-[10px] uppercase tracking-[0.18em] text-[#E9E0D2]/90 font-medium block truncate">
            {slide.location || "Kerala, India"}
          </span>
          <h4 className="text-xl font-serif text-white leading-tight line-clamp-1 break-words">
            {slide.word}{" "}
            {slide.subWord && <span className="italic text-[#E9E0D2] font-normal">{slide.subWord}</span>}
          </h4>
          {slide.description && (
            <p className="text-[11px] text-white/80 font-light line-clamp-2 break-words">
              {slide.description}
            </p>
          )}
        </div>
      </div>

      {!previewOnly && onEdit && onDelete && (
        <AdminCardActionBar
          reorderControls={reorderControls}
          onEdit={onEdit}
          onDelete={onDelete}
          editLabel="Edit Slide"
        />
      )}
    </div>
  );
}

/** Interactive Homepage AboutUs Preview (mirrors the actual tabs: Our Story arch photo, Meet Jibu, Philosophy, Why Us). */
export function AdminAboutVisualShowcase({
  aboutDraft,
  onJumpToPart,
}: {
  aboutDraft: {
    storyBadge: string;
    storyTitle: string;
    storyQuote: string;
    storyImage: string;
    storyDescription: string;
    jibuBadge: string;
    jibuTitle: string;
    jibuSubtitle: string;
    jibuImage: string;
    jibuDescription: string;
    stats: Array<{ value: string; label: string }>;
    philosophyTitle: string;
    philosophyQuote: string;
    whyUsTitle: string;
    whyUsQuote: string;
  };
  onJumpToPart?: (partId: string) => void;
}) {
  const [previewTab, setPreviewTab] = useState<"story" | "jibu" | "philosophy" | "whyUs">("story");

  const tabs: Array<{ id: "story" | "jibu" | "philosophy" | "whyUs"; label: string }> = [
    { id: "story", label: "Our Story" },
    { id: "jibu", label: "Meet Jibu Thomas" },
    { id: "philosophy", label: "Philosophy" },
    { id: "whyUs", label: "Why Travel With Us" },
  ];

  const cleanFounderUrl = (aboutDraft.jibuImage || "").trim();

  return (
    <PreviewStageFrame
      title="About Section — Homepage Visual Layout"
      subtitle="Shows the exact arched photo frame, founder portrait / quote card & layout visitors see"
    >
      <div className="space-y-6">
        {/* Section Tabs matching AboutUs.tsx */}
        <div className="w-full overflow-x-auto no-scrollbar border-b border-[#E9E0D2] flex justify-start sm:justify-center">
          <div className="inline-flex items-center gap-2 sm:gap-5 w-max">
            {tabs.map((tab) => {
              const isActive = previewTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPreviewTab(tab.id)}
                  className={`relative px-3 py-2.5 text-xs font-sans tracking-wide whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#183D2B] font-semibold border-b-2 border-[#183D2B]"
                      : "text-[#242424]/70 hover:text-[#183D2B]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: OUR STORY WITH ARCHED FRAME */}
        {previewTab === "story" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative max-w-[300px] sm:max-w-[340px] mx-auto">
                <div className="relative p-2 sm:p-2.5 rounded-t-full rounded-b-none border border-[#8B5E35]/35 bg-[#FFFCF5] shadow-[0_14px_35px_rgba(24,61,43,0.08)]">
                  <div className="relative aspect-[4/5] w-full rounded-t-full rounded-b-none overflow-hidden bg-[#E9E0D2]/40">
                    <img
                      src={aboutDraft.storyImage || "/images/generated/tea-plantation-approach.webp"}
                      alt="Our Story arched frame preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 text-[11px] text-[#242424]/75">
                  <span className="uppercase tracking-[0.16em] text-[9.5px] text-[#8B5E35] font-medium shrink-0">
                    Western Ghats &middot; Kerala
                  </span>
                  <p className="font-serif italic text-xs sm:text-sm text-[#183D2B] text-right line-clamp-2 break-words">
                    {aboutDraft.storyQuote || "South India, experienced at a thoughtful pace."}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 min-w-0">
              <div className="inline-flex items-center gap-2">
                <span className="h-[1px] w-5 bg-[#8B5E35]/60" />
                <span className="text-[10.5px] uppercase tracking-[0.18em] text-[#8B5E35] font-medium">
                  {aboutDraft.storyBadge || "Our Story"}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif text-[#183D2B] font-normal leading-tight break-words line-clamp-3">
                {aboutDraft.storyTitle || "Thoughtful journeys away from rushed tour circuits."}
              </h3>
              <p className="text-xs sm:text-sm text-[#242424]/80 font-light leading-relaxed line-clamp-4 break-words">
                {aboutDraft.storyDescription ||
                  "Travel should be designed around the traveller, not the other way around."}
              </p>

              <div className="flex flex-wrap items-center gap-5 sm:gap-8 py-3.5 border-y border-[#E9E0D2]">
                {aboutDraft.stats.map((st, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && <div className="w-[1px] h-7 bg-[#E9E0D2] hidden sm:block" />}
                    <div>
                      <p className="font-serif text-lg sm:text-xl text-[#183D2B] font-light">{st.value}</p>
                      <p className="text-[10px] text-[#8B5E35] uppercase tracking-wider">{st.label}</p>
                    </div>
                  </React.Fragment>
                ))}
              </div>

              {onJumpToPart && (
                <button
                  type="button"
                  onClick={() => onJumpToPart("about-part-story")}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#183D2B]/30 text-[#183D2B] hover:bg-[#183D2B] hover:text-white text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer"
                >
                  <span>Edit Story Photo &amp; Text Below</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: MEET JIBU THOMAS WITH ARCHED PORTRAIT OR MONOGRAM CARD */}
        {previewTab === "jibu" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              {cleanFounderUrl ? (
                <div className="relative max-w-[300px] sm:max-w-[340px] mx-auto">
                  <div className="relative p-2 sm:p-2.5 rounded-t-full rounded-b-none border border-[#8B5E35]/35 bg-[#FFFCF5] shadow-[0_14px_35px_rgba(24,61,43,0.08)]">
                    <div className="relative aspect-[4/5] w-full rounded-t-full rounded-b-none overflow-hidden bg-[#183D2B]">
                      <img
                        src={cleanFounderUrl}
                        alt="Jibu Thomas portrait preview"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[11px]">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#8B5E35] font-medium">
                      {aboutDraft.jibuBadge || "Founder & Travel Curator"}
                    </span>
                    <span className="font-serif italic text-sm text-[#183D2B]">Jibu Thomas</span>
                  </div>
                </div>
              ) : (
                <div className="max-w-[340px] mx-auto p-6 rounded-2xl bg-[#183D2B] text-[#FFFCF5] border border-[#8B5E35]/40 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/15 pb-3">
                    <span className="font-serif text-2xl text-[#E9E0D2] italic">JT</span>
                    <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#E9E0D2]/80">
                      {siteConfig.brand.homeBase}
                    </span>
                  </div>
                  <blockquote className="font-serif italic text-base leading-relaxed text-[#FFFCF5]/95 line-clamp-4 break-words">
                    &ldquo;
                    {aboutDraft.jibuSubtitle ||
                      "Direct personal accountability for every journey that carries my name."}
                    &rdquo;
                  </blockquote>
                  <div className="pt-2 border-t border-white/15 flex items-center justify-between text-[10px]">
                    <span className="uppercase tracking-[0.16em] text-[#E9E0D2] font-medium">
                      {aboutDraft.jibuBadge || "Founder & Travel Curator"}
                    </span>
                    <span className="font-serif text-sm text-white">Jibu Thomas</span>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 space-y-4 min-w-0">
              <div className="inline-flex items-center gap-2">
                <span className="h-[1px] w-5 bg-[#8B5E35]/60" />
                <span className="text-[10.5px] uppercase tracking-[0.18em] text-[#8B5E35] font-medium">
                  Meet Jibu Thomas
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif text-[#183D2B] font-normal leading-tight break-words line-clamp-3">
                {aboutDraft.jibuTitle || "Personal oversight from first conversation to departure."}
              </h3>
              <p className="text-xs sm:text-sm text-[#242424]/80 font-light leading-relaxed line-clamp-4 break-words">
                {aboutDraft.jibuDescription ||
                  "Personalised assistance before, during and throughout your journey, with dedicated on-trip support."}
              </p>
              {onJumpToPart && (
                <button
                  type="button"
                  onClick={() => onJumpToPart("about-part-jibu")}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#183D2B]/30 text-[#183D2B] hover:bg-[#183D2B] hover:text-white text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer"
                >
                  <span>Edit Founder Portrait &amp; Bio Below</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PHILOSOPHY */}
        {previewTab === "philosophy" && (
          <div className="space-y-4">
            <div className="text-center max-w-2xl mx-auto space-y-1">
              <h4 className="font-serif text-xl sm:text-2xl text-[#183D2B] break-words">
                {aboutDraft.philosophyTitle || "How We Approach Every Single Itinerary"}
              </h4>
              <p className="font-serif italic text-xs sm:text-sm text-[#8B5E35] break-words">
                {aboutDraft.philosophyQuote ||
                  "Generous pacing, living heritage, and conscious respect for local hosts."}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { num: "01", title: "Unhurried Travel Pace" },
                { num: "02", title: "Authentic Cultural Depth" },
                { num: "03", title: "Privately Tailored" },
                { num: "04", title: "Respect for Place" },
              ].map((p) => (
                <div key={p.num} className="pt-3 border-t border-[#E9E0D2] space-y-1">
                  <span className="font-serif italic text-base text-[#8B5E35] block">{p.num}</span>
                  <h5 className="font-serif text-sm text-[#183D2B]">{p.title}</h5>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: WHY US */}
        {previewTab === "whyUs" && (
          <div className="space-y-4">
            <div className="text-center max-w-2xl mx-auto space-y-1">
              <h4 className="font-serif text-xl sm:text-2xl text-[#183D2B] break-words">
                {aboutDraft.whyUsTitle || "The Discerning Boutique Difference"}
              </h4>
              <p className="font-serif italic text-xs sm:text-sm text-[#8B5E35] break-words">
                {aboutDraft.whyUsQuote ||
                  "No middle-tier sales reps, no hidden commissions, pristine standards."}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "Built Around Your Group",
                "Experienced Private Chauffeurs",
                "Handpicked Character Stays",
                "Clear, Honest Advice",
                "Personal Support From Jibu",
                "Regional Insight Beyond Guidebooks",
              ].map((title, i) => (
                <div key={i} className="pt-3 border-t border-[#E9E0D2]">
                  <h5 className="font-serif text-sm text-[#183D2B] font-medium">{title}</h5>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PreviewStageFrame>
  );
}

/** Exact homepage preview of the Wavy Curtain Reveal (with organic top/bottom waves & bottom single-line caption). */
export function AdminCurtainVisualPreview({
  slotLabel,
  src,
  mode,
  tag,
  quote,
}: {
  slotLabel: string;
  src: string;
  mode: "video" | "image";
  tag: string;
  quote: string;
}) {
  const [paused, setPaused] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const isVid = mode === "video" || isVideoMedia(src);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setPaused(false);
    } else {
      videoRef.current.pause();
      setPaused(true);
    }
  };

  return (
    <div className="relative w-full h-44 sm:h-52 overflow-hidden bg-[#183D2B] rounded-2xl border border-[#E9E0D2]">
      {src &&
        (isVid ? (
          <video
            ref={videoRef}
            key={src}
            src={src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <img
            src={src}
            alt={quote || slotLabel}
            className="w-full h-full object-cover"
          />
        ))}

      {/* Organic Top & Bottom Waves matching CurtainWaveEdges.tsx */}
      <CurtainWavePreviewEdges />

      {/* Bottom Contrast Veil matching CurtainCaptionOverlay */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#091810]/85 via-[#091810]/38 to-transparent z-[5]"
      />

      {/* Top Mini Label & Video Pause Toggle */}
      <div className="absolute top-6 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
        <span className="px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-sm text-[9.5px] uppercase tracking-wider text-[#FFFCF5] font-semibold">
          {slotLabel}
        </span>
        {isVid && (
          <button
            type="button"
            onClick={togglePlay}
            className="pointer-events-auto p-1.5 rounded-full bg-black/55 text-white hover:bg-black/75 transition-colors cursor-pointer"
            title={paused ? "Play video preview" : "Pause video preview"}
          >
            {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          </button>
        )}
      </div>

      {/* Bottom Single-Line Tag + Diamond + Quote matching homepage CurtainCaptionOverlay */}
      <div className="absolute inset-x-0 bottom-5 sm:bottom-6 z-10 px-3 sm:px-5 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2.5 text-center pointer-events-none">
        {tag && (
          <span className="text-[9px] sm:text-[10px] font-sans uppercase tracking-[0.2em] text-[#E9E0D2] font-medium truncate max-w-[200px] drop-shadow">
            {tag}
          </span>
        )}
        {tag && quote && (
          <span className="hidden sm:inline-flex items-center gap-1.5 shrink-0">
            <span className="h-[1px] w-3 bg-[#E9E0D2]/45" />
            <span className="w-1.5 h-1.5 rotate-45 border border-[#C49A58] bg-[#C49A58]/45" />
            <span className="h-[1px] w-3 bg-[#E9E0D2]/45" />
          </span>
        )}
        {quote && (
          <h5 className="font-serif text-sm sm:text-base font-light text-[#FFFCF5] leading-tight line-clamp-1 break-words drop-shadow">
            {renderEditorialAccentHeading(quote)}
          </h5>
        )}
      </div>
    </div>
  );
}
