import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { JournalModel } from "@/models/Journal";
import { getAdminSession } from "@/lib/auth";
import { INITIAL_JOURNAL } from "@/lib/seedData";
import { invalidateContentCache } from "@/lib/contentService";

export async function GET() {
  try {
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ success: true, articles: INITIAL_JOURNAL });
    }

    const articles = await JournalModel.find().sort({ order: 1, createdAt: -1 }).lean();
    if (!articles || articles.length === 0) {
      return NextResponse.json({ success: true, articles: INITIAL_JOURNAL });
    }

    return NextResponse.json({ success: true, articles });
  } catch (error: any) {
    console.error("[Journal GET Error]:", error);
    return NextResponse.json({ success: true, articles: INITIAL_JOURNAL });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const {
      title,
      subtitle,
      category,
      categoryKey,
      author,
      publishedDate,
      updatedDate,
      readTime,
      date,
      image,
      mediaType,
      summary,
      fullContent,
      takeaways,
      relatedDestinations,
      relatedJourneys,
      faqs,
      status,
      order,
    } = body;

    if (!title || !summary) {
      return NextResponse.json({ error: "Title and summary are required." }, { status: 400 });
    }

    await connectDB();

    const slugId =
      body.id ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const newArticle = await JournalModel.create({
      id: slugId,
      issueNumber: body.issueNumber || "Travel Story",
      category: category || "Travel Guide",
      categoryKey: categoryKey || "guides",
      title: title.trim(),
      subtitle: subtitle || "",
      author: author ? String(author).trim() : "",
      publishedDate: publishedDate ? String(publishedDate).trim() : "",
      updatedDate: updatedDate ? String(updatedDate).trim() : "",
      readTime: readTime || "5 min read",
      date: date || "Travel Guide",
      image: image || "/images/generated/tea-plantation-approach.webp",
      mediaType: mediaType === "video" || /\.(mp4|webm|mov|m4v)(\?|$)/i.test(String(image || "")) ? "video" : "image",
      summary: summary.trim(),
      fullContent: Array.isArray(fullContent) ? fullContent : [summary],
      takeaways: Array.isArray(takeaways) ? takeaways : [],
      relatedDestinations: Array.isArray(relatedDestinations) ? relatedDestinations : [],
      relatedJourneys: Array.isArray(relatedJourneys) ? relatedJourneys : [],
      faqs: Array.isArray(faqs) ? faqs : [],
      status: status === "draft" ? "draft" : "published",
      order: Number(order) || 0,
    });

    invalidateContentCache();
    return NextResponse.json({ success: true, article: newArticle }, { status: 201 });
  } catch (error: any) {
    console.error("[Journal POST Error]:", error);
    return NextResponse.json({ error: "Failed to create article." }, { status: 500 });
  }
}
