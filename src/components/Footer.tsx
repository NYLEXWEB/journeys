"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight, Globe } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  InstagramIcon,
  FacebookIcon,
  YouTubeIcon,
  XIcon,
  ThreadsIcon,
} from "./SocialIcons";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import {
  resolveContactInfo,
  resolveFooterContent,
  buildWhatsAppUrl,
  type ResolvedSocialLink,
} from "@/lib/businessConfig";

const EXPLORE_LINKS = [
  { label: "Destinations", href: "/destinations" },
  { label: "Journeys", href: "/journeys" },
  { label: "Experiences", href: "/experiences" },
  { label: "Travel Journal", href: "/journal" },
];

const ABOUT_LINKS = [
  { label: "Meet Jibu Thomas", href: "/about#jibu" },
  { label: "Our Story", href: "/about#story" },
  { label: "Travel Philosophy", href: "/about#philosophy" },
  { label: "Guest Reviews", href: "/reviews" },
  { label: "FAQs", href: "/#faq" },
];

const POLICY_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Booking & Payment", href: "/booking-policy" },
  { label: "Cancellation & Refund", href: "/cancellation-refund-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

export default function Footer() {
  const content = useWebsiteContent();
  const footer = resolveFooterContent(content?.footerContent);
  const contact = resolveContactInfo(content?.contactInfo);
  const activeSocials: ResolvedSocialLink[] = footer.socialLinks;

  return (
    <footer className="bg-[#183D2B] text-[#FFFCF5] pt-10 sm:pt-12 pb-8 sm:pb-10 border-t border-[#8B5E35]/40 relative overflow-hidden">
      {/* Subtle Ambient Kerala Coast & Horizon Travel Line Art */}
      <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0">
        <svg
          viewBox="0 0 420 150"
          fill="none"
          className="hidden md:block absolute right-6 bottom-2 w-72 lg:w-96 h-auto text-[#E9E0D2]/[0.08]"
        >
          <path d="M40 120 Q130 92 220 116 T390 108" stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 5" />
          <path d="M312 118 C316 88 324 62 334 38" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path
            d="M334 38 C318 32 302 36 292 48 M334 38 C322 22 306 18 290 22 M334 38 C348 24 366 26 376 40 M334 38 C350 38 364 46 370 60"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="235" cy="54" r="14" stroke="#C49A58" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        {/* Band 1: Signature Compact Horizon Strip */}
        <div className="pb-7 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Link href="/" className="inline-block shrink-0 group">
              <div className="relative h-10 sm:h-11 w-44 sm:w-48 transition-transform duration-300 group-hover:scale-[1.02]">
                <Image
                  src="/images/logo.webp"
                  alt={footer.brandName}
                  fill
                  sizes="195px"
                  className="object-contain object-left brightness-0 invert opacity-95"
                />
              </div>
            </Link>
            <div className="hidden sm:block w-[1px] h-7 bg-[#C49A58]/40" />
            <div className="space-y-1">
              <p className="font-serif italic text-base sm:text-lg text-[#E9E0D2]">
                {footer.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#FFFCF5]/70 font-light">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#C49A58]" />
                  <span>{contact.address}</span>
                </span>
                <a
                  href={`tel:${contact.phoneNumber.replace(/[^0-9+]/g, "")}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#E9E0D2] transition-colors"
                >
                  <Phone className="w-3 h-3 text-[#C49A58]" />
                  <span>{contact.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#E9E0D2] transition-colors"
                >
                  <Mail className="w-3 h-3 text-[#C49A58]" />
                  <span>{contact.email}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/plan-your-journey"
              className="btn-kinetic group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFFCF5] text-[#183D2B] hover:text-[#FFFCF5] text-[11px] uppercase tracking-[0.18em] font-semibold"
            >
              <span>Plan Your Journey</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href={buildWhatsAppUrl(contact, "Hello Jibu, I would like to plan a journey to Kerala.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FFFCF5] text-[11px] uppercase tracking-[0.16em] font-medium border border-white/15 transition-all duration-300 hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 fill-[#25D366]" />
              <span>WhatsApp</span>
            </a>

            
          </div>
        </div>

        {/* Band 2: Compact 3-Group Navigation & Policy Ledger */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-white/10 text-xs">
          {/* Group 1: Explore */}
          <div className="space-y-2.5">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#C49A58] font-semibold block">
              Explore
            </span>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[#FFFCF5]/80 font-light">
              {EXPLORE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group inline-flex items-center gap-1 hover:text-[#E9E0D2] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#C49A58] transition-all duration-200" />
                </Link>
              ))}
            </div>
          </div>

          {/* Group 2: About JBJT */}
          <div className="space-y-2.5">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#C49A58] font-semibold block">
              Journeys by Jibu Thomas
            </span>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[#FFFCF5]/80 font-light">
              {ABOUT_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group inline-flex items-center gap-1 hover:text-[#E9E0D2] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#C49A58] transition-all duration-200" />
                </Link>
              ))}
            </div>
          </div>

          {/* Group 3: Legal & Policies */}
          <div className="space-y-2.5">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#C49A58] font-semibold block">
              Policies &amp; Guest Care
            </span>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-[#FFFCF5]/80 font-light">
              {POLICY_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group inline-flex items-center gap-1 hover:text-[#E9E0D2] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#C49A58] transition-all duration-200" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Band 3: Minimal Copyright Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#FFFCF5]/70 font-light text-center sm:text-left">
          <p>{footer.copyrightText}</p>
          <p className="text-[#E9E0D2]/80">
            Personalised assistance before, during &amp; throughout your journey &middot; {contact.address}
          </p>
        </div>
        {activeSocials.length > 0 && (
          <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-[11px] text-[#E9E0D2]/75">
            {activeSocials.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <span>{s.platform}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
}
