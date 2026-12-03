"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Globe, X } from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { siteConfig } from "@/config/siteConfig";
import { SectionHeader, StaggerItem, InteractiveFrame } from "./motion/EditorialReveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  InstagramIcon,
  FacebookIcon,
  YouTubeIcon,
  XIcon,
  ThreadsIcon,
} from "./SocialIcons";

export interface SocialChannelCard {
  id: string;
  platform: string;
  caption: string;
  iconKey: string;
  verifiedUrl: string;
  handleText: string;
  ctaLabel: string;
}

const DEFAULT_META_BY_PLATFORM: Record<
  string,
  { handle: string; caption: string; cta: string; iconKey: string }
> = {
  instagram: {
    handle: "@journeysbyjibu",
    caption: "Visual dispatches from misty tea ridges, quiet canals, and coastal hideaways.",
    cta: "Follow Stories",
    iconKey: "instagram",
  },
  facebook: {
    handle: "Journeys by Jibu Thomas",
    caption: "Guest travel reflections, seasonal route highlights, and regional updates.",
    cta: "Visit Page",
    iconKey: "facebook",
  },
  youtube: {
    handle: "Journeys by Jibu",
    caption: "Slow travel films across Kerala's Western Ghats, houseboats, and heritage towns.",
    cta: "Watch Films",
    iconKey: "youtube",
  },
  whatsapp: {
    handle: siteConfig.contact.phoneDisplay,
    caption: "Direct private travel consultation with Jibu Thomas in Calicut (Kozhikode).",
    cta: "Chat on WhatsApp",
    iconKey: "whatsapp",
  },
  x: {
    handle: "@journeysbyjibu",
    caption: "Monsoon notes, route advisories, and quiet observations from the road.",
    cta: "Follow Updates",
    iconKey: "x",
  },
  threads: {
    handle: "@journeysbyjibu",
    caption: "Daily moments from plantation stays, spice trails, and local kitchens.",
    cta: "Join Thread",
    iconKey: "threads",
  },
};

function renderPlatformIcon(iconKey: string, platform: string) {
  const key = (iconKey || platform || "").toLowerCase();
  if (key.includes("insta")) return <InstagramIcon className="w-5 h-5" />;
  if (key.includes("face")) return <FacebookIcon className="w-5 h-5" />;
  if (key.includes("you")) return <YouTubeIcon className="w-5 h-5" />;
  if (key.includes("whats")) return <WhatsAppIcon className="w-5 h-5 fill-[#25D366]" />;
  if (key === "x" || key.includes("twitter")) return <XIcon className="w-5 h-5 text-[#14171A]" />;
  if (key.includes("thread")) return <ThreadsIcon className="w-5 h-5 text-[#101010]" />;
  return <Globe className="w-5 h-5 text-[#183D2B]" />;
}

function getHoverBorderClass(iconKey: string, platform: string) {
  const key = (iconKey || platform || "").toLowerCase();
  if (key.includes("insta")) return "group-hover:border-[#d6249f]/35";
  if (key.includes("face")) return "group-hover:border-[#1877F2]/35";
  if (key.includes("you")) return "group-hover:border-[#FF0000]/35";
  if (key.includes("whats")) return "group-hover:border-[#25D366]/45";
  return "group-hover:border-[#183D2B]/40";
}

