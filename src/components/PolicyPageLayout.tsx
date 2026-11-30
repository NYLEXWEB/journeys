import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export interface PolicySection {
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface PolicyPageLayoutProps {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  summary: string;
  draftNotice?: string;
  currentPath: string;
  sections: PolicySection[];
}

const ALL_POLICIES = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Booking & Payment", href: "/booking-policy" },
  { label: "Cancellation & Refund", href: "/cancellation-refund-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

export default function PolicyPageLayout({
  eyebrow,
  titleLead,
  titleAccent,
  summary,
  draftNotice,
  currentPath,
  sections,
}: PolicyPageLayoutProps) {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#FFFCF5] text-[#242424] flex flex-col font-sans selection:bg-[#183D2B] selection:text-[#FFFCF5]">
        <Navbar />

        <main className="flex-1 pt-28 sm:pt-32 pb-20 sm:pb-24">
          {/* Breadcrumb */}
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#8B5E35] hover:text-[#183D2B] transition-colors font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Home</span>
            </Link>
          </div>

          {/* Editorial Header */}
          <header className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 border-b border-[#E9E0D2] space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#8B5E35]/60" />
              <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#8B5E35] font-medium">
                {eyebrow}
              </span>
            </div>

            <h1 className="editorial-heading text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-6xl">
              {titleLead} <span className="editorial-accent">{titleAccent}</span>
            </h1>

            <p className="text-sm sm:text-base text-[#242424]/80 font-light leading-relaxed max-w-3xl">
              {summary}
            </p>

            {/* Optional Draft / Status Notice */}
            {draftNotice && draftNotice.trim().length > 0 && (
              <div className="mt-4 inline-flex items-start gap-2.5 px-4 py-3 rounded-xl bg-[#F5EFE4]/80 border border-[#E9E0D2] text-xs text-[#242424]/80 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-[#8B5E35] shrink-0 mt-0.5" />
                <span>{draftNotice}</span>
              </div>
            )}
          </header>

          {/* Policy Navigation Strip */}
          <nav
            aria-label="Policy Documents"
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-b border-[#E9E0D2]/70"
          >
            <div className="flex flex-wrap items-center gap-2">
              {ALL_POLICIES.map((pol) => {
                const isActive = pol.href === currentPath;
                return (
                  <Link
                    key={pol.href}
                    href={pol.href}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-medium transition-colors border ${
                      isActive
                        ? "bg-[#183D2B] text-[#FFFCF5] border-[#183D2B]"
                        : "bg-transparent text-[#183D2B]/80 border-[#E9E0D2] hover:border-[#8B5E35] hover:text-[#183D2B]"
                    }`}
                  >
                    {pol.label}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Policy Body Sections */}
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
            {sections.map((sec) => (
              <section
                key={sec.number}
                className="pb-8 border-b border-[#E9E0D2]/75 last:border-b-0 space-y-3"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-serif italic text-base text-[#8B5E35]">
                    {sec.number}
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl text-[#183D2B] font-normal">
                    {sec.title}
                  </h2>
                </div>

                <div className="pl-0 sm:pl-8 space-y-3">
                  {sec.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-[15px] text-[#242424]/80 font-light leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {sec.bullets.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm text-[#242424]/80 font-light leading-relaxed"
                        >
                          <span className="text-[#8B5E35] shrink-0 select-none">&mdash;</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            {/* Direct Enquiry Care Box */}
            <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-[#F5EFE4]/75 border border-[#E9E0D2] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8B5E35] font-medium block">
                  Journeys by Jibu Thomas &middot; Calicut, Kerala
                </span>
                <p className="font-serif text-lg sm:text-xl text-[#183D2B]">
                  Questions regarding our policies or your planned route?
                </p>
              </div>
              <Link
                href="/contact"
                className="btn-kinetic inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#183D2B] text-[#FFFCF5] text-xs uppercase tracking-[0.18em] font-semibold shrink-0"
              >
                <span>Contact Jibu</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
