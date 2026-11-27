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
import { INITIAL_CONTACT_INFO } from "@/lib/seedData";
import {
  trackEnquirySubmitted,
  trackWhatsAppClick,
  trackPhoneCallClick,
} from "@/lib/analytics";
import ScrollReveal from "./ScrollReveal";

export default function ContactUs() {
  const content = useWebsiteContent();
  const contact = content.contactInfo || INITIAL_CONTACT_INFO;

  const [formData, setFormData] = useState({
    fullName: "",
    contactInfo: "",
    travelDates: "",
    message: "",
    hpWebsite: "", // Anti-spam honeypot
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
      const isEmail = formData.contactInfo.includes("@");
      const email = isEmail ? formData.contactInfo.trim() : `guest-${Date.now()}@journeysbyjibu.in`;
      const phone = !isEmail ? formData.contactInfo.trim() : "Provided via email";

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          email,
          phone,
          travelDates: formData.travelDates,
          message: formData.message,
          website: formData.hpWebsite, // Honeypot field
          preferredContactMethod: isEmail ? "email" : "whatsapp",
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
        setErrorMessage(data.error || "Failed to submit enquiry. Please reach out via WhatsApp.");
      }
    } catch {
      setErrorMessage("Connection issue. Please reach Jibu directly on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="pt-10 sm:pt-14 md:pt-16 pb-20 sm:pb-24 md:pb-28 bg-[#FFFCF5] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#8B5E35]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Apple-Style Slim Minimalist Typography */}
        <ScrollReveal className="mb-8 sm:mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 sm:pb-6 border-b border-[#E9E0D2]">
            <div className="space-y-2">
              <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-[#8B5E35] font-semibold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B5E35] animate-pulse" />
                DIRECT CONSULTATION &bull; PLAN YOUR JOURNEY
              </span>
              <h2 className="text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl font-sans font-light tracking-[-0.03em] text-[#183D2B] leading-[1.15]">
                Tell Us How You Wish to <span className="font-normal text-[#8B5E35]">Experience South India</span>.
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-light text-[#242424]/75 max-w-sm leading-relaxed self-start md:self-end">
              &ldquo;Your journey should feel like yours.&rdquo; Direct personal planning with founder Jibu Thomas.
            </p>
          </div>
        </ScrollReveal>

        {/* Minimal 2-Column Compact Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Direct Contact & Link to Full Planner */}
          <div className="lg:col-span-5 space-y-4">
            {/* Direct WhatsApp Card */}
            <div className="p-5 sm:p-6 rounded-[2rem] bg-white border border-[#E9E0D2] shadow-sm space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#25D366]/15 flex items-center justify-center text-[#25D366]">
                  <WhatsAppIcon className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#8B5E35] font-semibold block">
                    Fastest Response
                  </span>
                  <span className="font-serif text-lg text-[#183D2B]">WhatsApp Concierge</span>
                </div>
              </div>

              <p className="text-xs text-[#242424]/75 font-light leading-relaxed break-words">
                {contact.consultationNote || "Connect directly with Jibu Thomas for instant advice, route feasibility, and quick date inquiries."}
              </p>

              <a
                href={`https://wa.me/${contact.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(contact.whatsappPrefill || "Hello Jibu, I would like to consult about a journey to Kerala.")}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("homepage_contact_section", contact.whatsappPrefill)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>{contact.displayPhone || contact.phoneNumber}</span>
              </a>
            </div>

            {/* Direct Telephone & Atelier Details */}
            <div className="p-5 sm:p-6 rounded-[2rem] bg-white border border-[#E9E0D2] shadow-sm space-y-3 text-xs text-[#242424]/80">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#8B5E35] shrink-0" />
                <a
                  href={`tel:${contact.phoneNumber.replace(/[^0-9+]/g, "")}`}
                  onClick={() => trackPhoneCallClick(contact.phoneNumber, "homepage_contact_section")}
                  className="hover:text-[#183D2B] font-medium"
                >
                  {contact.displayPhone || contact.phoneNumber}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#8B5E35] shrink-0" />
                <a href={`mailto:${contact.email}`} className="hover:text-[#183D2B] break-all">
                  {contact.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#8B5E35] shrink-0" />
                <span className="break-words">{contact.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#8B5E35] shrink-0" />
                <span>{contact.officeHours}</span>
              </div>
            </div>

            {/* Link to Full Comprehensive Bespoke Planner */}
            <div className="p-5 rounded-2xl bg-[#183D2B]/5 border border-[#183D2B]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-serif text-[#183D2B] font-medium block">
                  Detailed Itinerary Planning?
                </span>
                <span className="text-[11px] text-[#242424]/70 font-light">
                  Submit specific flight, stay &amp; dietary preferences
                </span>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-[11px] uppercase tracking-wider font-semibold transition-all shrink-0 shadow-sm"
              >
                <span>Full Planner</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Streamlined Consultation Form */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-7 lg:p-8 rounded-[2.2rem] bg-white border border-[#E9E0D2] shadow-[0_12px_40px_rgba(24,61,43,0.06)]">
              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#183D2B]/10 text-[#183D2B] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif text-[#183D2B]">Thank You</h3>
                  <p className="text-sm text-[#242424]/75 font-light max-w-md mx-auto leading-relaxed">
                    Your enquiry has been received directly by Jibu Thomas. We will review your preliminary ideas and connect shortly via your preferred channel.
                  </p>
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ fullName: "", contactInfo: "", travelDates: "", message: "", hpWebsite: "" });
                    }}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#8B5E35] hover:underline font-semibold pt-2"
                  >
                    <span>Send Another Enquiry</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Anti-spam honeypot - invisible to human users */}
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
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        suppressHydrationWarning
                        placeholder="e.g. Eleanor Vance"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm text-[#242424] placeholder-[#242424]/40 focus:outline-none focus:border-[#183D2B] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                        WhatsApp or Email *
                      </label>
                      <input
                        type="text"
                        required
                        suppressHydrationWarning
                        placeholder="+44 7700 900077 or email"
                        value={formData.contactInfo}
                        onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm text-[#242424] placeholder-[#242424]/40 focus:outline-none focus:border-[#183D2B] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                      Approximate Travel Dates / Month
                    </label>
                    <input
                      type="text"
                      suppressHydrationWarning
                      placeholder="e.g. November 2026, 10–12 days"
                      value={formData.travelDates}
                      onChange={(e) => setFormData({ ...formData, travelDates: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm text-[#242424] placeholder-[#242424]/40 focus:outline-none focus:border-[#183D2B] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                      Dream Destinations or Travel Style
                    </label>
                    <textarea
                      rows={3}
                      suppressHydrationWarning
                      placeholder="e.g. We are interested in tea plantations in Munnar, backwater houseboats, and gentle village walks..."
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
                      className="w-full py-4 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <span>Submitting to Jibu Thomas...</span>
                      ) : (
                        <>
                          <span>Send My Journey Request</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-center text-[#242424]/60 font-light mt-2.5">
                      No automated cold calls. Direct personal consultation with Jibu Thomas.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
