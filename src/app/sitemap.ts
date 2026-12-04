import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { getLiveWebsiteContent } from "@/lib/contentService";
import { isPubliclyPublished } from "@/lib/businessConfig";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/plan-your-journey`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/destinations`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/journeys`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/experiences`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/journal`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/reviews`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/booking-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/cancellation-refund-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms-and-conditions`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/cookie-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const content = await getLiveWebsiteContent();

  const destinationRoutes: MetadataRoute.Sitemap = (content.destinations || [])
    .filter((d: any) => isPubliclyPublished(d) && d?.id)
    .map((d: any) => ({
      url: `${SITE_URL}/destinations/${d.id}`,
      lastModified: d.updatedAt ? new Date(d.updatedAt) : now,
      changeFrequency: "weekly",
      priority: 0.85,
    }));

  const experienceRoutes: MetadataRoute.Sitemap = (content.experiences || [])
    .filter((e: any) => isPubliclyPublished(e) && e?.id)
    .map((e: any) => ({
      url: `${SITE_URL}/experiences/${e.id}`,
      lastModified: e.updatedAt ? new Date(e.updatedAt) : now,
      changeFrequency: "weekly",
      priority: 0.85,
    }));

  const journeyRoutes: MetadataRoute.Sitemap = (content.journeys || [])
    .filter((j: any) => isPubliclyPublished(j) && j?.id)
    .map((j: any) => ({
      url: `${SITE_URL}/journeys/${j.id}`,
      lastModified: j.updatedAt ? new Date(j.updatedAt) : now,
      changeFrequency: "weekly",
      priority: 0.88,
    }));

  const blogRoutes: MetadataRoute.Sitemap = (content.journal || [])
    .filter((a: any) => isPubliclyPublished(a) && a?.id)
    .map((a: any) => ({
      url: `${SITE_URL}/blog/${a.id}`,
      lastModified: a.updatedAt ? new Date(a.updatedAt) : now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [
    ...staticRoutes,
    ...destinationRoutes,
    ...journeyRoutes,
    ...experienceRoutes,
    ...blogRoutes,
  ];
}
