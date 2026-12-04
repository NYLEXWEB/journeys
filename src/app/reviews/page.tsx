import type { Metadata } from "next";
import ReviewsClient from "./ReviewsClient";
import { generateReviewsPageSchema } from "@/lib/schemas";
import { generateBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Guest Reviews — Kerala Private Tours",
  description:
    "Read verified guest reflections and Google reviews from travellers who explored Kerala, Wayanad, and South India with Journeys by Jibu Thomas.",
  keywords: [
    "Journeys by Jibu Thomas reviews",
    "Jibu Thomas Google reviews",
    "Calicut tour operator reviews",
    "Kerala private driver reviews",
    "Wayanad tour reviews",
  ],
  alternates: { canonical: "/reviews" },
  openGraph: {
    title: "Guest Reviews — Kerala Private Tours | Journeys by Jibu Thomas",
    description:
      "Genuine traveller stories and Google reviews from private Kerala, Wayanad & South India journeys planned by Jibu Thomas.",
    url: `${SITE_URL}/reviews`,
    type: "website",
    locale: "en_IN",
    alternateLocale: ["en_GB", "en_US", "en_AU"],
    images: [
      {
        url: "/images/generated/hero-kerala.webp",
        width: 1200,
        height: 630,
        alt: "Guest Reviews — Journeys by Jibu Thomas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guest Reviews — Kerala Private Tours | Journeys by Jibu Thomas",
    description: "Genuine guest reviews from Kerala, Wayanad & South India journeys.",
    images: ["/images/generated/hero-kerala.webp"],
  },
};

export default function ReviewsPage() {
  const reviewsSchema = generateReviewsPageSchema();
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Guest Reviews", path: "/reviews" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ReviewsClient />
    </>
  );
}
