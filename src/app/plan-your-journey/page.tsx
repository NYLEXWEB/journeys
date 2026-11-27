import React from "react";
import type { Metadata } from "next";
import ContactClient from "@/app/contact/ContactClient";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Plan Your Journey | Bespoke Kerala Travel Atelier",
  description:
    "Begin your bespoke Kerala journey consultation with founder Jibu Thomas. Tailored itineraries, handpicked stays, and unhurried South India holidays designed from a blank canvas.",
  keywords: [
    "Plan Kerala itinerary",
    "Bespoke Kerala holiday planner",
    "Custom South India tour consultation",
    "Private chauffeur holiday Kerala",
    "Jibu Thomas travel planner",
  ],
  alternates: {
    canonical: "/plan-your-journey",
  },
  openGraph: {
    title: "Plan Your Journey | Journeys by Jibu Thomas",
    description:
      "Share your travel dates and dreams. Jibu Thomas personally designs every private itinerary from a blank canvas around your rhythm.",
    url: `${SITE_URL}/plan-your-journey`,
    type: "website",
    images: [
      {
        url: "/images/loading-screen-bg.webp",
        width: 1200,
        height: 630,
        alt: "Plan your journey with Jibu Thomas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plan Your Journey | Journeys by Jibu Thomas",
    description:
      "Custom South India travel planning with founder Jibu Thomas.",
    images: ["/images/loading-screen-bg.webp"],
  },
};

export default function PlanYourJourneyPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Plan Your Journey", path: "/plan-your-journey" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <ContactClient />
    </>
  );
}
