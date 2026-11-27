import React, { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BlogClient from "./BlogClient";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Kerala Travel Blog & Journal | Stories & Field Dispatches by Jibu Thomas",
  description:
    "Expert travel stories, packing guidance, seasonal advice, and destination perspectives from Kerala bespoke travel designer Jibu Thomas.",
  keywords: [
    "Kerala travel blog",
    "Munnar travel guide",
    "Kerala monsoon travel tips",
    "Kettuvallam wooden boat building",
    "Kerala slow travel advice",
    "South India travel stories",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Kerala Travel Blog & Stories | Journeys by Jibu Thomas",
    description:
      "Authentic Kerala travel stories, destination insights, and itinerary guides curated by founder Jibu Thomas.",
    url: `${SITE_URL}/blog`,
    type: "website",
    images: [
      {
        url: "/images/generated/tea-plantation-approach.webp",
        width: 1200,
        height: 630,
        alt: "Kerala travel blog and stories",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kerala Travel Blog & Stories | Journeys by Jibu Thomas",
    description: "Travel stories and field perspectives from South India.",
    images: ["/images/generated/tea-plantation-approach.webp"],
  },
};

export default function BlogPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Travel Blog", path: "/blog" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <div className="min-h-screen bg-[#FFFCF5] text-[#242424] flex flex-col font-sans selection:bg-[#183D2B] selection:text-[#FFFCF5]">
        <Navbar />
        <main className="flex-1 pt-24 sm:pt-32 pb-20">
          <Suspense fallback={<div className="min-h-[400px] flex items-center justify-center text-xs text-[#8B5E35]">Loading Travel Journal...</div>}>
            <BlogClient />
          </Suspense>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  );
}
