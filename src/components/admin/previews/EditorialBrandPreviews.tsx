"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  Film,
  Globe,
  Mail,
  MapPin,
  Phone,
  Quote,
  Star,
} from "lucide-react";
import { GoogleOfficialIcon } from "@/components/GoogleOfficialIcon";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  FacebookIcon,
  InstagramIcon,
  ThreadsIcon,
  XIcon,
  YouTubeIcon,
} from "@/components/SocialIcons";
import { siteConfig } from "@/config/siteConfig";
import { AdminCardActionBar, isVideoMedia, PreviewStageFrame } from "./shared";

function renderPlatformIcon(iconKey?: string, platform?: string) {
  const key = (iconKey || platform || "").toLowerCase();
  if (key.includes("insta")) return <InstagramIcon className="w-5 h-5" />;
  if (key.includes("face")) return <FacebookIcon className="w-5 h-5" />;
  if (key.includes("you")) return <YouTubeIcon className="w-5 h-5" />;
  if (key.includes("whats")) return <WhatsAppIcon className="w-5 h-5 fill-[#25D366]" />;
  if (key === "x" || key.includes("twitter")) return <XIcon className="w-5 h-5 text-[#14171A]" />;
  if (key.includes("thread")) return <ThreadsIcon className="w-5 h-5 text-[#101010]" />;
  return <Globe className="w-5 h-5 text-[#183D2B]" />;
}

