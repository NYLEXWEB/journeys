import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { verifyAuthRequest } from "@/lib/auth";
import { StayModel } from "@/models/Stay";
import { invalidateContentCache } from "@/lib/contentService";

export async function GET() {
  try {
    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ stays: [], isLiveDb: false });
    }
    const stays = await StayModel.find().sort({ order: 1 }).lean();
    return NextResponse.json({ stays, isLiveDb: true });
  } catch (err: any) {
    return NextResponse.json({ stays: [], error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await verifyAuthRequest(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized. Admin session required." }, { status: 401 });
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ error: "Database not connected." }, { status: 503 });
    }

    const body = await req.json();
    const {
      id: providedId,
      name,
      location,
      destinationId,
      category,
      shortVibe,
      overview,
      description,
      highlights,
      image,
      status,
    } = body;

    const resolvedOverview = (overview || description || shortVibe || "").trim();

    if (!name || !location || !shortVibe || !resolvedOverview) {
      return NextResponse.json(
        { error: "Name, location, short vibe, and description are required fields." },
        { status: 400 }
      );
    }

    const rawBase = typeof providedId === "string" && providedId.trim() ? providedId : name;
    const baseSlug = rawBase
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    let uniqueId = baseSlug || `stay-${Date.now()}`;
    let counter = 1;
    while (await StayModel.findOne({ id: uniqueId })) {
      uniqueId = `${baseSlug}-${counter++}`;
    }

    const count = await StayModel.countDocuments();

    const created = await StayModel.create({
      id: uniqueId,
      name: name.trim(),
      location: location.trim(),
      destinationId: destinationId?.trim() || "",
      category: category?.trim() || "Boutique Stay",
      shortVibe: shortVibe.trim(),
      overview: resolvedOverview,
      highlights: Array.isArray(highlights) ? highlights : [],
      image: image?.trim() || "/images/generated/luxury-resort-stay.webp",
      status: status === "draft" ? "draft" : "published",
      order: count + 1,
    });

    invalidateContentCache();
    return NextResponse.json({ success: true, stay: created }, { status: 201 });
  } catch (err: any) {
    console.error("POST Stay error:", err);
    return NextResponse.json({ error: err.message || "Failed to create stay" }, { status: 500 });
  }
}
