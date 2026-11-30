import type { Metadata } from "next";
import PolicyPageLayout from "@/components/PolicyPageLayout";
import { getLiveWebsiteContent } from "@/lib/contentService";
import { INITIAL_POLICIES } from "@/data/policies";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Terms & Conditions | Journeys by Jibu Thomas",
  description:
    "General terms and service framework for bespoke private journeys curated by Journeys by Jibu Thomas across Kerala and South India.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default async function TermsAndConditionsPage() {
  const content = await getLiveWebsiteContent();
  const fallback = INITIAL_POLICIES.find((p) => p.id === "terms-and-conditions")!;
  const policy = (content.policies || []).find((p: any) => p.id === "terms-and-conditions") || fallback;

  return (
    <PolicyPageLayout
      eyebrow={policy.eyebrow || fallback.eyebrow}
      titleLead={policy.titleLead || fallback.titleLead}
      titleAccent={policy.titleAccent || fallback.titleAccent}
      summary={policy.summary || fallback.summary}
      draftNotice={policy.draftNotice}
      currentPath="/terms-and-conditions"
      sections={policy.sections?.length ? policy.sections : fallback.sections}
    />
  );
}
