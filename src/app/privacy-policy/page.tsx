import type { Metadata } from "next";
import PolicyPageLayout from "@/components/PolicyPageLayout";
import { getLiveWebsiteContent } from "@/lib/contentService";
import { INITIAL_POLICIES } from "@/data/policies";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Privacy Policy | Journeys by Jibu Thomas",
  description:
    "How Journeys by Jibu Thomas handles personal travel enquiry details, itinerary preferences, and communication privacy.",
  alternates: { canonical: "/privacy-policy" },
};

export default async function PrivacyPolicyPage() {
  const content = await getLiveWebsiteContent();
  const fallback = INITIAL_POLICIES.find((p) => p.id === "privacy-policy")!;
  const policy = (content.policies || []).find((p: any) => p.id === "privacy-policy") || fallback;

  return (
    <PolicyPageLayout
      eyebrow={policy.eyebrow || fallback.eyebrow}
      titleLead={policy.titleLead || fallback.titleLead}
      titleAccent={policy.titleAccent || fallback.titleAccent}
      summary={policy.summary || fallback.summary}
      draftNotice={policy.draftNotice}
      currentPath="/privacy-policy"
      sections={policy.sections?.length ? policy.sections : fallback.sections}
    />
  );
}
