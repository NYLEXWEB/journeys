"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  AlertCircle,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { buildWhatsAppUrl, resolveContactInfo } from "@/lib/businessConfig";
import {
  trackEnquirySubmitted,
  trackWhatsAppClick,
  trackPhoneCallClick,
} from "@/lib/analytics";
import { SectionHeader, TextReveal } from "./motion/EditorialReveal";

export default function ContactUs() {
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content.contactInfo);
  const whatsAppHref = buildWhatsAppUrl(
    contact,
    contact.whatsappPrefill || "Hello Jibu, I would like to consult about a journey to Kerala."
  );

  const [formData, setFormData] = useState({
    fullName: "",
    contactInfo: "",
    travelDates: "",
    message: "",
    hpWebsite: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMessage("");

    if (!formData.fullName.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }
    if (!formData.contactInfo.trim()) {
      setErrorMessage("Please provide a WhatsApp number or email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const trimmedContact = formData.contactInfo.trim();
      const isEmail = trimmedContact.includes("@");
      const email = isEmail ? trimmedContact : "";
      const phone = !isEmail ? trimmedContact : "Provided via email";

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email,
          phone,
          travelDates: formData.travelDates.trim(),
          message: formData.message.trim(),
          website: formData.hpWebsite,
          preferredContactMethod: isEmail ? "email" : "whatsapp",
          isQuickForm: true,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsSubmitted(true);
        trackEnquirySubmitted({
          fullName: formData.fullName,
          travelDates: formData.travelDates,
        });
      } else {
        setErrorMessage(
          data.error || "Unable to send your request right now. You may also message Jibu on WhatsApp."
        );
      }
    } catch {
      setErrorMessage("Connection issue. Please try again or reach Jibu directly via WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="pt-12 sm:pt-16 md:pt-20 pb-20 sm:pb-24 md:pb-28 bg-[#FFFCF5] relative overflow-hidden">
      {/* Unique Journey-Planning Line-Art Accents with Element-Logic Hover Animations */}
      <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 overflow-hidden z-20">
        {/* Top-Left: Tilted Vintage Travel Suitcase (Subtle jaunty tilt at rest, lifts & tag swings on hover) */}
        <div className="hidden md:block pointer-events-auto group/el travel-motif cursor-default absolute left-6 lg:left-14 top-10 lg:top-14 w-40 lg:w-52">
          <svg
            viewBox="0 0 220 180"
            fill="none"
            className="w-full h-auto text-[#8B5E35]/[0.44] group-hover/el:text-[#8B5E35]/[0.82] transition-colors duration-500"
          >
            <g className="origin-center [transform-box:fill-box] -rotate-[10deg] transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/el:-rotate-[4deg] group-hover/el:-translate-y-2">
              <path d="M84 52 L84 36 C84 30 90 26 96 26 L124 26 C130 26 136 30 136 36 L136 52" stroke="#183D2B" strokeOpacity="0.42" strokeWidth="1.45" />
              <rect x="38" y="52" width="144" height="96" rx="12" stroke="#183D2B" strokeOpacity="0.44" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
              <path d="M72 52 L72 148 M148 52 L148 148" stroke="currentColor" strokeWidth="1.55" />
              <rect x="67" y="92" width="10" height="14" rx="2" stroke="#183D2B" strokeOpacity="0.44" strokeWidth="1.25" fill="#FFFCF5" />
              <rect x="143" y="92" width="10" height="14" rx="2" stroke="#183D2B" strokeOpacity="0.44" strokeWidth="1.25" fill="#FFFCF5" />
              <path d="M38 70 Q56 70 56 52 M164 52 Q164 70 182 70" stroke="currentColor" strokeWidth="1.25" />
              {/* Swinging Luggage Tag */}
              <path
                d="M136 42 L162 60 L154 74 L132 58 Z"
                stroke="#183D2B"
                strokeOpacity="0.44"
                strokeWidth="1.25"
                fill="#FFFCF5"
                className="origin-top-left [transform-box:fill-box] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/el:-rotate-12"
              />
            </g>
          </svg>
        </div>

        {/* Top-Right: Touring Car on Scenic Ghat Road (Car drives uphill & wheels spin on hover) */}
        <div className="hidden md:block pointer-events-auto group/el travel-motif cursor-default absolute right-6 lg:right-14 top-10 lg:top-14 w-44 lg:w-60">
          <svg
            viewBox="0 0 280 180"
            fill="none"
            className="w-full h-auto text-[#183D2B]/[0.38] group-hover/el:text-[#183D2B]/[0.76] transition-colors duration-500"
          >
            {/* Winding Scenic Road */}
            <path d="M24 148 C92 148 108 106 162 104 C206 102 224 72 258 64" stroke="#8B5E35" strokeOpacity="0.52" strokeWidth="1.45" strokeLinecap="round" />
            <path d="M16 156 C94 156 112 114 166 112 C210 110 232 82 264 74" stroke="#8B5E35" strokeOpacity="0.36" strokeWidth="1.2" strokeDasharray="5 5" strokeLinecap="round" className="travel-dash-animated" />
            {/* Driving Touring Car */}
            <g className="origin-center [transform-box:fill-box] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/el:translate-x-4 group-hover/el:-translate-y-2">
              <g transform="translate(88 58) rotate(-8)">
                <path d="M16 32 L30 14 L74 14 L92 32 L114 34 C118 35 120 38 120 43 L120 50 L8 50 L8 41 C8 36 11 33 16 32 Z" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" fill="#8B5E35" fillOpacity="0.14" />
                <path d="M34 18 L52 18 L52 32 L22 32 Z M58 18 L72 18 L86 32 L58 32 Z" stroke="currentColor" strokeOpacity="0.42" strokeWidth="1.15" />
                <g className="origin-center [transform-box:fill-box] transition-transform duration-700 group-hover/el:rotate-180">
                  <circle cx="30" cy="50" r="9" stroke="currentColor" strokeWidth="1.45" fill="#FFFCF5" />
                  <path d="M30 43 L30 57 M23 50 L37 50" stroke="#8B5E35" strokeOpacity="0.5" strokeWidth="1" />
                </g>
                <g className="origin-center [transform-box:fill-box] transition-transform duration-700 group-hover/el:rotate-180">
                  <circle cx="96" cy="50" r="9" stroke="currentColor" strokeWidth="1.45" fill="#FFFCF5" />
                  <path d="M96 43 L96 57 M89 50 L103 50" stroke="#8B5E35" strokeOpacity="0.5" strokeWidth="1" />
                </g>
              </g>
            </g>
          </svg>
        </div>

        {/* Bottom-Left: Bespoke Journey Boarding Pass (Ticket straightens & pops up on hover) */}
        <div className="hidden lg:block pointer-events-auto group/el travel-motif cursor-default absolute left-8 bottom-4 w-44 xl:w-52">
          <svg
            viewBox="0 0 240 120"
            fill="none"
            className="w-full h-auto text-[#8B5E35]/[0.42] group-hover/el:text-[#8B5E35]/[0.82] transition-colors duration-500"
          >
            <g className="origin-center [transform-box:fill-box] transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/el:-translate-y-2 group-hover/el:rotate-[4deg] group-hover/el:scale-105">
              <g transform="translate(14 14) rotate(-4)">
                <path
                  d="M12 12 L148 12 L148 22 A8 8 0 0 0 156 22 L198 22 L198 86 L156 86 A8 8 0 0 0 148 86 L12 86 C6 86 2 82 2 76 L2 22 C2 16 6 12 12 12 Z"
                  stroke="#183D2B"
                  strokeOpacity="0.4"
                  strokeWidth="1.4"
                  fill="currentColor"
                  fillOpacity="0.1"
                />
                <path d="M152 24 L152 84" stroke="currentColor" strokeWidth="1.25" strokeDasharray="3 4" />
                <circle cx="40" cy="49" r="16" stroke="#183D2B" strokeOpacity="0.4" strokeWidth="1.25" />
                <ellipse cx="40" cy="49" rx="7" ry="16" stroke="currentColor" strokeWidth="1.1" />
                <path d="M24 49 L56 49 M70 40 L132 40 M70 54 L116 54 M70 66 L100 66" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
              </g>
            </g>
          </svg>
        </div>
      </div>

      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <SectionHeader
          eyebrow="Private Consultation"
          heading={
            <>
              Tell Us How You Wish to{" "}
              <span className="editorial-accent">Experience South India</span>
            </>
          }
          className="mb-8 sm:mb-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Clean Editorial Planner Invitation & Direct Details */}
          <TextReveal delay={0.1} className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#8B5E35] font-medium block">
                Guided Journey Planner
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#183D2B] font-normal leading-snug">
                Have clearer dates, interests, or group preferences?
              </h3>
              <p className="text-xs sm:text-sm text-[#242424]/85 font-light leading-relaxed">
                Walk through our four-step planner to share preferred regions, pace, stays, budget, and dietary or mobility requirements.
              </p>
              <div className="pt-1">
                <Link
                  href="/plan-your-journey"
                  className="btn-kinetic group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#183D2B] text-[#FFFCF5] text-xs uppercase tracking-[0.18em] font-semibold"
                >
                  <span>Open 4-Step Journey Planner</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            <div className="pt-7 border-t border-[#E9E0D2] space-y-3.5 text-xs sm:text-sm text-[#242424]/80">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#8B5E35] shrink-0" />
                <a
                  href={`tel:${contact.phoneNumber.replace(/[^0-9+]/g, "")}`}
                  onClick={() => trackPhoneCallClick(contact.phoneNumber, "homepage_contact_section")}
                  className="hover:text-[#183D2B] font-medium transition-colors"
                >
                  {contact.displayPhone || contact.phoneNumber}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#8B5E35] shrink-0" />
                <a href={`mailto:${contact.email}`} className="hover:text-[#183D2B] break-all transition-colors">
                  {contact.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#8B5E35] shrink-0" />
                <span className="break-words">{contact.address}</span>
              </div>
              {contact.officeHours && (
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#8B5E35] shrink-0" />
                  <span>{contact.officeHours}</span>
                </div>
              )}

              <div className="pt-4">
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("homepage_contact_section", contact.whatsappPrefill)}
                  className="editorial-link text-xs uppercase tracking-[0.18em] font-medium text-[#183D2B] hover:text-[#8B5E35] transition-colors pb-0.5"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current text-[#25D366]" />
                  <span>Message Jibu on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </TextReveal>

          {/* Right Column: Quick Consultation Form */}
          <TextReveal delay={0.18} className="lg:col-span-7">
            <div className="p-6 sm:p-8 lg:p-9 rounded-xl bg-white/80 border border-[#E9E0D2] transition-shadow duration-500 hover:shadow-[0_18px_40px_rgba(24,61,43,0.06)]">
              {isSubmitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#183D2B]/10 text-[#183D2B] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-serif text-[#183D2B]">Thank You</h3>
                  <p className="text-sm text-[#242424]/75 font-light max-w-md mx-auto leading-relaxed">
                    Your enquiry has been received. Jibu Thomas will review your preliminary note and respond via your chosen contact details.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4 pt-2">
                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          fullName: "",
                          contactInfo: "",
                          travelDates: "",
                          message: "",
                          hpWebsite: "",
                        });
                      }}
                      className="text-xs uppercase tracking-wider text-[#8B5E35] hover:underline font-semibold cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                    <Link
                      href="/plan-your-journey"
                      className="text-xs uppercase tracking-wider text-[#183D2B] hover:underline font-semibold"
                    >
                      Add More Trip Details &rarr;
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Anti-spam honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website-hp">Website</label>
                    <input
                      id="website-hp"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.hpWebsite}
                      onChange={(e) => setFormData({ ...formData, hpWebsite: e.target.value })}
                    />
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quick-fullname" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        id="quick-fullname"
                        type="text"
                        required
                        suppressHydrationWarning
                        placeholder="Your name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm text-[#242424] placeholder-[#242424]/40 focus:outline-none focus:border-[#183D2B] transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="quick-contact" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                        Email or WhatsApp *
                      </label>
                      <input
                        id="quick-contact"
                        type="text"
                        required
                        suppressHydrationWarning
                        placeholder="you@example.com or +44 7700 900077"
                        value={formData.contactInfo}
                        onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm text-[#242424] placeholder-[#242424]/40 focus:outline-none focus:border-[#183D2B] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quick-dates" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                      Approximate Travel Month &amp; Duration
                    </label>
                    <input
                      id="quick-dates"
                      type="text"
                      suppressHydrationWarning
                      placeholder="e.g. November 2026, 10–12 days"
                      value={formData.travelDates}
                      onChange={(e) => setFormData({ ...formData, travelDates: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm text-[#242424] placeholder-[#242424]/40 focus:outline-none focus:border-[#183D2B] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="quick-message" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                      Places or Experiences You Are Drawn To
                    </label>
                    <textarea
                      id="quick-message"
                      rows={3}
                      suppressHydrationWarning
                      placeholder="e.g. Tea estates in Munnar, quiet backwaters, heritage stays..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm text-[#242424] placeholder-[#242424]/40 focus:outline-none focus:border-[#183D2B] transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      suppressHydrationWarning
                      disabled={isSubmitting}
                      className="btn-kinetic group w-full py-3.5 rounded-full bg-[#183D2B] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <span>Sending Enquiry...</span>
                      ) : (
                        <>
                          <span>Send Enquiry</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-center text-[#242424]/60 font-light mt-2.5">
                      Direct personal planning with Jibu Thomas.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </TextReveal>
        </div>
      </div>
    </section>
  );
}
