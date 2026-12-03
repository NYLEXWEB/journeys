import type { Metadata } from "next";
import ReviewsClient from "./ReviewsClient";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Verified Guest Reviews & South India Reflections",
  description:
    "Read genuine traveller reflections and Google reviews for Journeys by Jibu Thomas across Calicut, Malabar, Kerala & South India private chauffeur journeys.",
  keywords: [
    "Journeys by Jibu Thomas reviews",
    "Jibu Thomas Google reviews",
    "Calicut tour operator reviews",
    "Kerala private driver reviews",
    "South India bespoke travel feedback",
  ],
  alternates: { canonical: "/reviews" },
  openGraph: {
    title: "Guest Reviews & Reflections | Journeys by Jibu Thomas",
    description:
      "Genuine traveller stories and Google reviews from private Kerala & South India journeys planned by Jibu Thomas.",
    url: `${SITE_URL}/reviews`,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/loading-screen-bg.webp",
        width: 1200,
        height: 630,
        alt: "Guest Reviews — Journeys by Jibu Thomas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guest Reviews | Journeys by Jibu Thomas",
    description: "Genuine guest reviews from Kerala & South India journeys.",
    images: ["/images/loading-screen-bg.webp"],
  },
};

export default function ReviewsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Guest Reviews", path: "/reviews" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ReviewsClient />
    </>
  );
}
