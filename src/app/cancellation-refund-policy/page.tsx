import type { Metadata } from "next";
import PolicyPageLayout from "@/components/PolicyPageLayout";
import { getLiveWebsiteContent } from "@/lib/contentService";
import { INITIAL_POLICIES } from "@/data/policies";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy | Journeys by Jibu Thomas",
  description:
    "Transparent framework for itinerary modifications, postponements, cancellations, and applicable supplier refunds.",
  alternates: { canonical: "/cancellation-refund-policy" },
};

export default async function CancellationRefundPolicyPage() {
  const content = await getLiveWebsiteContent();
  const fallback = INITIAL_POLICIES.find((p) => p.id === "cancellation-refund-policy")!;
  const policy =
    (content.policies || []).find((p: any) => p.id === "cancellation-refund-policy") || fallback;

  return (
    <PolicyPageLayout
      eyebrow={policy.eyebrow || fallback.eyebrow}
      titleLead={policy.titleLead || fallback.titleLead}
      titleAccent={policy.titleAccent || fallback.titleAccent}
      summary={policy.summary || fallback.summary}
      draftNotice={policy.draftNotice}
      currentPath="/cancellation-refund-policy"
      sections={policy.sections?.length ? policy.sections : fallback.sections}
    />
  );
}
