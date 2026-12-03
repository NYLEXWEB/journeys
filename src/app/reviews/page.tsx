import type { Metadata } from "next";
import ReviewsClient from "./ReviewsClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Guest Reviews & Reflections | Journeys by Jibu Thomas",
  description:
    "Read genuine traveller reflections and Google reviews for Journeys by Jibu Thomas across Kerala and South India.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return <ReviewsClient />;
}
