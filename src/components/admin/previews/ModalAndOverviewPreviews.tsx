"use client";

import React, { useState } from "react";
import { ArrowUpRight, Eye, EyeOff, MapPin, Bed, Star, Film } from "lucide-react";
import {
  AdminHeroSlideCard,
} from "./BannerAboutPreviews";
import {
  AdminDestinationVisualCard,
  AdminExperienceVisualCard,
  AdminJourneyVisualCard,
  AdminServiceVisualCard,
  AdminStayVisualCard,
} from "./CatalogCardPreviews";
import {
  AdminJournalVisualCard,
  AdminReviewVisualCard,
  AdminSocialVisualCard,
} from "./EditorialBrandPreviews";

/** Toggleable live preview shown inside Admin Edit/Add modals so editors see exact website card output as they type. */
export function AdminModalLiveCardPreview({
  section,
  data,
}: {
  section: string;
  data: any;
}) {
  const [expanded, setExpanded] = useState(true);

  const supported = [
    "destination",
    "experience",
    "journey",
    "stay",
    "service",
    "review",
    "journal",
    "hero",
    "social",
  ];
  if (!supported.includes(section)) return null;

  return (
    <div className="rounded-2xl border border-[#E9E0D2] bg-[#FFFCF5] overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((p) => !p)}
        className="w-full px-3.5 py-2.5 bg-[#F5EFE4]/80 border-b border-[#E9E0D2] flex items-center justify-between gap-2 text-left cursor-pointer"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Eye className="w-3.5 h-3.5 text-[#8B5E35] shrink-0" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#183D2B] truncate">
            Live Website Card Preview
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#8B5E35] shrink-0">
          {expanded ? (
            <>
              <EyeOff className="w-3 h-3" />
              <span>Hide</span>
            </>
          ) : (
            <>
              <Eye className="w-3 h-3" />
              <span>Show</span>
            </>
          )}
        </span>
      </button>

      {expanded && (
        <div className="p-3 sm:p-4 max-w-sm mx-auto">
          {section === "destination" && (
            <AdminDestinationVisualCard dest={data} previewOnly />
          )}
          {section === "experience" && (
            <AdminExperienceVisualCard exp={data} index={0} previewOnly />
          )}
          {section === "journey" && (
            <AdminJourneyVisualCard journey={data} index={0} total={1} previewOnly />
          )}
          {section === "stay" && (
            <AdminStayVisualCard stay={data} index={0} previewOnly />
          )}
          {section === "service" && (
            <AdminServiceVisualCard srv={data} index={0} previewOnly />
          )}
          {section === "review" && (
            <AdminReviewVisualCard review={data} index={0} previewOnly />
          )}
          {section === "journal" && (
            <AdminJournalVisualCard art={data} index={1} previewOnly />
          )}
          {section === "social" && (
            <AdminSocialVisualCard card={data} index={0} previewOnly />
          )}
          {section === "hero" && (
            <AdminHeroSlideCard
              slide={data}
              index={0}
              previewOnly
            />
          )}
        </div>
      )}
    </div>
  );
}

