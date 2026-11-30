import type { Metadata } from "next";
import PolicyPageLayout from "@/components/PolicyPageLayout";
import { getLiveWebsiteContent } from "@/lib/contentService";
import { INITIAL_POLICIES } from "@/data/policies";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Cookie Policy | Journeys by Jibu Thomas",
  description:
    "Overview of essential cookies and lightweight local analytics used on the Journeys by Jibu Thomas website.",
  alternates: { canonical: "/cookie-policy" },
};

export default async function CookiePolicyPage() {
  const content = await getLiveWebsiteContent();
  const fallback = INITIAL_POLICIES.find((p) => p.id === "cookie-policy")!;
  const policy = (content.policies || []).find((p: any) => p.id === "cookie-policy") || fallback;

  return (
    <PolicyPageLayout
      eyebrow={policy.eyebrow || fallback.eyebrow}
      titleLead={policy.titleLead || fallback.titleLead}
      titleAccent={policy.titleAccent || fallback.titleAccent}
      summary={policy.summary || fallback.summary}
      draftNotice={policy.draftNotice}
      currentPath="/cookie-policy"
      sections={policy.sections?.length ? policy.sections : fallback.sections}
    />
  );
}
