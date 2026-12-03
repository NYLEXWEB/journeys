import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { Compass, ArrowRight, Home, MapPin, Calendar, MessageSquare } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { buildWhatsAppUrl, resolveContactInfo } from "@/lib/businessConfig";

export const metadata: Metadata = {
  title: "Page Not Found | Journeys by Jibu Thomas",
  description:
    "The page you are looking for might have been moved, renamed, or is temporarily unavailable. Discover our bespoke Kerala journeys and private experiences.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FFFCF5] text-[#242424] flex flex-col font-sans selection:bg-[#183D2B] selection:text-[#FFFCF5]">
      <Navbar />

      <main className="flex-1 flex items-center justify-center pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl w-full text-center space-y-8">
          {/* Subtle Monogram & Status */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#183D2B]/5 border border-[#183D2B]/10 text-[#8B5E35] text-xs font-mono uppercase tracking-[0.2em] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5E35] animate-pulse" />
            <span>404 &bull; Page Not Located</span>
          </div>

          {/* Heading */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#183D2B] font-light tracking-tight leading-tight">
              A Quiet Turn off the{" "}
              <span className="italic font-normal text-[#8B5E35]">Main Trail</span>.
            </h1>
            <p className="text-sm sm:text-base text-[#242424]/75 font-light leading-relaxed max-w-lg mx-auto">
              The path you requested does not exist or may have been updated as part of our evolving South India travel archives.
            </p>
          </div>

          {/* Helpful Navigation Links (SXO Best Practice) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto text-left pt-2">
            <Link
              href="/"
              className="p-4 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#8B5E35] hover:shadow-md transition-all group flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#183D2B]/5 text-[#183D2B] flex items-center justify-center group-hover:bg-[#183D2B] group-hover:text-white transition-colors">
                  <Home className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-[#183D2B]">Home</span>
                  <span className="block text-[11px] text-[#242424]/60">Atelier Overview</span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#8B5E35] group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/destinations"
              className="p-4 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#8B5E35] hover:shadow-md transition-all group flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#183D2B]/5 text-[#183D2B] flex items-center justify-center group-hover:bg-[#183D2B] group-hover:text-white transition-colors">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-[#183D2B]">Destinations</span>
                  <span className="block text-[11px] text-[#242424]/60">16 South India Sanctuaries</span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#8B5E35] group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/journeys"
              className="p-4 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#8B5E35] hover:shadow-md transition-all group flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#183D2B]/5 text-[#183D2B] flex items-center justify-center group-hover:bg-[#183D2B] group-hover:text-white transition-colors">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-[#183D2B]">Bespoke Journeys</span>
                  <span className="block text-[11px] text-[#242424]/60">Tailor-Made Itineraries</span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#8B5E35] group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/contact"
              className="p-4 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#8B5E35] hover:shadow-md transition-all group flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#183D2B]/5 text-[#183D2B] flex items-center justify-center group-hover:bg-[#183D2B] group-hover:text-white transition-colors">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-[#183D2B]">Plan Your Journey</span>
                  <span className="block text-[11px] text-[#242424]/60">Direct Consultation</span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#8B5E35] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Direct WhatsApp CTA */}
          <div className="pt-4">
            <a
              href={buildWhatsAppUrl(
                resolveContactInfo(),
                "Hello Jibu, I was browsing your website and need assistance finding an itinerary."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs uppercase tracking-wider font-semibold shadow-md transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 fill-current" />
              <span>Ask Jibu on WhatsApp</span>
            </a>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
