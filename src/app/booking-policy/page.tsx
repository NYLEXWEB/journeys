import type { Metadata } from "next";
import PolicyPageLayout from "@/components/PolicyPageLayout";
import { getLiveWebsiteContent } from "@/lib/contentService";
import { INITIAL_POLICIES } from "@/data/policies";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Booking & Payment Policy | Journeys by Jibu Thomas",
  description:
    "How bespoke itinerary confirmations, accommodation holds, and milestone payments are structured at Journeys by Jibu Thomas.",
  alternates: { canonical: "/booking-policy" },
};

export default async function BookingPolicyPage() {
  const content = await getLiveWebsiteContent();
  const fallback = INITIAL_POLICIES.find((p) => p.id === "booking-policy")!;
  const policy = (content.policies || []).find((p: any) => p.id === "booking-policy") || fallback;

  return (
    <PolicyPageLayout
      eyebrow={policy.eyebrow || fallback.eyebrow}
      titleLead={policy.titleLead || fallback.titleLead}
      titleAccent={policy.titleAccent || fallback.titleAccent}
      summary={policy.summary || fallback.summary}
      draftNotice={policy.draftNotice}
      currentPath="/booking-policy"
      sections={policy.sections?.length ? policy.sections : fallback.sections}
    />
  );
}
