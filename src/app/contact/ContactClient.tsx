"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { buildWhatsAppUrl, resolveContactInfo } from "@/lib/businessConfig";
import {
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  Check,
} from "lucide-react";

const REGION_OPTIONS = [
  "Kerala (Highlights & Classics)",
  "Munnar & Western Ghats Highlands",
  "Alleppey & Kumarakom Backwaters",
  "Coastal Kerala (Varkala, Marari & Bekal)",
  "Northern Kerala (Wayanad, Kozhikode & Kannur)",
  "Tamil Nadu Extension",
  "Karnataka Extension",
  "Open to Jibu's Suggestions",
];

const INTEREST_OPTIONS = [
  "Backwaters & Houseboats",
  "Tea & Hill Country",
  "Nature & Wildlife",
  "Culture & Heritage",
  "Beaches & Coastal Stays",
  "Food & Local Cuisine",
  "Village & Community Visits",
  "Ayurveda & Wellness",
  "Family & Multi-Generational Comfort",
];

const PACE_OPTIONS = [
  "Slow & unhurried (fewer stops, longer stays)",
  "Balanced (comfort with steady exploration)",
  "Active & immersive (covering wider ground)",
];

const STAY_STYLE_OPTIONS = [
  "Heritage planters' bungalows & character homes",
  "Luxury boutique resorts & retreats",
  "Mix of heritage & boutique comfort stays",
  "Calm mid-range & family-run homestays",
];

const CURRENCY_OPTIONS = ["GBP", "EUR", "USD", "AUD", "INR", "SGD", "CHF"];

const COUNTRY_CODES = [
  { code: "+44", label: "UK (+44)" },
  { code: "+1", label: "US/CA (+1)" },
  { code: "+61", label: "AU (+61)" },
  { code: "+49", label: "DE (+49)" },
  { code: "+33", label: "FR (+33)" },
  { code: "+31", label: "NL (+31)" },
  { code: "+41", label: "CH (+41)" },
  { code: "+91", label: "IN (+91)" },
  { code: "+65", label: "SG (+65)" },
  { code: "+971", label: "UAE (+971)" },
];

const STEPS = [
  { num: 1, title: "Your Trip", subtitle: "Regions, timing & group" },
  { num: 2, title: "Your Interests", subtitle: "What draws you to South India" },
  { num: 3, title: "Your Preferences", subtitle: "Pace, stays & practical care" },
  { num: 4, title: "Your Details", subtitle: "How Jibu should reach you" },
] as const;