function extractVerifiedUrl(raw?: string): { url: string; handleFromUrl: string } {
  if (!raw || typeof raw !== "string") return { url: "", handleFromUrl: "" };
  const trimmed = raw.trim();
  if (!trimmed || trimmed === "#") return { url: "", handleFromUrl: "" };
  try {
    const parsed = new URL(trimmed);
    const rootSocialHosts = new Set([
      "instagram.com",
      "www.instagram.com",
      "facebook.com",
      "www.facebook.com",
      "youtube.com",
      "www.youtube.com",
      "x.com",
      "www.x.com",
      "twitter.com",
      "www.twitter.com",
      "threads.net",
      "www.threads.net",
    ]);
    const cleanPath = parsed.pathname.replace(/\/+$/, "");
    if (rootSocialHosts.has(parsed.hostname) && (!cleanPath || cleanPath === "/")) {
      return { url: "", handleFromUrl: "" };
    }
    const lastSeg = cleanPath.split("/").filter(Boolean).pop() || "";
    const handleFromUrl =
      parsed.hostname.includes("wa.me")
        ? ""
        : lastSeg.startsWith("@")
        ? lastSeg
        : lastSeg
        ? `@${lastSeg}`
        : "";
    return { url: trimmed, handleFromUrl };
  } catch {
    return { url: "", handleFromUrl: "" };
  }
}

