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

export default function Footer() {
  const content = useWebsiteContent();
  const footer = resolveFooterContent(content?.footerContent);
  const contact = resolveContactInfo(content?.contactInfo);

  const activeSocials: ResolvedSocialLink[] = footer.socialLinks;

  return (
    <footer className="bg-[#183D2B] text-[#FFFCF5] pt-12 sm:pt-14 pb-16 sm:pb-20 border-t border-[#8B5E35]/30 relative overflow-hidden">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header Row */}
        <div className="pb-8 border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <Link href="/" className="inline-block">
              <div className="relative h-11 sm:h-12 w-48 sm:w-52">
                <Image
                  src="/images/logo.webp"
                  alt={footer.brandName}
                  fill
                  sizes="210px"
                  className="object-contain object-left brightness-0 invert opacity-95"
                />
              </div>
            </Link>
            <div className="hidden sm:block w-[1px] h-8 bg-white/20" />
            <p className="font-sans font-light text-sm text-[#E9E0D2] tracking-wide">
              {footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3">
            <Link
              href="/plan-your-journey"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FFFCF5] hover:bg-[#E9E0D2] text-[#183D2B] text-xs uppercase tracking-wider font-semibold transition-colors"
            >
              <span>Plan Your Journey</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={buildWhatsAppUrl(contact, "Hello Jibu, I would like to plan a journey to Kerala.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FFFCF5] text-xs uppercase tracking-wider font-medium border border-white/15 transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 fill-[#25D366]" />
              <span>WhatsApp Jibu</span>
            </a>
          </div>
        </div>

        {/* 4-Column Directory Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10 border-b border-white/10 text-xs">
          {/* Column 1: Brand & Contact */}
          <div className="space-y-3">
            <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E9E0D2] font-semibold block">
              {footer.brandName}
            </span>
            <p className="text-[#FFFCF5]/75 font-light leading-relaxed">
              {footer.atelierDescription}
            </p>
            <div className="space-y-2 pt-1 text-[#E9E0D2] font-light">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#8B5E35] shrink-0" />
                <span>{contact.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#8B5E35] shrink-0" />
                <a href={`tel:${contact.phoneNumber.replace(/[^0-9+]/g, "")}`} className="hover:text-white transition-colors">
                  {contact.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#8B5E35] shrink-0" />
                <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors break-all">
                  {contact.email}
                </a>
              </p>
            </div>

            {activeSocials.length > 0 && (
              <div className="pt-2">
                <span className="text-[10px] uppercase tracking-wider text-[#E9E0D2]/70 font-medium block mb-2">
                  Connect
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeSocials.map((soc) => {
                    const p = soc.platform.toLowerCase();
                    const renderIcon = () => {
                      if (p.includes("whatsapp")) return <WhatsAppIcon className="w-3.5 h-3.5 fill-[#25D366]" />;
                      if (p.includes("instagram")) return <InstagramIcon className="w-3.5 h-3.5" />;
                      if (p.includes("facebook")) return <FacebookIcon className="w-3.5 h-3.5" />;
                      if (p.includes("youtube")) return <YouTubeIcon className="w-3.5 h-3.5" />;
                      if (p === "x" || p.includes("twitter")) return <XIcon className="w-3 h-3 text-white" />;
                      if (p.includes("threads")) return <ThreadsIcon className="w-3.5 h-3.5 text-white" />;
                      return <Globe className="w-3 h-3 text-[#8B5E35]" />;
                    };
                    return (
                      <a
                        key={soc.platform}
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#E9E0D2] hover:text-white text-[11px] font-sans transition-colors inline-flex items-center gap-1.5"
                      >
                        {renderIcon()}
                        <span>{soc.platform}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Column 2: Explore */}
          <div className="space-y-3">
            <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E9E0D2] font-semibold block">
              Explore
            </span>
            <ul className="space-y-2.5 text-[#FFFCF5]/75 font-light">
              <li>
                <Link href="/destinations" className="hover:text-[#E9E0D2] transition-colors flex items-center justify-between">
                  <span>Kerala &amp; South India</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </Link>
              </li>
              <li>
                <Link href="/journeys" className="hover:text-[#E9E0D2] transition-colors flex items-center justify-between">
                  <span>Journeys</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </Link>
              </li>
              <li>
                <Link href="/experiences" className="hover:text-[#E9E0D2] transition-colors flex items-center justify-between">
                  <span>Experiences</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-[#E9E0D2] transition-colors flex items-center justify-between">
                  <span>Travel Guide &amp; Stories</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Journeys by Jibu Thomas */}
          <div className="space-y-3">
            <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E9E0D2] font-semibold block">
              About JBJT
            </span>
            <ul className="space-y-2.5 text-[#FFFCF5]/75 font-light">
              <li>
                <Link href="/about#jibu" className="hover:text-[#E9E0D2] transition-colors">
                  Meet Jibu Thomas
                </Link>
              </li>
              <li>
                <Link href="/about#why-us" className="hover:text-[#E9E0D2] transition-colors">
                  Why Travel With Us
                </Link>
              </li>
              <li>
                <Link href="/plan-your-journey" className="hover:text-[#E9E0D2] transition-colors">
                  How We Plan Your Journey
                </Link>
              </li>
              <li>
                <Link href="/about#philosophy" className="hover:text-[#E9E0D2] transition-colors">
                  Travel Philosophy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Enquire */}
          <div className="space-y-3">
            <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E9E0D2] font-semibold block">
              Start Planning
            </span>
            <ul className="space-y-2.5 text-[#FFFCF5]/75 font-light">
              <li>
                <Link href="/plan-your-journey" className="hover:text-[#E9E0D2] transition-colors font-medium text-white flex items-center justify-between">
                  <span>Plan Your Journey</span>
                  <ArrowUpRight className="w-3 h-3 text-[#8B5E35]" />
                </Link>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(contact, "Hello Jibu, I would like to plan a journey to Kerala.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors flex items-center gap-1.5"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] fill-current" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-[#E9E0D2] transition-colors">
                  Email Consultation
                </a>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[#E9E0D2] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Policies Row */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between text-[11px] text-[#FFFCF5]/65 font-light gap-4 text-center lg:text-left">
          <p>{footer.copyrightText}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>&bull;</span>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>&bull;</span>
            <Link href="/booking-policy" className="hover:text-white transition-colors">
              Booking Policy
            </Link>
            <span>&bull;</span>
            <Link href="/cancellation-refund-policy" className="hover:text-white transition-colors">
              Cancellation &amp; Refund
            </Link>
            <span>&bull;</span>
            <Link href="/cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
