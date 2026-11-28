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
import { HeadingReveal, TextReveal } from "./motion/EditorialReveal";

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
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 sm:pb-6 border-b border-[#E9E0D2]">
            <div className="space-y-2.5">
              <TextReveal>
                <span className="text-[11px] font-sans tracking-[0.22em] uppercase text-[#8B5E35] font-medium block">
                  Private Consultation
                </span>
              </TextReveal>
              <HeadingReveal delay={0.08}>
                <h2 className="editorial-heading text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl">
                  Tell Us How You Wish to <span className="editorial-accent">Experience South India</span>
                </h2>
              </HeadingReveal>
            </div>
            <TextReveal delay={0.14} className="self-start md:self-end">
              <p className="text-xs sm:text-sm font-light text-[#242424]/75 max-w-sm leading-relaxed">
                Direct personal planning with founder Jibu Thomas.
              </p>
            </TextReveal>
          </div>
        </div>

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
              <p className="text-xs sm:text-sm text-[#242424]/75 font-light leading-relaxed">
                Walk through our four-step planner to share preferred regions, pace, stays, budget, and dietary or mobility requirements.
              </p>
              <div className="pt-1">
                <Link
                  href="/plan-your-journey"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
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
                      className="w-full py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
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