export default function SocialMediaSection() {
  const content = useWebsiteContent();
  const [expandedChannel, setExpandedChannel] = useState<SocialChannelCard | null>(null);

  const cards = useMemo<SocialChannelCard[]>(() => {
    const cmsLinks: Array<{
      id?: string;
      platform?: string;
      handle?: string;
      caption?: string;
      cta?: string;
      iconKey?: string;
      url?: string;
      active?: boolean;
    }> = Array.isArray(content?.footerContent?.socialLinks)
      ? content.footerContent.socialLinks
      : [];

    if (cmsLinks.length > 0) {
      return cmsLinks
        .filter((item) => item && item.active !== false)
        .map((item, idx) => {
          const pKey = (item.iconKey || item.platform || "").toLowerCase();
          const defaults =
            DEFAULT_META_BY_PLATFORM[pKey] ||
            Object.entries(DEFAULT_META_BY_PLATFORM).find(([k]) => pKey.includes(k))?.[1] || {
              handle: "",
              caption: "Notes and updates from Journeys by Jibu Thomas.",
              cta: "Visit Profile",
              iconKey: "globe",
            };

          const configUrl =
            pKey.includes("insta")
              ? siteConfig.social.instagramUrl
              : pKey.includes("face")
              ? siteConfig.social.facebookUrl
              : pKey.includes("you")
              ? siteConfig.social.youtubeUrl
              : "";

          const parsed = extractVerifiedUrl(item.url || configUrl);
          const displayHandle =
            item.handle?.trim() ||
            parsed.handleFromUrl ||
            (parsed.url ? defaults.handle : "Official profile pending");

          return {
            id: item.id || `${pKey || "social"}-${idx}`,
            platform: item.platform || "Social",
            caption: item.caption?.trim() || defaults.caption,
            iconKey: item.iconKey || defaults.iconKey,
            verifiedUrl: parsed.url,
            handleText: displayHandle,
            ctaLabel: parsed.url ? item.cta?.trim() || defaults.cta : "Coming Soon",
          };
        });
    }

    // Default fallback cards if CMS has no social links yet
    return ["instagram", "facebook", "youtube", "x", "threads"].map((key) => {
      const def = DEFAULT_META_BY_PLATFORM[key];
      const configUrl =
        key === "instagram"
          ? siteConfig.social.instagramUrl
          : key === "facebook"
          ? siteConfig.social.facebookUrl
          : key === "youtube"
          ? siteConfig.social.youtubeUrl
          : "";
      const parsed = extractVerifiedUrl(configUrl);
      return {
        id: key,
        platform: key === "x" ? "X" : key.charAt(0).toUpperCase() + key.slice(1),
        caption: def.caption,
        iconKey: def.iconKey,
        verifiedUrl: parsed.url,
        handleText: parsed.handleFromUrl || "Official profile pending",
        ctaLabel: parsed.url ? def.cta : "Coming Soon",
      };
    });
  }, [content?.footerContent?.socialLinks]);

  if (cards.length === 0) return null;

  const lgGridCols =
    cards.length === 1
      ? "lg:grid-cols-1 max-w-md mx-auto"
      : cards.length === 2
      ? "lg:grid-cols-2 max-w-3xl mx-auto"
      : cards.length === 3
      ? "lg:grid-cols-3"
      : cards.length === 4
      ? "lg:grid-cols-4"
      : "lg:grid-cols-5";

  return (
    <section
      id="social"
      className="py-16 sm:py-20 md:py-24 bg-[#FFFCF5] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <SectionHeader
          eyebrow={`${siteConfig.brand.shortName} · ${siteConfig.brand.homeBase}`}
          heading={
            <>
              Follow Our <span className="editorial-accent">Journeys</span>
            </>
          }
          subtitle="Notes from the Western Ghats, Malabar coasts, and guest journeys across South India."
          className="mb-0"
        />

        <div className={`grid grid-cols-1 sm:grid-cols-2 ${lgGridCols} gap-4 sm:gap-5`}>
          {cards.map((ch, idx) => {
            const hoverClass = getHoverBorderClass(ch.iconKey, ch.platform);
            const cardBody = (
              <div
                className={`group h-full p-5 sm:p-6 rounded-2xl bg-white border border-[#E9E0D2] ${
                  ch.verifiedUrl
                    ? `${hoverClass} hover:shadow-[0_18px_40px_rgba(24,61,43,0.08)] cursor-pointer`
                    : "opacity-90"
                } transition-all duration-400 flex flex-col justify-between gap-5`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white border border-[#E9E0D2] shadow-xs">
                      {renderPlatformIcon(ch.iconKey, ch.platform)}
                    </div>
                    {ch.verifiedUrl && (
                      <ArrowUpRight className="w-4 h-4 text-[#8B5E35] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-serif text-lg text-[#183D2B] font-normal truncate">
                      {ch.platform}
                    </h3>
                    <p className="text-[11px] text-[#8B5E35] font-medium mt-0.5 truncate">
                      {ch.handleText}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs text-[#242424]/75 font-light leading-relaxed line-clamp-3 break-words">
                      {ch.caption}
                    </p>
                    {ch.caption.length > 115 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setExpandedChannel(ch);
                        }}
                        className="text-[10.5px] uppercase tracking-[0.14em] font-semibold text-[#8B5E35] hover:text-[#183D2B] cursor-pointer"
                      >
                        Read more
                      </button>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E9E0D2]/80 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] font-semibold">
                  <span className={ch.verifiedUrl ? "text-[#183D2B] group-hover:text-[#8B5E35] transition-colors" : "text-[#242424]/45"}>
                    {ch.ctaLabel}
                  </span>
                </div>
              </div>
            );

            return (
              <StaggerItem key={ch.id} index={idx}>
                <InteractiveFrame className="rounded-2xl h-full">
                  {ch.verifiedUrl ? (
                    <a
                      href={ch.verifiedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full"
                    >
                      {cardBody}
                    </a>
                  ) : (
                    <div className="h-full">{cardBody}</div>
                  )}
                </InteractiveFrame>
              </StaggerItem>
            );
          })}
        </div>
      </div>

      {expandedChannel && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setExpandedChannel(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFCF5] border border-[#E9E0D2] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white border border-[#E9E0D2] flex items-center justify-center">
                  {renderPlatformIcon(expandedChannel.iconKey, expandedChannel.platform)}
                </div>
                <div>
                  <h4 className="font-serif text-lg text-[#183D2B]">{expandedChannel.platform}</h4>
                  <p className="text-[11px] text-[#8B5E35]">{expandedChannel.handleText}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setExpandedChannel(null)}
                aria-label="Close"
                className="p-2 rounded-full hover:bg-black/5 text-[#183D2B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#242424]/85 font-light leading-relaxed break-words">
              {expandedChannel.caption}
            </p>
            {expandedChannel.verifiedUrl && (
              <a
                href={expandedChannel.verifiedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] text-white text-xs uppercase tracking-[0.16em] font-semibold"
              >
                <span>{expandedChannel.ctaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
