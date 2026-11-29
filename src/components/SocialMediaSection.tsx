"use client";

import React, { useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { trackCTAClick } from "@/lib/analytics";
import { HeadingReveal, TextReveal, StaggerItem, InteractiveFrame } from "./motion/EditorialReveal";
import {
  InstagramIcon,
  FacebookIcon,
  YouTubeIcon,
  XIcon,
  ThreadsIcon,
} from "./SocialIcons";

interface SocialChannelConfig {
  id: string;
  platform: string;
  handle: string;
  caption: string;
  cta: string;
  defaultUrl: string;
  accentGlow: string;
  iconBg: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SOCIAL_CHANNELS: SocialChannelConfig[] = [
  {
    id: "instagram",
    platform: "Instagram",
    handle: "@journeysbyjibu",
    caption: "Visual dispatches from misty tea ridges, quiet canals, and coastal hideaways.",
    cta: "Follow Stories",
    defaultUrl: "https://www.instagram.com/journeysbyjibu",
    accentGlow: "group-hover:border-[#d6249f]/35",
    iconBg: "bg-white border border-[#E9E0D2]",
    icon: InstagramIcon,
  },
  {
    id: "facebook",
    platform: "Facebook",
    handle: "Journeys by Jibu Thomas",
    caption: "Guest travel reflections, seasonal route highlights, and regional updates.",
    cta: "Visit Page",
    defaultUrl: "https://www.facebook.com/journeysbyjibu",
    accentGlow: "group-hover:border-[#1877F2]/35",
    iconBg: "bg-white border border-[#E9E0D2]",
    icon: FacebookIcon,
  },
  {
    id: "youtube",
    platform: "YouTube",
    handle: "Journeys by Jibu",
    caption: "Slow travel films across Kerala's Western Ghats, houseboats, and heritage towns.",
    cta: "Watch Films",
    defaultUrl: "https://www.youtube.com/@journeysbyjibu",
    accentGlow: "group-hover:border-[#FF0000]/35",
    iconBg: "bg-white border border-[#E9E0D2]",
    icon: YouTubeIcon,
  },
  {
    id: "x",
    platform: "X",
    handle: "@journeysbyjibu",
    caption: "Monsoon notes, route advisories, and quiet observations from the road.",
    cta: "Follow Updates",
    defaultUrl: "https://x.com/journeysbyjibu",
    accentGlow: "group-hover:border-[#242424]/40",
    iconBg: "bg-white border border-[#E9E0D2] text-[#14171A]",
    icon: XIcon,
  },
  {
    id: "threads",
    platform: "Threads",
    handle: "@journeysbyjibu",
    caption: "Daily moments from plantation stays, spice trails, and local kitchens.",
    cta: "Join Thread",
    defaultUrl: "https://www.threads.net/@journeysbyjibu",
    accentGlow: "group-hover:border-[#242424]/40",
    iconBg: "bg-white border border-[#E9E0D2] text-[#101010]",
    icon: ThreadsIcon,
  },
];

export default function SocialMediaSection() {
  const content = useWebsiteContent();

  const resolvedChannels = useMemo(() => {
    const cmsLinks: Array<{ platform?: string; url?: string; active?: boolean }> = Array.isArray(
      content?.footerContent?.socialLinks
    )
      ? content.footerContent.socialLinks
      : [];

    return SOCIAL_CHANNELS.map((channel) => {
      const matched = cmsLinks.find(
        (s) =>
          s?.platform &&
          (s.platform.toLowerCase() === channel.platform.toLowerCase() ||
            (channel.id === "x" && s.platform.toLowerCase().includes("twitter")))
      );

      // If admin explicitly saved a non-root profile URL, prefer it; otherwise use verified default profile URL
      let finalUrl = channel.defaultUrl;
      if (matched?.url && matched.active !== false) {
        try {
          const parsed = new URL(matched.url);
          if (parsed.pathname.length > 1) {
            finalUrl = matched.url;
          }
        } catch {
          // keep defaultUrl
        }
      }

      return {
        ...channel,
        url: finalUrl,
      };
    });
  }, [content?.footerContent?.socialLinks]);

  return (
    <section
      id="social"
      className="pt-14 sm:pt-18 md:pt-22 pb-16 sm:pb-22 md:pb-24 bg-[#F7F1E7]/55 border-t border-[#E9E0D2] relative overflow-hidden"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 sm:pb-6 border-b border-[#E9E0D2]">
            <div className="space-y-2.5">
              <TextReveal>
                <span className="text-[11px] font-sans tracking-[0.22em] uppercase text-[#8B5E35] font-medium block">
                  Follow Along
                </span>
              </TextReveal>
              <HeadingReveal delay={0.08}>
                <h2 className="editorial-heading text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl">
                  Dispatches in Motion, <span className="editorial-accent">Across Every Channel</span>
                </h2>
              </HeadingReveal>
            </div>

            <TextReveal delay={0.14} className="self-start md:self-end">
              <p className="text-xs sm:text-sm font-light text-[#242424]/75 max-w-md leading-relaxed">
                Seasonal landscapes, unhurried backwater mornings, and stories from the road across South India.
              </p>
            </TextReveal>
          </div>
        </div>

        {/* 5-Channel Editorial Social Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {resolvedChannels.map((item, idx) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.id} index={idx}>
                <InteractiveFrame enableTilt={false} className="h-full rounded-2xl">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackCTAClick(`Social: ${item.platform}`, item.url, "SocialMediaSection")}
                    className={`center-rule-hover group relative flex flex-col justify-between h-full p-5 sm:p-6 rounded-2xl bg-[#FFFCF5] border border-[#E9E0D2] ${item.accentGlow} transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(24,61,43,0.09)] overflow-hidden`}
                  >
                    <div className="spotlight-sheen absolute inset-0 z-0" />

                    <div className="relative z-10 space-y-4">
                      {/* Official Brand Icon Badge + Platform Name */}
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`w-11 h-11 rounded-full flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-110 ${item.iconBg}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>

                        <span className="w-8 h-8 rounded-full border border-[#E9E0D2] flex items-center justify-center text-[#183D2B]/60 group-hover:bg-[#183D2B] group-hover:border-[#183D2B] group-hover:text-[#FFFCF5] transition-all duration-300">
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-serif text-xl text-[#183D2B] font-normal group-hover:text-[#8B5E35] transition-colors">
                          {item.platform}
                        </h3>
                        <p className="text-[11px] font-mono text-[#8B5E35] tracking-tight truncate">
                          {item.handle}
                        </p>
                      </div>

                      <p className="text-xs text-[#242424]/70 font-light leading-relaxed">
                        {item.caption}
                      </p>
                    </div>

                    <div className="relative z-10 pt-5 mt-5 border-t border-[#E9E0D2]/70 flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#183D2B] group-hover:text-[#8B5E35] transition-colors">
                        {item.cta}
                      </span>
                      <span className="text-[10px] font-serif italic text-[#8B5E35]/70">
                        0{idx + 1}
                      </span>
                    </div>
                  </a>
                </InteractiveFrame>
              </StaggerItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}