/** Visual Homepage Snapshot Strip inside Home Overview so client sees homepage layout thumbnails at a glance. */
export function AdminHomepageQuickLookStrip({
  content,
  onSelectTab,
}: {
  content: any;
  onSelectTab: (tab: any) => void;
}) {
  const firstHero = content?.heroSlides?.[0];
  const firstDest = content?.destinations?.[0];
  const firstStay = content?.stays?.[0];
  const storyImg = content?.about?.storyImage || "/images/generated/tea-plantation-approach.webp";
  const founderImg = content?.about?.jibuImage || "";

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8B5E35]">
          Visual Website Snapshot — Tap Any Section to Edit
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {/* 1. Home Banner Snapshot */}
        <button
          type="button"
          onClick={() => onSelectTab("hero")}
          className="group text-left rounded-2xl border border-[#E9E0D2] bg-[#183D2B] overflow-hidden relative h-40 p-4 flex flex-col justify-between cursor-pointer shadow-xs hover:shadow-md transition-all"
        >
          {firstHero?.src && !/\.(mp4|webm|mov|m4v)(\?|$)/i.test(firstHero.src) ? (
            <img
              src={firstHero.src}
              alt="Home Banner"
              className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-500"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
          <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-wider text-[#E9E0D2]">
            <span className="inline-flex items-center gap-1">
              <Film className="w-3 h-3 text-[#C49A58]" />
              <span>Home Banner</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
          <div className="relative z-10 min-w-0">
            <p className="font-serif text-base text-white leading-tight line-clamp-1">
              {content?.about?.heroTitleLead || "Kerala & South India,"}
            </p>
            <p className="font-serif italic text-sm text-[#E9E0D2] line-clamp-1">
              {content?.about?.heroTitleAccent || "thoughtfully planned around you."}
            </p>
          </div>
        </button>

        {/* 2. About Story & Jibu Arched Photos Snapshot */}
        <button
          type="button"
          onClick={() => onSelectTab("about")}
          className="group text-left rounded-2xl border border-[#E9E0D2] bg-white overflow-hidden h-40 p-3.5 flex items-center gap-3.5 cursor-pointer shadow-xs hover:border-[#183D2B] transition-all"
        >
          <div className="flex items-end gap-2 shrink-0">
            <div className="w-16 h-24 rounded-t-full overflow-hidden border border-[#8B5E35]/40 bg-[#FFFCF5] p-0.5">
              <img
                src={storyImg}
                alt="Story preview"
                className="w-full h-full object-cover rounded-t-full"
              />
            </div>
            {founderImg ? (
              <div className="w-14 h-20 rounded-t-full overflow-hidden border border-[#8B5E35]/40 bg-[#183D2B] p-0.5">
                <img
                  src={founderImg}
                  alt="Jibu portrait"
                  className="w-full h-full object-cover object-top rounded-t-full"
                />
              </div>
            ) : (
              <div className="w-14 h-20 rounded-t-full bg-[#183D2B] text-[#E9E0D2] flex items-center justify-center font-serif italic text-sm">
                JT
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[#8B5E35] font-semibold">
              <span>About &amp; Curtains</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
            <p className="font-serif text-sm text-[#183D2B] font-semibold line-clamp-2 leading-snug">
              Story Arch, Founder Portrait &amp; 3 Wavy Curtains
            </p>
            <p className="text-[11px] text-[#242424]/60 line-clamp-1">Tap to view homepage frames</p>
          </div>
        </button>

        {/* 3. Featured Destination Snapshot */}
        <button
          type="button"
          onClick={() => onSelectTab("destinations")}
          className="group text-left rounded-2xl border border-[#E9E0D2] bg-[#183D2B] overflow-hidden relative h-40 p-4 flex flex-col justify-between cursor-pointer shadow-xs hover:shadow-md transition-all"
        >
          {firstDest?.image && (
            <img
              src={firstDest.image}
              alt={firstDest.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-black/20" />
          <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-wider text-[#E9E0D2]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#C49A58]" />
              <span>Destinations ({content?.destinations?.length || 0})</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
          <div className="relative z-10 min-w-0">
            <span className="text-[9.5px] uppercase tracking-widest text-[#E9E0D2]/85 block truncate">
              {firstDest ? `${firstDest.state} · ${firstDest.region}` : "Kerala & South India"}
            </span>
            <p className="font-serif text-lg text-white leading-tight line-clamp-1">
              {firstDest?.name || "Manage Places"}
            </p>
          </div>
        </button>

        {/* 4. Stays & Reviews Snapshot */}
        <button
          type="button"
          onClick={() => onSelectTab("stays")}
          className="group text-left rounded-2xl border border-[#E9E0D2] bg-white overflow-hidden h-40 flex flex-col justify-between cursor-pointer shadow-xs hover:border-[#183D2B] transition-all"
        >
          <div className="relative h-24 w-full bg-[#183D2B]/10 overflow-hidden">
            <img
              src={firstStay?.image || "/images/WAYS TO TRAVEL & STAYS/30.jpg"}
              alt={firstStay?.name || "Handpicked Stays"}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#FFFCF5]/95 border border-[#E9E0D2] text-[9.5px] uppercase tracking-wider font-semibold text-[#183D2B]">
              {content?.stays?.length || 0} Handpicked Stays
            </span>
          </div>
          <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <p className="font-serif text-sm text-[#183D2B] truncate">
                {firstStay?.name || "Bungalows & Retreats"}
              </p>
              <p className="text-[10.5px] text-[#8B5E35] truncate flex items-center gap-1">
                <Bed className="w-3 h-3 shrink-0" />
                <span>{firstStay?.location || "Kerala"}</span>
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-[10.5px] text-[#183D2B] font-semibold shrink-0">
              <Star className="w-3 h-3 fill-[#C49A58] text-[#C49A58]" />
              <span>{content?.reviews?.length || 0}</span>
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}