/** Exact homepage ReviewEditorialCard mirror + placement badge ("Homepage Slot #1–4" or "/reviews only"). */
export function AdminReviewVisualCard({
  review,
  index,
  homepageSlotIndex,
  reorderControls,
  onToggleStatus,
  onEdit,
  onDelete,
  previewOnly = false,
}: {
  review: any;
  index: number;
  homepageSlotIndex?: number; // 0..3 if featured on homepage, -1 otherwise
  reorderControls?: React.ReactNode;
  onToggleStatus?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  previewOnly?: boolean;
}) {
  const displayName = (review.name || review.author || "Guest Traveller").trim();
  const displayText = (review.excerpt || review.text || "").trim();
  const displaySource = (review.sourceLabel || review.source || review.tripType || "Google Review").trim();
  const displayDate = (review.date || review.relativeTime || "").trim();
  const replyText = (review.ownerResponseText || review.ownerResponse?.text || "").trim();
  const isGoogle = /google/i.test(displaySource) || /google/i.test(review.sourceUrl || "");
  const initials =
    displayName
      .split(/\s+/)
      .slice(0, 2)
      .map((p: string) => p.charAt(0).toUpperCase())
      .join("") || "JT";

  const showPlacement = typeof homepageSlotIndex === "number" && !previewOnly;

  return (
    <article className="h-full bg-white border border-[#E9E0D2] flex flex-col justify-between relative shadow-[0_10px_28px_rgba(24,61,43,0.035)] overflow-hidden">
      <div className="h-[2px] w-full bg-[#C49A58]/70" />

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5 min-w-0">
        <div className="space-y-3.5 min-w-0">
          {showPlacement && (
            <div className="flex flex-wrap items-center gap-1.5">
              {homepageSlotIndex! >= 0 ? (
                <span className="px-2.5 py-0.5 rounded-full bg-[#183D2B] text-[#E9E0D2] text-[10px] font-semibold uppercase tracking-wider">
                  Homepage Card #{homepageSlotIndex! + 1}
                </span>
              ) : review.status === "draft" ? (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-semibold uppercase tracking-wider">
                  Hidden Draft
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-[#F5EFE4] text-[#8B5E35] border border-[#E9E0D2] text-[10px] font-semibold uppercase tracking-wider">
                  Shown on /reviews Page
                </span>
              )}
              {!review.isVerifiedGenuine && (
                <span className="px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 text-[10px] font-semibold uppercase tracking-wider">
                  Needs Verified Tick
                </span>
              )}
            </div>
          )}

          {/* Header row matching ReviewEditorialCard */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E9E0D2]/70">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-serif italic text-sm text-[#8B5E35] shrink-0">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="h-3.5 w-[1px] bg-[#E9E0D2] shrink-0" />
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.15em] text-[#183D2B]/85 font-medium truncate">
                {isGoogle && <GoogleOfficialIcon className="w-3.5 h-3.5 shrink-0" />}
                <span className="truncate">{displaySource}</span>
              </span>
            </div>

            <div className="flex items-center gap-0.5 shrink-0">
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

          <div className="space-y-2.5 min-w-0">
            <Quote className="w-4 h-4 text-[#C49A58]/60" />
            <p className="font-serif text-sm sm:text-base leading-relaxed text-[#183D2B] line-clamp-4 break-words">
              &ldquo;{displayText || "Guest review quote goes here..."}&rdquo;
            </p>
          </div>

          {replyText && (
            <div className="p-2.5 bg-[#FFFCF5] border-l-2 border-l-[#8B5E35] text-[11px] text-[#242424]/75 line-clamp-2 break-words">
              <span className="font-semibold text-[#8B5E35] uppercase tracking-wider text-[9.5px] block">
                Jibu&apos;s Reply
              </span>
              {replyText}
            </div>
          )}
        </div>

        {/* Reviewer Attribution Footer */}
        <div className="pt-3 border-t border-[#E9E0D2]/80 flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#183D2B] text-[#E9E0D2] flex items-center justify-center font-serif text-xs shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="font-serif text-sm text-[#183D2B] truncate">{displayName}</p>
              <p className="text-[10.5px] text-[#242424]/65 font-light truncate">
                {[review.location, displayDate].filter(Boolean).join(" · ") || "Guest Traveller"}
              </p>
            </div>
          </div>
          {review.sourceUrl && <ArrowUpRight className="w-3.5 h-3.5 text-[#8B5E35] shrink-0" />}
        </div>
      </div>

      {!previewOnly && onEdit && onDelete && (
        <AdminCardActionBar
          reorderControls={reorderControls}
          status={review.status}
          onToggleStatus={onToggleStatus}
          statusLabels={{ published: "Published", draft: "Draft" }}
          onEdit={onEdit}
          onDelete={onDelete}
          editLabel="Edit"
        />
      )}
    </article>
  );
}

/** Live Homepage Google Reviews Header / Trust Ledger Preview Strip. */
export function AdminReviewsHomepageBarPreview({
  publishedReviews,
  googleUrl,
}: {
  publishedReviews: any[];
  googleUrl: string;
}) {
  const count = publishedReviews.length;
  const avg =
    count > 0
      ? (publishedReviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0) / count).toFixed(1)
      : null;

  return (
    <PreviewStageFrame
      title="Homepage Reviews Strip & Google Button Preview"
      subtitle="Top 4 verified published cards appear on Homepage; all appear on /reviews"
    >
      <div className="bg-white border border-[#E9E0D2] p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] flex items-center justify-center shrink-0">
            <GoogleOfficialIcon className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-serif text-lg sm:text-xl text-[#183D2B]">
                {avg ? `${avg} / 5.0` : "Google Reviews"}
              </span>
              {avg && (
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-[#C49A58] text-[#C49A58]" />
                  ))}
                </div>
              )}
            </div>
            <p className="text-[11px] text-[#242424]/70 font-light">
              {count > 0
                ? `Showing ${Math.min(4, count)} of ${count} verified guest stories on Homepage`
                : "Add verified guest reviews below to populate the 4-card Homepage showcase"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={
              googleUrl ||
              "https://www.google.com/maps/search/?api=1&query=Journeys+by+Jibu+Thomas+Kozhikode"
            }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E9E0D2] hover:border-[#8B5E35] text-[#183D2B] text-[11px] uppercase tracking-[0.14em] font-semibold transition-colors"
          >
            <GoogleOfficialIcon className="w-3.5 h-3.5" />
            <span>View Google Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#8B5E35]" />
          </a>
        </div>
      </div>
    </PreviewStageFrame>
  );
}

/** Mirrors TravelJournal.tsx Dispatch 01 (Panoramic Broadsheet) OR Portrait 4:5 Gallery cards. */
export function AdminJournalVisualCard({
  art,
  index,
  isLead = false,
  reorderControls,
  onToggleStatus,
  onEdit,
  onDelete,
  previewOnly = false,
}: {
  art: any;
  index: number;
  isLead?: boolean;
  reorderControls?: React.ReactNode;
  onToggleStatus?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  previewOnly?: boolean;
}) {
  const isVid = isVideoMedia(art.image, art.mediaType);
  const displayNum = String(index + 1).padStart(2, "0");

  if (isLead) {
    return (
      <div className="bg-white border border-[#E9E0D2] shadow-[0_14px_38px_rgba(24,61,43,0.06)] overflow-hidden flex flex-col">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 relative h-56 sm:h-72 bg-[#183D2B] overflow-hidden">
            {isVid ? (
              <video src={art.image} autoPlay muted loop playsInline className="w-full h-full object-cover" />
            ) : (
              <img
                src={art.image || "/images/generated/tea-plantation-approach.webp"}
                alt={art.title || "Lead story"}
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFFCF5]/95 border border-[#E9E0D2] text-[10px] uppercase tracking-[0.16em] text-[#183D2B] font-semibold">
              <span className="text-[#8B5E35]">Dispatch 01</span>
              <span>&middot;</span>
              <span>Homepage Lead Story</span>
            </div>
            {isVid && (
              <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/65 text-white text-[10px] uppercase font-semibold">
                <Film className="w-3 h-3 text-[#C49A58]" />
                <span>Video</span>
              </span>
            )}
          </div>

          <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between space-y-4 bg-[#FFFCF5]/50 min-w-0">
            <div className="space-y-2.5 min-w-0">
              <div className="flex items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.16em]">
                <span className="text-[#8B5E35] font-semibold truncate">{art.category || "Journal"}</span>
                {art.readTime && (
                  <span className="inline-flex items-center gap-1 text-[#242424]/65 shrink-0">
                    <Clock className="w-3 h-3 text-[#8B5E35]" />
                    {art.readTime}
                  </span>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl font-serif text-[#183D2B] font-normal leading-tight line-clamp-2 break-words">
                {art.title || "Untitled Story"}
              </h3>
              <p className="text-xs sm:text-sm text-[#242424]/75 font-light leading-relaxed line-clamp-3 break-words">
                {art.summary}
              </p>
            </div>
            <div className="pt-3 border-t border-[#E9E0D2] flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#183D2B] font-semibold">
                <span>Read Cover Dispatch</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
              <span className="font-serif italic text-xl text-[#8B5E35]/60">01</span>
            </div>
          </div>
        </div>

        {!previewOnly && onEdit && onDelete && (
          <AdminCardActionBar
            reorderControls={reorderControls}
            status={art.status}
            onToggleStatus={onToggleStatus}
            metaLabel={index < 5 ? "Appears on Homepage" : "Appears on /blog"}
            onEdit={onEdit}
            onDelete={onDelete}
            editLabel="Edit"
          />
        )}
      </div>
    );
  }

  return (
    <div className="border border-[#E9E0D2] bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col h-full">
      <div className="group relative aspect-[4/5] w-full bg-[#183D2B] overflow-hidden">
        {isVid ? (
          <video src={art.image} autoPlay muted loop playsInline className="w-full h-full object-cover" />
        ) : (
          <img
            src={art.image || "/images/generated/tea-plantation-approach.webp"}
            alt={art.title || "Travel Story"}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/15" />

        <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 bg-[#FFFCF5]/95 text-[#183D2B] text-[10px] font-mono tracking-[0.16em] font-semibold shrink-0">
            {displayNum}
          </span>
          {art.readTime && (
            <span className="px-2.5 py-1 bg-black/55 backdrop-blur-sm text-[10px] uppercase tracking-[0.14em] text-[#E9E0D2] truncate max-w-[130px]">
              {art.readTime}
            </span>
          )}
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#C49A58] z-20" />

        <div className="absolute inset-x-0 bottom-0 z-20 p-4 sm:p-5 space-y-1.5 min-w-0">
          <span className="text-[10px] uppercase tracking-[0.18em] text-[#E9E0D2]/90 font-medium block truncate">
            {art.category || "Travel Story"}
          </span>
          <h3 className="text-lg sm:text-xl font-serif text-white font-normal leading-snug line-clamp-3 break-words">
            {art.title || "Untitled Story"}
          </h3>
          {art.summary && (
            <p className="text-[11px] text-white/75 font-light line-clamp-2 break-words">
              {art.summary}
            </p>
          )}
        </div>
      </div>

      {!previewOnly && onEdit && onDelete && (
        <AdminCardActionBar
          reorderControls={reorderControls}
          status={art.status}
          onToggleStatus={onToggleStatus}
          metaLabel={index < 5 ? "Homepage" : "/blog only"}
          onEdit={onEdit}
          onDelete={onDelete}
          editLabel="Edit"
        />
      )}
    </div>
  );
}

/** Exact SocialMediaSection.tsx card mirror with attached reorder/toggle/edit dock. */
export function AdminSocialVisualCard({
  card,
  index,
  reorderControls,
  onToggleActive,
  onEdit,
  onDelete,
  previewOnly = false,
}: {
  card: any;
  index: number;
  reorderControls?: React.ReactNode;
  onToggleActive?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  previewOnly?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl bg-white border border-[#E9E0D2] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full ${
        card.active === false ? "opacity-65" : ""
      }`}
    >
      <div className="p-5 flex-1 flex flex-col justify-between gap-4 min-w-0">
        <div className="space-y-3 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white border border-[#E9E0D2] shadow-xs shrink-0">
              {renderPlatformIcon(card.iconKey, card.platform)}
            </div>
            {card.url ? (
              <ArrowUpRight className="w-4 h-4 text-[#8B5E35]" />
            ) : (
              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 font-medium">
                Link Pending
              </span>
            )}
          </div>

          <div className="min-w-0">
            <h4 className="font-serif text-lg text-[#183D2B] font-normal truncate">
              {card.platform || "Social Channel"}
            </h4>
            <p className="text-[11px] text-[#8B5E35] font-medium mt-0.5 truncate">
              {card.handle || "Official profile pending"}
            </p>
          </div>

          <p className="text-xs text-[#242424]/75 font-light leading-relaxed line-clamp-3 break-words">
            {card.caption || "Short description for this social channel."}
          </p>
        </div>

        <div className="pt-3 border-t border-[#E9E0D2]/80 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] font-semibold">
          <span className={card.url ? "text-[#183D2B]" : "text-[#242424]/45"}>
            {card.url ? card.cta || "Follow Us" : "Coming Soon"}
          </span>
          <span className="text-[10px] font-mono text-[#8B5E35]">#{index + 1}</span>
        </div>
      </div>

      {!previewOnly && onEdit && onDelete && (
        <AdminCardActionBar
          reorderControls={reorderControls}
          status={card.active === false ? "draft" : "published"}
          onToggleStatus={onToggleActive}
          statusLabels={{ published: "Shown", draft: "Hidden" }}
          onEdit={onEdit}
          onDelete={onDelete}
          editLabel="Edit"
        />
      )}
    </div>
  );
}

/** Exact FAQ.tsx editorial accordion row mirror with compact mobile-friendly controls. */
export function AdminFaqVisualRow({
  faq,
  index,
  reorderControls,
  onToggleStatus,
  onEdit,
  onDelete,
}: {
  faq: any;
  index: number;
  reorderControls: React.ReactNode;
  onToggleStatus: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const [isOpen, setIsOpen] = useState(index === 0);
  const itemNumber = String(index + 1).padStart(2, "0");

  return (
    <div className="border-b border-[#E9E0D2] last:border-b-0 bg-white">
      <div className="p-4 sm:p-5 space-y-3">
        <button
          type="button"
          onClick={() => setIsOpen((p) => !p)}
          className="relative w-full text-left flex items-start justify-between gap-3 cursor-pointer pl-3"
        >
          <span
            className={`absolute left-0 top-0.5 bottom-0.5 w-[2px] bg-[#8B5E35] transition-opacity ${
              isOpen ? "opacity-100" : "opacity-35"
            }`}
          />
          <div className="flex items-baseline gap-3 sm:gap-5 min-w-0 flex-1">
            <span className="font-serif italic text-sm text-[#8B5E35] shrink-0">{itemNumber}</span>
            <div className="min-w-0 flex-1 space-y-1">
              {faq.category && (
                <span className="inline-block text-[10px] uppercase tracking-[0.16em] text-[#8B5E35] font-medium">
                  {faq.category}
                </span>
              )}
              <h3 className="font-serif text-base sm:text-xl font-normal text-[#183D2B] leading-snug break-words">
                {faq.question}
              </h3>
            </div>
          </div>

          <span
            className={`mt-1 w-7 h-7 rounded-full border border-[#E9E0D2] flex items-center justify-center shrink-0 transition-transform ${
              isOpen ? "rotate-180 bg-[#183D2B] border-[#183D2B] text-white" : "text-[#183D2B]"
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </span>
        </button>

        {isOpen && (
          <div className="pt-1 pb-2 pl-7 sm:pl-11 text-[#242424]/80 text-xs sm:text-sm font-light leading-relaxed break-words whitespace-pre-line">
            {faq.answer}
          </div>
        )}
      </div>

      <AdminCardActionBar
        reorderControls={reorderControls}
        status={faq.status}
        onToggleStatus={onToggleStatus}
        statusLabels={{ published: "Visible", draft: "Hidden Draft" }}
        onEdit={onEdit}
        onDelete={onDelete}
        editLabel="Edit"
      />
    </div>
  );
}

/** Live Homepage Contact Consultation Section Preview. */
export function AdminContactVisualPreview({
  draft,
}: {
  draft: {
    phoneDisplay: string;
    phoneNumber: string;
    email: string;
    address: string;
    conciergeTitle: string;
    conciergeSubtitle: string;
    conciergeNote: string;
  };
}) {
  return (
    <PreviewStageFrame
      title="Contact & Consultation Live View"
      subtitle="Mirrors what guests see in the Private Consultation section"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-3 min-w-0">
          <span className="text-[10.5px] uppercase tracking-[0.2em] text-[#8B5E35] font-medium block">
            Private Consultation
          </span>
          <h3 className="font-serif text-xl sm:text-2xl text-[#183D2B] font-normal leading-snug break-words">
            {draft.conciergeTitle || "Direct Consultation with Jibu Thomas"}
          </h3>
          <p className="font-serif italic text-sm text-[#8B5E35] break-words">
            {draft.conciergeSubtitle || "Every journey begins with a conversation."}
          </p>
          <p className="text-xs text-[#242424]/75 font-light leading-relaxed break-words">
            {draft.conciergeNote ||
              "Personalised assistance before, during, and throughout your journey."}
          </p>
        </div>

        <div className="lg:col-span-5 p-4 rounded-2xl bg-white border border-[#E9E0D2] space-y-2.5 text-xs text-[#242424]/80 min-w-0">
          <div className="flex items-center gap-2.5">
            <Phone className="w-3.5 h-3.5 text-[#8B5E35] shrink-0" />
            <span className="font-medium truncate">
              {draft.phoneDisplay || draft.phoneNumber || siteConfig.contact.phoneDisplay}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="w-3.5 h-3.5 text-[#8B5E35] shrink-0" />
            <span className="truncate">{draft.email || siteConfig.contact.email}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="w-3.5 h-3.5 text-[#8B5E35] shrink-0 mt-0.5" />
            <span className="break-words">{draft.address || siteConfig.brand.homeBase}</span>
          </div>
          <div className="pt-2 border-t border-[#E9E0D2] inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#183D2B]">
            <WhatsAppIcon className="w-3.5 h-3.5 fill-[#25D366]" />
            <span>Message Jibu on WhatsApp</span>
          </div>
        </div>
      </div>
    </PreviewStageFrame>
  );
}

/** Live Dark Emerald Footer Preview matching Footer.tsx 1:1. */
export function AdminFooterVisualPreview({
  footerDraft,
  contactDraft,
  socialCards,
}: {
  footerDraft: {
    brandName: string;
    tagline: string;
    atelierDescription: string;
    copyrightText: string;
  };
  contactDraft: {
    phoneDisplay: string;
    email: string;
    address: string;
  };
  socialCards: any[];
}) {
  const activeSocials = (socialCards || []).filter((s) => s.active !== false && s.url?.trim());

  return (
    <PreviewStageFrame
      title="Website Footer Live View"
      subtitle="Updates live as you edit your tagline, company note, or copyright line"
    >
      <div className="bg-[#183D2B] text-[#FFFCF5] rounded-2xl p-5 sm:p-7 space-y-5 overflow-hidden">
        <div className="pb-5 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0">
            <img
              src="/images/logo.webp"
              alt={footerDraft.brandName || "Journeys by Jibu Thomas"}
              className="h-8 w-auto object-contain object-left brightness-0 invert opacity-95 shrink-0"
            />
            <div className="hidden sm:block w-[1px] h-6 bg-[#C49A58]/40 shrink-0" />
            <div className="min-w-0 space-y-1">
              <p className="font-serif italic text-sm sm:text-base text-[#E9E0D2] break-words">
                {footerDraft.tagline || "Travel, Tailored Around You."}
              </p>
              <p className="text-[11px] text-[#FFFCF5]/70 font-light truncate">
                {contactDraft.address || siteConfig.brand.homeBase} &bull;{" "}
                {contactDraft.phoneDisplay || siteConfig.contact.phoneDisplay}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="px-4 py-2 rounded-full bg-[#FFFCF5] text-[#183D2B] text-[10px] uppercase tracking-[0.16em] font-semibold">
              Plan Your Journey &rarr;
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 border border-white/15 text-[#FFFCF5] text-[10px] uppercase tracking-[0.14em]">
              <WhatsAppIcon className="w-3 h-3 fill-[#25D366]" />
              <span>WhatsApp</span>
            </span>
          </div>
        </div>

        {footerDraft.atelierDescription && (
          <p className="text-[11px] text-[#FFFCF5]/70 font-light leading-relaxed max-w-3xl break-words">
            {footerDraft.atelierDescription}
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[10.5px] text-[#FFFCF5]/70 font-light">
          <p className="break-words">
            {footerDraft.copyrightText || "© 2026 Journeys by Jibu Thomas. All Rights Reserved."}
          </p>
          {activeSocials.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 text-[#E9E0D2]">
              {activeSocials.map((s) => (
                <span key={s.id || s.platform} className="inline-flex items-center gap-1">
                  <span>{s.platform}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </PreviewStageFrame>
  );
}
