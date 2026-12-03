import React from "react";
import type { Metadata } from "next";
import ContactClient from "@/app/contact/ContactClient";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Plan Your Private Kerala Journey — Custom Itinerary Desk",
  description:
    "Share your dates, preferred Kerala or South India destinations, pace, and stay preferences with Jibu Thomas in Calicut for a personalised chauffeur-driven itinerary.",
  keywords: [
    "Plan Kerala itinerary",
    "Custom Kerala holiday planner",
    "Calicut South India tour planner",
    "Private chauffeur Kerala trip",
    "Tailor-made Kerala tour quote",
    "Jibu Thomas trip planner",
  ],
  alternates: {
    canonical: "/plan-your-journey",
  },
  openGraph: {
    title: "Plan Your Private Kerala Journey | Journeys by Jibu Thomas",
    description:
      "Share your dates and travel preferences so Jibu Thomas can design a calm, private Kerala or South India route around you.",
    url: `${SITE_URL}/plan-your-journey`,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/loading-screen-bg.webp",
        width: 1200,
        height: 630,
        alt: "Plan your private Kerala journey with Jibu Thomas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plan Your Private Kerala Journey | Journeys by Jibu Thomas",
    description:
      "Custom Calicut, Kerala & South India private journey planning with Jibu Thomas.",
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
