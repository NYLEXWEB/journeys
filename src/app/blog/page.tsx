import React, { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BlogClient from "./BlogClient";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Kerala & Malabar Travel Stories Blog",
  description:
    "Read Kerala travel stories, Munnar & houseboat guides, monsoon packing tips, and Malabar heritage walks from Calicut-based founder Jibu Thomas.",
  keywords: [
    "Kerala travel blog",
    "Malabar travel stories",
    "Calicut Kozhikode guide",
    "Munnar travel guide",
    "Kerala monsoon travel tips",
    "Kettuvallam houseboat story",
    "Kerala slow travel advice",
    "South India travel journal",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Kerala & Malabar Travel Stories Blog | Journeys by Jibu Thomas",
    description:
      "Kerala & Malabar travel stories, destination notes, and seasonal field insights by Jibu Thomas.",
    url: `${SITE_URL}/blog`,
    type: "website",
    locale: "en_IN",
    alternateLocale: ["en_GB", "en_US", "en_AU"],
    images: [
      {
        url: "/images/generated/tea-plantation-approach.webp",
        width: 1200,
        height: 630,
        alt: "Kerala & Malabar travel blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kerala & Malabar Travel Stories Blog | Journeys by Jibu Thomas",
    description: "Travel stories and field perspectives across Kerala & South India.",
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
