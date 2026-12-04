import React from "react";
import type { Metadata } from "next";
import ContactClient from "@/app/contact/ContactClient";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Plan Your Personalised Kerala Trip",
  description:
    "Plan a personalised private Kerala or South India itinerary with Jibu Thomas. Share dates, group size, pace & stay preferences for a bespoke route quote.",
  keywords: [
    "Personalised Kerala tours",
    "Plan bespoke Kerala itinerary",
    "Custom Kerala holiday planner",
    "Calicut South India tour planner",
    "Private chauffeur Kerala trip",
    "Wayanad custom itinerary inquiry",
  ],
  alternates: {
    canonical: "/plan-your-journey",
  },
  openGraph: {
    title: "Plan Your Personalised Kerala Trip | Journeys by Jibu Thomas",
    description:
      "Share your dates and travel preferences so Jibu Thomas can design a calm, private Kerala or South India route around you.",
    url: `${SITE_URL}/plan-your-journey`,
    type: "website",
    locale: "en_IN",
    alternateLocale: ["en_GB", "en_US", "en_AU"],
    images: [
      {
        url: "/images/generated/hero-kerala.webp",
        width: 1200,
        height: 630,
        alt: "Plan your private Kerala journey with Jibu Thomas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plan Your Personalised Kerala Trip | Journeys by Jibu Thomas",
    description:
      "Custom Calicut, Wayanad, Kerala & South India private journey planning with Jibu Thomas.",
    images: ["/images/generated/hero-kerala.webp"],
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
      <ContactClient mode="plan" />
    </>
  );
}
