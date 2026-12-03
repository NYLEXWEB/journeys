"use client";

import React from "react";
import { Edit2, Trash2, Eye, Sparkles } from "lucide-react";

/** Detects video media URLs identically to the public CurtainVideoReveal & TravelJournal components. */
export function isVideoMedia(url?: string, explicitType?: string): boolean {
  if (explicitType === "video") return true;
  if (!url) return false;
  if (/\.(webp|jpg|jpeg|png|avif|gif)(\?|$)/i.test(url)) return false;
  return /\.(mp4|webm|mov|m4v)(\?|$)/i.test(url) || url.includes("/video/");
}

/** Editorial preview frame showing visitors' live homepage perspective inside Admin. */
export function PreviewStageFrame({
  title,
  subtitle,
  badge = "Homepage View",
  children,
}: {
  title: string;
  subtitle?: string;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl sm:rounded-3xl border border-[#E9E0D2] bg-[#FFFCF5] overflow-hidden shadow-xs">
      <div className="px-4 py-2.5 sm:px-5 sm:py-3 bg-[#F5EFE4]/75 border-b border-[#E9E0D2] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#183D2B] text-[#FFFCF5] text-[10px] uppercase tracking-[0.16em] font-semibold shrink-0">
            <Eye className="w-3 h-3 text-[#E9E0D2]" />
            <span>{badge}</span>
          </span>
          <span className="text-xs font-serif font-semibold text-[#183D2B] truncate">
            {title}
          </span>
        </div>
        {subtitle && (
          <span className="text-[11px] text-[#8B5E35] font-light truncate max-w-full">
            {subtitle}
          </span>
        )}
      </div>
      <div className="p-3 sm:p-5">{children}</div>
    </div>
  );
}

/** Subtle live-update indicator pill for interactive forms. */
export function LiveSyncTag() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#8B5E35]/10 text-[#8B5E35] text-[10px] font-semibold uppercase tracking-wider">
      <Sparkles className="w-2.5 h-2.5" />
      <span>Updates Live</span>
    </span>
  );
}

/** Shared attached mobile-safe footer bar for every homepage-styled Admin card. */
export function AdminCardActionBar({
  reorderControls,
  status,
  onToggleStatus,
  statusLabels = { published: "Visible", draft: "Hidden Draft" },
  metaLabel,
  onEdit,
  onDelete,
  editLabel = "Edit",
  showEditText = true,
}: {
  reorderControls?: React.ReactNode;
  status?: "published" | "draft" | string;
  onToggleStatus?: () => void;
  statusLabels?: { published: string; draft: string };
  metaLabel?: string;
  onEdit: () => void;
  onDelete: () => void;
  editLabel?: string;
  showEditText?: boolean;
}) {
  return (
    <div className="px-3.5 py-2.5 sm:px-4 bg-[#FFFCF5] border-t border-[#E9E0D2] flex flex-wrap items-center justify-between gap-2 text-xs">
      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
        {reorderControls}
        {onToggleStatus && (
          <button
            type="button"
            onClick={onToggleStatus}
            className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
              status === "draft"
                ? "bg-amber-100 text-amber-800 border border-amber-300"
                : "bg-emerald-100 text-emerald-800 border border-emerald-300"
            }`}
            title="Tap to show or hide on website"
          >
            {status === "draft" ? statusLabels.draft : statusLabels.published}
          </button>
        )}
        {metaLabel && (
          <span className="text-[11px] text-[#242424]/60 truncate hidden sm:inline">
            {metaLabel}
          </span>
        )}
      </div>

      <div className="flex items-center gap-1.5 ml-auto shrink-0">
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#183D2B]/30 text-[#183D2B] hover:bg-[#183D2B] hover:text-white text-[11px] font-semibold transition-colors cursor-pointer"
          title={editLabel}
        >
          <Edit2 className="w-3.5 h-3.5" />
          {showEditText && <span>{editLabel}</span>}
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="p-2 rounded-full border border-red-200 text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
          title="Delete"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

/** Mirrors CurtainWaveEdges organic #FFFCF5 top & bottom wave overlays inside curtain previews. */
export function CurtainWavePreviewEdges() {
  return (
    <>
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute -top-[2px] left-0 w-full h-7 sm:h-10 pointer-events-none block z-20"
      >
        <path
          d="M0,0 L1440,0 L1440,22 C1180,56 910,8 610,38 C350,62 155,16 0,34 Z"
          fill="#FFFCF5"
        />
        <path
          d="M0,34 C155,16 350,62 610,38 C910,8 1180,56 1440,22"
          fill="none"
          stroke="#E9E0D2"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute -bottom-[2px] left-0 w-full h-7 sm:h-10 pointer-events-none block z-20"
      >
        <path
          d="M0,64 L1440,64 L1440,28 C1200,8 950,54 650,24 C370,-2 175,48 0,20 Z"
          fill="#FFFCF5"
        />
        <path
          d="M0,20 C175,48 370,-2 650,24 C950,54 1200,8 1440,28"
          fill="none"
          stroke="#E9E0D2"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </>
  );
}

/** Splits last 2 words into italic champagne gold just like CurtainCaptionOverlay. */
export function renderEditorialAccentHeading(text: string) {
  const words = text.trim().split(/\s+/);
  if (words.length <= 2) {
    return <span className="italic text-[#E9E0D2] font-normal">{text}</span>;
  }
  const lead = words.slice(0, -2).join(" ");
  const accent = words.slice(-2).join(" ");
  return (
    <>
      <span>{lead} </span>
      <span className="italic text-[#E9E0D2] font-normal">{accent}</span>
    </>
  );
}
