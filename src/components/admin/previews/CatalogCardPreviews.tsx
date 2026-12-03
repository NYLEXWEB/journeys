"use client";

import React, { useState } from "react";
import { ArrowUpRight, Bed, Check, MapPin } from "lucide-react";
import { AdminCardActionBar, PreviewStageFrame } from "./shared";

const SERVICE_REGION_MAP: Record<string, string> = {
  "chauffeur-tours": "All of South India",
  "handpicked-stays": "Tea Hills, Canals & Coasts",
  "coastal-malabar": "Northern Kerala · Calicut to Bekal",
  "nature-backwaters": "Wayanad, Periyar & Alleppey",
  "cross-border": "Kerala, Tamil Nadu & Karnataka",
};

/** Mirrors Destinations.tsx homepage vertical photo card with attached mobile-safe control dock. */
export function AdminDestinationVisualCard({
  dest,
  reorderControls,
  onToggleStatus,
  onEdit,
  onDelete,
  previewOnly = false,
}: {
  dest: any;
  reorderControls?: React.ReactNode;
  onToggleStatus?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  previewOnly?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-[#E9E0D2] bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col h-full">
      {/* Homepage Card Artwork Surface */}
      <div className="group relative h-[300px] sm:h-[330px] w-full bg-[#183D2B] overflow-hidden select-none">
        {dest.image ? (
          <img
            src={dest.image}
            alt={dest.name || "Destination"}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#E9E0D2]/50 text-xs font-serif">
            No destination photo yet
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15" />

        {/* Architectural inner inset hairline border matching homepage Destinations.tsx */}
        <div className="pointer-events-none absolute inset-3 rounded-lg border border-white/25 z-10" />

        {/* Draft Watermark Pill if Hidden */}
        {dest.status === "draft" && (
          <div className="absolute top-5 right-5 z-20 px-2.5 py-0.5 rounded-full bg-amber-100/95 text-amber-900 border border-amber-300 text-[10px] font-bold uppercase tracking-wider">
            Draft Only
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex flex-col justify-end space-y-1.5 min-w-0">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#E9E0D2]/90 font-medium line-clamp-1 break-words">
            {dest.state || "Kerala"} &middot; {dest.region || "Region"}
          </span>

          <h3 className="text-2xl font-serif text-white font-normal leading-snug line-clamp-2 break-words">
            {dest.name || "Untitled Destination"}
          </h3>

          {dest.shortVibe && (
            <p className="text-xs text-white/80 font-light leading-relaxed line-clamp-2 break-words">
              {dest.shortVibe}
            </p>
          )}

          <div className="pt-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-medium text-[#E9E0D2]">
              <span>View Destination</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>

      {!previewOnly && onEdit && onDelete && (
        <AdminCardActionBar
          reorderControls={reorderControls}
          status={dest.status}
          onToggleStatus={onToggleStatus}
          statusLabels={{ published: "Published", draft: "Draft" }}
          metaLabel={`${dest.highlights?.length || 0} highlights`}
          onEdit={onEdit}
          onDelete={onDelete}
          editLabel="Edit"
        />
      )}
    </div>
  );
}

/** Mirrors CuratedExperiences.tsx homepage horizontal photo card with attached control dock. */
export function AdminExperienceVisualCard({
  exp,
  index,
  reorderControls,
  onToggleStatus,
  onEdit,
  onDelete,
  previewOnly = false,
}: {
  exp: any;
  index: number;
  reorderControls?: React.ReactNode;
  onToggleStatus?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  previewOnly?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-[#E9E0D2] bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col h-full">
      <div className="group relative h-[265px] sm:h-[300px] w-full bg-[#183D2B] overflow-hidden select-none">
        {exp.image ? (
          <img
            src={exp.image}
            alt={exp.title || "Experience"}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#E9E0D2]/50 text-xs font-serif">
            No experience photo yet
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
        <div className="pointer-events-none absolute inset-3 rounded-lg border border-white/25 z-10" />

        {exp.status === "draft" && (
          <div className="absolute top-5 right-5 z-20 px-2.5 py-0.5 rounded-full bg-amber-100/95 text-amber-900 border border-amber-300 text-[10px] font-bold uppercase tracking-wider">
            Draft Only
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-6 flex flex-col justify-end space-y-1.5 min-w-0">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#E9E0D2]/90 font-medium min-w-0">
            <span className="shrink-0">{String(index + 1).padStart(2, "0")}</span>
            {exp.idealDuration && (
              <>
                <span className="text-white/40 shrink-0">&mdash;</span>
                <span className="truncate">{exp.idealDuration}</span>
              </>
            )}
          </div>

          {exp.locations && (
            <p className="text-[11px] text-white/80 font-light truncate">{exp.locations}</p>
          )}

          <h3 className="font-serif text-xl sm:text-2xl text-white font-normal leading-snug line-clamp-2 break-words">
            {exp.title || "Untitled Experience"}
          </h3>

          <div className="pt-0.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-medium text-[#E9E0D2]">
              <span>Explore Experience</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>

      {!previewOnly && onEdit && onDelete && (
        <AdminCardActionBar
          reorderControls={reorderControls}
          status={exp.status}
          onToggleStatus={onToggleStatus}
          statusLabels={{ published: "Published", draft: "Draft" }}
          metaLabel={`${exp.highlights?.length || 0} highlights`}
          onEdit={onEdit}
          onDelete={onDelete}
          editLabel="Edit"
        />
      )}
    </div>
  );
}

/** Mirrors TravelWithJibu.tsx sharp Signature Deck card with bronze bar and top badges. */
export function AdminJourneyVisualCard({
  journey,
  index,
  total,
  reorderControls,
  onToggleStatus,
  onEdit,
  onDelete,
  previewOnly = false,
}: {
  journey: any;
  index: number;
  total: number;
  reorderControls?: React.ReactNode;
  onToggleStatus?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  previewOnly?: boolean;
}) {
  return (
    <div className="border border-[#E9E0D2] bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col h-full">
      <div className="group relative h-[320px] sm:h-[360px] w-full bg-[#183D2B] overflow-hidden select-none">
        {journey.image ? (
          <img
            src={journey.image}
            alt={journey.title || "Signature Journey"}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#E9E0D2]/50 text-xs font-serif">
            No route photo yet
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/28 to-black/15" />

        {/* Top Badge Row matching TravelWithJibu.tsx */}
        <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 bg-[#183D2B]/85 backdrop-blur-md border border-[#E9E0D2]/30 text-[10px] font-mono tracking-[0.2em] text-[#E9E0D2] shrink-0">
            {String(index + 1).padStart(2, "0")} / {String(Math.max(1, total)).padStart(2, "0")}
          </span>
          {journey.duration && (
            <span className="px-2.5 py-1 bg-black/50 backdrop-blur-md text-[10px] uppercase tracking-[0.16em] text-white/90 truncate max-w-[58%]">
              {journey.duration}
            </span>
          )}
        </div>

        {/* Bottom Bronze Accent Bar */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#C49A58] z-20" />

        <div className="absolute inset-x-0 bottom-0 z-20 p-5 flex flex-col justify-end space-y-2 min-w-0">
          <p className="text-[10px] font-sans text-[#E9E0D2]/90 tracking-[0.16em] uppercase font-medium line-clamp-1 break-words">
            {journey.route || "Kerala Private Circuit"}
          </p>

          <h3 className="text-xl sm:text-2xl font-serif text-white font-normal leading-snug line-clamp-2 break-words">
            {journey.title || "Untitled Signature Journey"}
          </h3>

          {journey.shortVibe && (
            <p className="text-xs text-white/80 font-light line-clamp-2 leading-relaxed break-words">
              {journey.shortVibe}
            </p>
          )}

          <div className="pt-1 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#E9E0D2]">
              <span>Explore Itinerary</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>

      {!previewOnly && onEdit && onDelete && (
        <AdminCardActionBar
          reorderControls={reorderControls}
          status={journey.status}
          onToggleStatus={onToggleStatus}
          statusLabels={{ published: "Published", draft: "Draft" }}
          metaLabel={`${journey.highlights?.length || 0} highlights`}
          onEdit={onEdit}
          onDelete={onDelete}
          editLabel="Edit"
        />
      )}
    </div>
  );
}

/** Mirrors HandpickedStays.tsx sharp architectural folio card 1:1 with attached control dock. */
export function AdminStayVisualCard({
  stay,
  index,
  reorderControls,
  onToggleStatus,
  onEdit,
  onDelete,
  previewOnly = false,
}: {
  stay: any;
  index: number;
  reorderControls?: React.ReactNode;
  onToggleStatus?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  previewOnly?: boolean;
}) {
  const fullText = (stay.overview || stay.description || stay.shortVibe || "").trim();
  const highlightsList = Array.isArray(stay.highlights)
    ? stay.highlights.filter(Boolean)
    : [];

  return (
    <article className="group h-full bg-white border border-[#E9E0D2] hover:border-[#8B5E35]/60 transition-all flex flex-col justify-between relative shadow-[0_10px_28px_rgba(24,61,43,0.04)] overflow-hidden">
      <div className="flex-1 flex flex-col min-w-0">
        {/* Architectural Photo Frame */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#183D2B]/10 border-b border-[#E9E0D2]">
          <img
            src={stay.image || "/images/WAYS TO TRAVEL & STAYS/30.jpg"}
            alt={stay.name || "Handpicked stay"}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 pointer-events-none" />

          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
            <span className="px-2.5 py-1 bg-[#FFFCF5]/95 border border-[#E9E0D2] text-[10px] font-sans uppercase tracking-[0.16em] text-[#183D2B] font-semibold truncate max-w-[75%]">
              {stay.category || "Handpicked Stay"}
            </span>
            <span className="px-2 py-1 bg-black/55 backdrop-blur-sm text-[10px] font-serif italic text-[#E9E0D2] shrink-0">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Copy Body matching HandpickedStays.tsx */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5 min-w-0">
          <div className="space-y-2 min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#8B5E35] font-medium min-w-0">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{stay.location || "Kerala"}</span>
            </div>

            <h4 className="font-serif text-lg sm:text-xl text-[#183D2B] font-normal leading-snug line-clamp-2 break-words">
              {stay.name || "Untitled Stay"}
            </h4>

            {stay.shortVibe && (
              <p className="font-serif italic text-xs text-[#8B5E35] line-clamp-1 break-words">
                {stay.shortVibe}
              </p>
            )}

            <p className="text-xs text-[#242424]/75 font-light leading-relaxed line-clamp-3 break-words">
              {fullText || "Add a short description for guests viewing this stay."}
            </p>

            {highlightsList.length > 0 && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {highlightsList.slice(0, 2).map((hl: string, hIdx: number) => (
                  <span
                    key={hIdx}
                    className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#FFFCF5] border border-[#E9E0D2] text-[10px] text-[#183D2B]/85 max-w-full truncate"
                  >
                    <Check className="w-2.5 h-2.5 text-[#8B5E35] shrink-0" />
                    <span className="truncate">{hl}</span>
                  </span>
                ))}
                {highlightsList.length > 2 && (
                  <span className="px-1.5 py-0.5 text-[10px] text-[#8B5E35] font-medium">
                    +{highlightsList.length - 2} more
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#E9E0D2]/80 flex items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.16em]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#183D2B]">
              <Bed className="w-3.5 h-3.5 text-[#8B5E35]" />
              <span>View Stay Details</span>
            </span>
            <span className="font-medium text-[#8B5E35]">Inquire &rarr;</span>
          </div>
        </div>
      </div>

      {!previewOnly && onEdit && onDelete && (
        <AdminCardActionBar
          reorderControls={reorderControls}
          status={stay.status}
          onToggleStatus={onToggleStatus}
          statusLabels={{ published: "Visible", draft: "Hidden Draft" }}
          onEdit={onEdit}
          onDelete={onDelete}
          editLabel="Edit"
        />
      )}
    </article>
  );
}

/** Interactive 3-Column Stage Preview matching OurServices.tsx homepage layout. */
export function AdminServicesStagePreview({
  services,
  onEditService,
}: {
  services: any[];
  onEditService?: (srv: any) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeList = Array.isArray(services) ? services : [];
  if (safeList.length === 0) return null;

  const safeIdx = Math.min(activeIndex, safeList.length - 1);
  const current = safeList[safeIdx];

  return (
    <PreviewStageFrame
      title="Ways to Travel — Interactive Homepage Stage"
      subtitle="Tap any option in the middle column just like visitors do on the homepage"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Selected Service Editorial Details */}
        <div className="lg:col-span-4 order-2 lg:order-1 flex flex-col justify-between p-4 rounded-2xl bg-white border border-[#E9E0D2] space-y-3 min-w-0">
          <div className="space-y-3 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-serif italic text-sm text-[#8B5E35]">
                {String(safeIdx + 1).padStart(2, "0")}
              </span>
              <span className="h-[1px] w-5 bg-[#8B5E35]/40" />
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#8B5E35] font-medium truncate">
                {SERVICE_REGION_MAP[current.id] || "Kerala & South India"}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-serif text-[#183D2B] font-normal leading-tight line-clamp-2 break-words">
              {current.title}
            </h3>

            <p className="text-xs sm:text-sm text-[#242424]/80 font-light leading-relaxed line-clamp-3 break-words">
              {current.description}
            </p>

            {Array.isArray(current.points) && current.points.length > 0 && (
              <ul className="space-y-1.5 pt-3 border-t border-[#E9E0D2]">
                {current.points.slice(0, 4).map((pt: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#242424]/80 font-light">
                    <span className="text-[#8B5E35] shrink-0">&mdash;</span>
                    <span className="line-clamp-1 break-words">{pt}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {onEditService && (
            <button
              type="button"
              onClick={() => onEditService(current)}
              className="w-full py-2 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer"
            >
              Edit Selected Style
            </button>
          )}
        </div>

        {/* Center: Selector Tray matching #F5EFE4 tray */}
        <div className="lg:col-span-4 order-1 lg:order-2 flex flex-col justify-center">
          <div className="p-2.5 sm:p-3 rounded-2xl bg-[#F5EFE4]/80 border border-[#E9E0D2] space-y-2 max-h-[300px] overflow-y-auto no-scrollbar">
            {safeList.map((item, idx) => {
              const isSelected = idx === safeIdx;
              return (
                <button
                  key={item.id || item._id || idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all flex items-center gap-3 cursor-pointer ${
                    isSelected
                      ? "bg-[#183D2B] text-[#FFFCF5] border-[#183D2B] shadow-md"
                      : "bg-white/80 text-[#183D2B] border-[#E9E0D2] hover:bg-white"
                  }`}
                >
                  <span
                    className={`font-serif italic text-xs shrink-0 ${
                      isSelected ? "text-[#C49A58]" : "text-[#8B5E35]"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-sm font-medium truncate">{item.title}</p>
                    {item.shortVibe && (
                      <p
                        className={`text-[10.5px] truncate ${
                          isSelected ? "text-[#E9E0D2]/85" : "text-[#242424]/60"
                        }`}
                      >
                        {item.shortVibe}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Framed Photography */}
        <div className="lg:col-span-4 order-3">
          <div className="relative h-56 sm:h-64 lg:h-full min-h-[240px] rounded-xl overflow-hidden border border-[#E9E0D2] bg-[#183D2B]">
            <img
              src={current.image || "/images/WAYS TO TRAVEL & STAYS/29.jpg"}
              alt={current.title || "Travel style"}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 right-3 text-xs font-serif text-white drop-shadow truncate">
              {current.shortVibe || current.title}
            </span>
          </div>
        </div>
      </div>
    </PreviewStageFrame>
  );
}

/** Editorial Service Card for the editable list grid. */
export function AdminServiceVisualCard({
  srv,
  index,
  reorderControls,
  onEdit,
  onDelete,
  previewOnly = false,
}: {
  srv: any;
  index: number;
  reorderControls?: React.ReactNode;
  onEdit?: () => void;
  onDelete?: () => void;
  previewOnly?: boolean;
}) {
  return (
    <div className="rounded-2xl bg-white border border-[#E9E0D2] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full">
      <div className="flex-1 flex flex-col">
        <div className="relative aspect-[16/10] w-full bg-[#183D2B]/10 overflow-hidden border-b border-[#E9E0D2]">
          <img
            src={srv.image || "/images/WAYS TO TRAVEL & STAYS/29.jpg"}
            alt={srv.title || "Travel Style"}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 pointer-events-none" />
          <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#FFFCF5]/95 border border-[#E9E0D2] text-[10px] font-serif italic text-[#183D2B] font-semibold">
            {String(index + 1).padStart(2, "0")} &bull;{" "}
            {SERVICE_REGION_MAP[srv.id] || "Kerala & South India"}
          </div>
        </div>

        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-2.5 min-w-0">
          <div className="space-y-1.5 min-w-0">
            <h3 className="text-base sm:text-lg font-serif text-[#183D2B] font-normal leading-snug line-clamp-2 break-words">
              {srv.title || "Untitled Service"}
            </h3>
            {srv.shortVibe && (
              <p className="font-serif italic text-xs text-[#8B5E35] truncate">{srv.shortVibe}</p>
            )}
            <p className="text-xs text-[#242424]/75 font-light line-clamp-3 leading-relaxed break-words">
              {srv.description}
            </p>
          </div>

          {Array.isArray(srv.points) && srv.points.filter(Boolean).length > 0 && (
            <ul className="space-y-1 pt-2 border-t border-[#E9E0D2]/70">
              {srv.points.filter(Boolean).slice(0, 2).map((pt: string, pIdx: number) => (
                <li key={pIdx} className="flex items-start gap-1.5 text-[11px] text-[#242424]/75 truncate">
                  <span className="text-[#8B5E35] shrink-0">&mdash;</span>
                  <span className="truncate">{pt}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {!previewOnly && onEdit && onDelete && (
        <AdminCardActionBar
          reorderControls={reorderControls}
          metaLabel={`${srv.points?.length || 0} points`}
          onEdit={onEdit}
          onDelete={onDelete}
          editLabel="Edit"
        />
      )}
    </div>
  );
}
