import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { connectDB } from "@/lib/db";
import { JournalModel } from "@/models/Journal";
import { INITIAL_JOURNAL } from "@/lib/seedData";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Base core canonical indexable pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/plan-your-journey`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/destinations`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/journeys`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/experiences`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/journal`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/reviews`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  // Dynamic individual blog stories
  let journalIds: string[] = [];
  try {
    const conn = await connectDB();
    if (conn) {
      const articles = await JournalModel.find({ isPublished: true })
        .select("id updatedAt")
        .lean();
      if (articles && articles.length > 0) {
        journalIds = articles.map((a: any) => a.id);
      } else {
        journalIds = INITIAL_JOURNAL.map((j) => j.id);
      }
    } else {
      journalIds = INITIAL_JOURNAL.map((j) => j.id);
    }
  } catch {
    journalIds = INITIAL_JOURNAL.map((j) => j.id);
  }

  const blogRoutes: MetadataRoute.Sitemap = journalIds.map((id) => ({
    url: `${SITE_URL}/blog/${id}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...blogRoutes];
}