export default function ContactClient({ mode = "plan" }: { mode?: "plan" | "contact" }) {
  const isContactDesk = mode === "contact";
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content.contactInfo);
  const whatsAppHref = buildWhatsAppUrl(contact);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [formData, setFormData] = useState({
    travelRegions: ["Kerala (Highlights & Classics)"],
    travelMonth: "",
    duration: "10 to 13 days",
    adultCount: 2,
    childrenCount: 0,
    childrenAges: "",
    specialInterests: ["Backwaters & Houseboats", "Tea & Hill Country"],
    preferredPace: PACE_OPTIONS[0],
    accommodationStyle: STAY_STYLE_OPTIONS[0],
    budgetCurrency: "GBP",
    budgetExpectation: "",
    mobilityRequirements: "",
    dietaryRequirements: "",
    message: "",
    fullName: "",
    country: "",
    email: "",
    whatsappCountryCode: "+44",
    phone: "",
    preferredContactMethod: "whatsapp",
    hpWebsite: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const dest = params.get("destination");
      const journey = params.get("journey");
      const experience = params.get("experience");
      const topic = params.get("topic");
      const presetNotes = [
        dest ? `Interested in including ${dest}.` : "",
        journey ? `Inspired by sample route: ${journey}.` : "",
        experience ? `Interested in experience: ${experience}.` : "",
        topic ? `Question following travel guide: ${topic}.` : "",
      ]
        .filter(Boolean)
        .join(" ");

      const matchedInterests = new Set<string>();
      const expText = `${experience || ""} ${journey || ""}`.toLowerCase();
      if (/backwater|houseboat/.test(expText)) matchedInterests.add("Backwaters & Houseboats");
      if (/hill|tea|plantation|scenic|photography/.test(expText)) matchedInterests.add("Tea & Hill Country");
      if (/nature|wildlife/.test(expText)) matchedInterests.add("Nature & Wildlife");
      if (/culture|heritage|art|performance|market|theyyam/.test(expText)) matchedInterests.add("Culture & Heritage");
      if (/beach|coastal/.test(expText)) matchedInterests.add("Beaches & Coastal Stays");
      if (/culinary|food|malabar/.test(expText)) matchedInterests.add("Food & Local Cuisine");
      if (/village|community/.test(expText)) matchedInterests.add("Village & Community Visits");
      if (/wellness|ayurveda/.test(expText)) matchedInterests.add("Ayurveda & Wellness");
      if (/family|senior/.test(expText)) matchedInterests.add("Family & Multi-Generational Comfort");

      if (presetNotes || matchedInterests.size > 0) {
        setFormData((prev) => ({
          ...prev,
          message: prev.message || presetNotes,
          specialInterests:
            matchedInterests.size > 0
              ? Array.from(new Set([...prev.specialInterests, ...matchedInterests]))
              : prev.specialInterests,
        }));
      }
    }
  }, []);

  const toggleRegion = (region: string) => {
    setFormData((prev) => {
      const exists = prev.travelRegions.includes(region);
      if (exists) {
        if (prev.travelRegions.length === 1) return prev;
        return { ...prev, travelRegions: prev.travelRegions.filter((r) => r !== region) };
      }
      return { ...prev, travelRegions: [...prev.travelRegions, region] };
    });
  };

  const toggleInterest = (interest: string) => {
    setFormData((prev) => {
      const exists = prev.specialInterests.includes(interest);
      return {
        ...prev,
        specialInterests: exists
          ? prev.specialInterests.filter((i) => i !== interest)
          : [...prev.specialInterests, interest],
      };
    });
  };

  const goNext = () => {
    setErrorMessage("");
    if (step === 1 && formData.childrenCount > 0 && !formData.childrenAges.trim()) {
      setErrorMessage("Please share approximate ages of children travelling so we pace activities well.");
      return;
    }
    if (step < 4) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 180, behavior: "smooth" });
      }
    }
  };

  const goBack = () => {
    setErrorMessage("");
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMessage("");

    if (!formData.fullName.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!formData.phone.trim() || formData.phone.replace(/[^0-9]/g, "").length < 6) {
      setErrorMessage("Please enter a valid phone or WhatsApp number.");
      return;
    }

    setIsSubmitting(true);

    try {
      const guestsSummary =
        formData.childrenCount > 0
          ? `${formData.adultCount} Adults, ${formData.childrenCount} Children (Ages: ${formData.childrenAges || "not specified"})`
          : `${formData.adultCount} ${formData.adultCount === 1 ? "Adult" : "Adults"}`;

      const composedPhone = `${formData.whatsappCountryCode} ${formData.phone.trim()}`.trim();

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: composedPhone,
          whatsappCountryCode: formData.whatsappCountryCode,
          countryOrCity: formData.country.trim(),
          travelRegions: formData.travelRegions,
          travelDates: formData.travelMonth.trim(),
          approximateDays: formData.duration,
          guestsCount: guestsSummary,
          adultCount: formData.adultCount,
          childrenCount: formData.childrenCount,
          childrenAges: formData.childrenCount > 0 ? formData.childrenAges.trim() : "",
          preferredPace: formData.preferredPace,
          accommodationStyle: formData.accommodationStyle,
          specialInterests: formData.specialInterests,
          budgetExpectation: formData.budgetExpectation.trim(),
          budgetCurrency: formData.budgetCurrency,
          mobilityRequirements: formData.mobilityRequirements.trim(),
          dietaryRequirements: formData.dietaryRequirements.trim(),
          message: formData.message.trim(),
          preferredContactMethod: formData.preferredContactMethod,
          website: formData.hpWebsite,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsSubmitted(true);
        if (typeof window !== "undefined") {
          window.scrollTo({ top: 140, behavior: "smooth" });
        }
      } else {
        setErrorMessage(
          data.error || "Unable to submit right now. You may also contact Jibu directly on WhatsApp."
        );
      }
    } catch {
      setErrorMessage("Connection issue. Please try submitting again or message Jibu on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFCF5] text-[#242424] flex flex-col font-sans selection:bg-[#183D2B] selection:text-[#FFFCF5]">
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-36 pb-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B5E35] hover:text-[#183D2B] transition-colors font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </Link>
        </div>

        {/* Header */}
        <header className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-10 border-b border-[#E9E0D2]">
          <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#8B5E35] font-medium block mb-3">
            {isContactDesk ? "Calicut (Kozhikode) Travel Desk" : "Private Consultation"}
          </span>
          <h1 className="editorial-heading text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-6xl max-w-4xl">
            {isContactDesk ? (
              <>
                Contact Jibu Thomas{" "}
                <span className="editorial-accent">
                  in Calicut, Kerala
                </span>
              </>
            ) : (
              <>
                Let us plan a journey{" "}
                <span className="editorial-accent">
                  shaped around you
                </span>
              </>
            )}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#242424]/80 font-light leading-relaxed max-w-3xl">
            {isContactDesk
              ? "Reach our Kozhikode desk directly by WhatsApp, phone, or enquiry form for private tours across Wayanad, Kerala, Tamil Nadu, and Karnataka — welcoming guests worldwide."
              : "Share your dates, preferred pace, and interests in four quick steps. Jibu Thomas personally reviews every enquiry and prepares an initial route suggestion."}
          </p>
        </header>

        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main 4-Step Guided Planner */}
            <div className="lg:col-span-8">
              {isSubmitted ? (
                <div className="p-8 sm:p-12 rounded-2xl bg-white border border-[#E9E0D2] text-center space-y-5">
                  <div className="w-16 h-16 rounded-full bg-[#183D2B]/10 text-[#183D2B] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl font-serif text-[#183D2B] font-light">
                    Thank You, {formData.fullName}
                  </h2>
                  <p className="text-sm sm:text-base text-[#242424]/80 font-light max-w-xl mx-auto leading-relaxed">
                    Your enquiry has been saved for Jibu Thomas. We will review your notes covering{" "}
                    <span className="font-medium text-[#183D2B]">
                      {formData.travelRegions.join(", ")}
                    </span>{" "}
                    and reach out via{" "}
                    <span className="font-medium text-[#183D2B]">
                      {formData.preferredContactMethod}
                    </span>
                    .
                  </p>
                  <div className="pt-4 flex flex-wrap justify-center gap-4">
                    <Link
                      href="/"
                      className="px-6 py-3 rounded-full bg-[#183D2B] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#8B5E35] transition-colors"
                    >
                      Back to Home
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setStep(1);
                      }}
                      className="px-6 py-3 rounded-full border border-[#E9E0D2] text-[#183D2B] text-xs uppercase tracking-widest font-semibold hover:bg-[#E9E0D2]/30 transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-white border border-[#E9E0D2] space-y-8">
                  {/* Step Progress Bar */}
                  <nav aria-label="Planning steps" className="grid grid-cols-2 sm:grid-cols-4 gap-3 pb-6 border-b border-[#E9E0D2]">
                    {STEPS.map((s) => {
                      const active = step === s.num;
                      const completed = step > s.num;
                      return (
                        <button
                          key={s.num}
                          type="button"
                          onClick={() => {
                            if (s.num <= step) {
                              setErrorMessage("");
                              setStep(s.num as 1 | 2 | 3 | 4);
                            }
                          }}
                          className={`text-left p-3 rounded-xl border transition-colors ${
                            active
                              ? "bg-[#183D2B] text-white border-[#183D2B]"
                              : completed
                              ? "bg-[#FFFCF5] text-[#183D2B] border-[#8B5E35]/50 cursor-pointer hover:bg-[#E9E0D2]/30"
                              : "bg-transparent text-[#242424]/45 border-[#E9E0D2] cursor-default"
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px] uppercase tracking-widest font-mono mb-1">
                            <span>Step {s.num} of 4</span>
                            {completed && <Check className="w-3.5 h-3.5 text-[#8B5E35]" />}
                          </div>
                          <div className={`font-serif text-base ${active ? "text-white" : "text-[#183D2B]"}`}>
                            {s.title}
                          </div>
                          <div className={`text-[11px] font-light line-clamp-1 ${active ? "text-[#E9E0D2]" : "text-[#242424]/60"}`}>
                            {s.subtitle}
                          </div>
                        </button>
                      );
                    })}
                  </nav>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700 flex items-center gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-7">
                    {/* Honeypot */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="hp-website">Website</label>
                      <input
                        id="hp-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.hpWebsite}
                        onChange={(e) => setFormData({ ...formData, hpWebsite: e.target.value })}
                      />
                    </div>

                    {/* STEP 1: YOUR TRIP */}
                    {step === 1 && (
                      <div className="space-y-6">
                        <div>
                          <span className="text-xs uppercase tracking-widest text-[#183D2B] font-semibold block mb-3">
                            Which regions are you considering?
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {REGION_OPTIONS.map((region) => {
                              const selected = formData.travelRegions.includes(region);
                              return (
                                <button
                                  key={region}
                                  type="button"
                                  onClick={() => toggleRegion(region)}
                                  className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                                    selected
                                      ? "bg-[#183D2B] text-white border-[#183D2B]"
                                      : "bg-[#FFFCF5] text-[#183D2B] border-[#E9E0D2] hover:border-[#8B5E35]"
                                  }`}
                                >
                                  <span>{region}</span>
                                  {selected && <Check className="w-4 h-4 shrink-0 text-[#E9E0D2]" />}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="travel-month" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                              Approximate Travel Dates or Month
                            </label>
                            <input
                              id="travel-month"
                              type="text"
                              placeholder="e.g. November 2026 or flexible in Jan"
                              value={formData.travelMonth}
                              onChange={(e) => setFormData({ ...formData, travelMonth: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                            />
                          </div>

                          <div>
                            <label htmlFor="trip-duration" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                              Approximate Trip Duration
                            </label>
                            <select
                              id="trip-duration"
                              value={formData.duration}
                              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                            >
                              <option value="4 to 6 days">4 to 6 days (Short Escape)</option>
                              <option value="7 to 9 days">7 to 9 days (One Week+)</option>
                              <option value="10 to 13 days">10 to 13 days (Unhurried Classic)</option>
                              <option value="14+ days">14+ days (Deep South India)</option>
                              <option value="Still deciding">Still deciding / Flexible</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="adults-count" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                              Number of Adults
                            </label>
                            <input
                              id="adults-count"
                              type="number"
                              min={1}
                              max={30}
                              value={formData.adultCount}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  adultCount: Math.max(1, Number(e.target.value) || 1),
                                })
                              }
                              className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                            />
                          </div>

                          <div>
                            <label htmlFor="children-count" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                              Number of Children
                            </label>
                            <input
                              id="children-count"
                              type="number"
                              min={0}
                              max={20}
                              value={formData.childrenCount}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  childrenCount: Math.max(0, Number(e.target.value) || 0),
                                })
                              }
                              className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                            />
                          </div>
                        </div>

                        {formData.childrenCount > 0 && (
                          <div>
                            <label htmlFor="children-ages" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                              Children&apos;s Ages *
                            </label>
                            <input
                              id="children-ages"
                              type="text"
                              placeholder="e.g. 6 and 11 years"
                              value={formData.childrenAges}
                              onChange={(e) => setFormData({ ...formData, childrenAges: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {/* STEP 2: YOUR INTERESTS */}
                    {step === 2 && (
                      <div className="space-y-4">
                        <span className="text-xs uppercase tracking-widest text-[#183D2B] font-semibold block">
                          Select experiences and themes that appeal to you
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                          {INTEREST_OPTIONS.map((interest) => {
                            const selected = formData.specialInterests.includes(interest);
                            return (
                              <button
                                key={interest}
                                type="button"
                                onClick={() => toggleInterest(interest)}
                                className={`p-4 rounded-xl border text-left text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                                  selected
                                    ? "bg-[#183D2B] text-white border-[#183D2B]"
                                    : "bg-[#FFFCF5] text-[#183D2B] border-[#E9E0D2] hover:border-[#8B5E35]"
                                }`}
                              >
                                <span>{interest}</span>
                                {selected && <Check className="w-4 h-4 shrink-0 text-[#E9E0D2]" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* STEP 3: YOUR PREFERENCES */}
                    {step === 3 && (
                      <div className="space-y-5">
                        <div>
                          <label htmlFor="preferred-pace" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                            Preferred Travel Pace
                          </label>
                          <select
                            id="preferred-pace"
                            value={formData.preferredPace}
                            onChange={(e) => setFormData({ ...formData, preferredPace: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                          >
                            {PACE_OPTIONS.map((p) => (
                              <option key={p} value={p}>
                                {p}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label htmlFor="stay-style" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                            Accommodation Style
                          </label>
                          <select
                            id="stay-style"
                            value={formData.accommodationStyle}
                            onChange={(e) => setFormData({ ...formData, accommodationStyle: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                          >
                            {STAY_STYLE_OPTIONS.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label htmlFor="budget-currency" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                              Currency
                            </label>
                            <select
                              id="budget-currency"
                              value={formData.budgetCurrency}
                              onChange={(e) => setFormData({ ...formData, budgetCurrency: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                            >
                              {CURRENCY_OPTIONS.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="sm:col-span-2">
                            <label htmlFor="budget-range" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                              Approximate Budget (Optional, per person or total)
                            </label>
                            <input
                              id="budget-range"
                              type="text"
                              placeholder="e.g. 2,500 – 4,000 per person"
                              value={formData.budgetExpectation}
                              onChange={(e) => setFormData({ ...formData, budgetExpectation: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="mobility-notes" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                              Mobility / Accessibility Requirements
                            </label>
                            <input
                              id="mobility-notes"
                              type="text"
                              placeholder="e.g. ground-floor rooms, gentle walks only"
                              value={formData.mobilityRequirements}
                              onChange={(e) => setFormData({ ...formData, mobilityRequirements: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                            />
                          </div>

                          <div>
                            <label htmlFor="dietary-notes" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                              Dietary Requirements
                            </label>
                            <input
                              id="dietary-notes"
                              type="text"
                              placeholder="e.g. vegetarian, gluten-free, mild spice"
                              value={formData.dietaryRequirements}
                              onChange={(e) => setFormData({ ...formData, dietaryRequirements: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="special-notes" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                            Special Requests, Occasions, or Flight Notes
                          </label>
                          <textarea
                            id="special-notes"
                            rows={3}
                            placeholder="Share any special occasion, favourite places, or questions for Jibu..."
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B] resize-none"
                          />
                        </div>
                      </div>
                    )}

                    {/* STEP 4: YOUR DETAILS */}
                    {step === 4 && (
                      <div className="space-y-5">
                        <div className="p-4 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-xs space-y-1">
                          <span className="uppercase tracking-wider text-[#8B5E35] font-semibold block">
                            Your Trip Summary
                          </span>
                          <p className="text-[#183D2B]">
                            {formData.travelRegions.join(", ")} &bull; {formData.duration} &bull;{" "}
                            {formData.adultCount} Adult(s)
                            {formData.childrenCount > 0 ? `, ${formData.childrenCount} Child(ren)` : ""}
                            {formData.travelMonth ? ` • ${formData.travelMonth}` : ""}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="guest-name" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                              Full Name *
                            </label>
                            <input
                              id="guest-name"
                              type="text"
                              required
                              placeholder="e.g. Alistair & Fiona Ross"
                              value={formData.fullName}
                              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                            />
                          </div>

                          <div>
                            <label htmlFor="guest-country" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                              Country / City of Residence
                            </label>
                            <input
                              id="guest-country"
                              type="text"
                              placeholder="e.g. London, United Kingdom"
                              value={formData.country}
                              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="guest-email" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                            Email Address *
                          </label>
                          <input
                            id="guest-email"
                            type="email"
                            required
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label htmlFor="wa-code" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                              Country Code
                            </label>
                            <select
                              id="wa-code"
                              value={formData.whatsappCountryCode}
                              onChange={(e) =>
                                setFormData({ ...formData, whatsappCountryCode: e.target.value })
                              }
                              className="w-full px-3 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                            >
                              {COUNTRY_CODES.map((c) => (
                                <option key={c.code} value={c.code}>
                                  {c.label}
                                </option>
                              ))}
                              <option value="">Other</option>
                            </select>
                          </div>

                          <div className="sm:col-span-2">
                            <label htmlFor="guest-phone" className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-1.5">
                              WhatsApp / Phone Number *
                            </label>
                            <input
                              id="guest-phone"
                              type="tel"
                              required
                              placeholder="7700 900077"
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl bg-[#FFFCF5] border border-[#E9E0D2] text-sm focus:outline-none focus:border-[#183D2B]"
                            />
                          </div>
                        </div>

                        <div>
                          <span className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold block mb-2">
                            Preferred Contact Method
                          </span>
                          <div className="flex flex-wrap gap-2.5">
                            {[
                              { id: "whatsapp", label: "WhatsApp" },
                              { id: "email", label: "Email" },
                              { id: "phone", label: "Phone Call" },
                            ].map((m) => (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() =>
                                  setFormData({ ...formData, preferredContactMethod: m.id })
                                }
                                className={`px-4 py-2 rounded-full border text-xs uppercase tracking-wider font-semibold cursor-pointer transition-colors ${
                                  formData.preferredContactMethod === m.id
                                    ? "bg-[#183D2B] text-white border-[#183D2B]"
                                    : "bg-[#FFFCF5] text-[#183D2B] border-[#E9E0D2] hover:border-[#8B5E35]"
                                }`}
                              >
                                {m.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <p className="text-xs text-[#242424]/70 leading-relaxed pt-2">
                          By sending this request, your details are used only to prepare your bespoke journey suggestion in line with our{" "}
                          <Link href="/privacy-policy" className="underline text-[#183D2B] hover:text-[#8B5E35]">
                            Privacy Policy
                          </Link>
                          .
                        </p>
                      </div>
                    )}

                    {/* Navigation / Submit Footer */}
                    <div className="pt-6 border-t border-[#E9E0D2] flex items-center justify-between gap-4">
                      {step > 1 ? (
                        <button
                          type="button"
                          onClick={goBack}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#E9E0D2] text-[#183D2B] hover:bg-[#E9E0D2]/30 text-xs uppercase tracking-widest font-semibold cursor-pointer transition-colors"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Back</span>
                        </button>
                      ) : (
                        <span className="text-xs text-[#242424]/55">
                          No obligation or upfront payment required.
                        </span>
                      )}

                      {step < 4 ? (
                        <button
                          type="button"
                          onClick={goNext}
                          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-widest font-semibold cursor-pointer transition-colors"
                        >
                          <span>Continue</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-widest font-semibold cursor-pointer transition-colors disabled:opacity-50"
                        >
                          {isSubmitting ? (
                            <span>Sending Request...</span>
                          ) : (
                            <>
                              <span>Send Journey Request</span>
                              <Send className="w-3.5 h-3.5" />
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Sidebar: Direct Contact Details (Secondary, never competing with primary submit) */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E9E0D2] space-y-4">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#8B5E35] font-semibold block">
                  Direct Contact
                </span>
                <h2 className="font-serif text-2xl text-[#183D2B] font-light">
                  Prefer a direct message first?
                </h2>
                <p className="text-xs sm:text-sm text-[#242424]/75 font-light leading-relaxed">
                  Reach Jibu Thomas directly by phone, email, or WhatsApp if you prefer to talk through initial ideas before completing the planner.
                </p>

                <div className="space-y-3 pt-2 border-t border-[#E9E0D2] text-xs sm:text-sm text-[#242424]/80">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#8B5E35] shrink-0" />
                    <a
                      href={`tel:${contact.phoneNumber.replace(/[^0-9+]/g, "")}`}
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
                    <span>{contact.address}</span>
                  </div>
                  {contact.officeHours && (
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-[#8B5E35] shrink-0" />
                      <span>{contact.officeHours}</span>
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#183D2B]/25 hover:bg-[#183D2B] hover:text-white text-[#183D2B] text-xs uppercase tracking-widest font-semibold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
