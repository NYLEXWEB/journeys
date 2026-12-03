import React from "react";
import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact & Direct Consultation — Calicut & Kerala Travel Desk",
  description:
    "Speak directly with Jibu Thomas in Calicut (Kozhikode), Kerala. Plan private, chauffeur-driven holidays across Malabar, Kerala, Tamil Nadu & Karnataka via WhatsApp, phone, or enquiry form.",
  keywords: [
    "Contact Jibu Thomas Calicut",
    "Tour operator Kozhikode contact",
    "Kerala travel consultation",
    "Plan bespoke Kerala trip",
    "Calicut private tour planner phone",
    "WhatsApp Kerala travel planner",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & Private Consultation | Journeys by Jibu Thomas",
    description:
      "Connect directly with Jibu Thomas in Calicut (Kozhikode) for tailor-made itineraries, handpicked stays, and private chauffeurs across Kerala.",
    url: `${SITE_URL}/contact`,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/loading-screen-bg.webp",
        width: 1200,
        height: 630,
        alt: "Contact Journeys by Jibu Thomas in Calicut, Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & Consultation | Journeys by Jibu Thomas",
    description:
      "Direct consultation with Jibu Thomas in Calicut for tailor-made Kerala & South India journeys.",
    images: ["/images/loading-screen-bg.webp"],
  },
};

export default function ContactPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact#webpage`,
    url: `${SITE_URL}/contact`,
    name: "Contact Journeys by Jibu Thomas",
    description:
      "Direct personal consultation with Jibu Thomas in Calicut (Kozhikode) for tailor-made Kerala holidays and private chauffeur journeys.",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageSchema),
        }}
      />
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
