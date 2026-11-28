import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { verifyAuthRequest } from "@/lib/auth";
import { DestinationModel } from "@/models/Destination";
import { deleteUploadThingFiles } from "@/lib/uploadthing-server";
import { invalidateContentCache } from "@/lib/contentService";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await verifyAuthRequest(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized. Admin session required." }, { status: 401 });
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ error: "Database not connected." }, { status: 503 });
    }

    const { id } = await context.params;
    const body = await req.json();
    const {
      name,
      state,
      region,
      shortVibe,
      overview,
      highlights,
      order,
      image,
      bestTimeToVisit,
      suggestedDuration,
      practicalGuidance,
      relatedExperiences,
      relatedJourneys,
      relatedStays,
      faqs,
      status,
    } = body;

    const query = mongoose.isValidObjectId(id) ? { $or: [{ id }, { _id: id }] } : { id };
    const existing = await DestinationModel.findOne(query);
    if (!existing) {
      return NextResponse.json({ error: "Destination not found" }, { status: 404 });
    }

    if (name) existing.name = name.trim();
    if (state) {
      existing.state = state;
      existing.stateCategory =
        state === "Kerala" ? "kerala" : state === "Tamil Nadu" ? "tamil-nadu" : "karnataka";
    }
    if (region) existing.region = region.trim();
    if (shortVibe) existing.shortVibe = shortVibe.trim();
    if (overview) existing.overview = overview.trim();
    if (bestTimeToVisit !== undefined) existing.bestTimeToVisit = String(bestTimeToVisit).trim();
    if (suggestedDuration !== undefined) existing.suggestedDuration = String(suggestedDuration).trim();
    if (practicalGuidance !== undefined) existing.practicalGuidance = String(practicalGuidance).trim();
    if (Array.isArray(relatedExperiences)) existing.relatedExperiences = relatedExperiences;
    if (Array.isArray(relatedJourneys)) existing.relatedJourneys = relatedJourneys;
    if (Array.isArray(relatedStays)) existing.relatedStays = relatedStays;
    if (Array.isArray(faqs)) existing.faqs = faqs;
    if (status === "draft" || status === "published") existing.status = status;

    if (image !== undefined && image.trim() !== existing.image) {
      const oldImage = existing.image;
      existing.image = image.trim();
      if (oldImage) {
        deleteUploadThingFiles([oldImage]).catch((err) =>
          console.warn("[UploadThing] Failed to delete replaced destination image:", err)
        );
      }
    }
    if (highlights && Array.isArray(highlights)) existing.highlights = highlights;
    if (typeof order === "number") existing.order = order;

    await existing.save();

    invalidateContentCache();
    return NextResponse.json({ success: true, destination: existing });
  } catch (err: any) {
    console.error("PUT Destination error:", err);
    return NextResponse.json({ error: err.message || "Failed to update destination" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await verifyAuthRequest(req);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized. Admin session required." }, { status: 401 });
    }

    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ error: "Database not connected." }, { status: 503 });
    }

    const { id } = await context.params;
    const query = mongoose.isValidObjectId(id) ? { $or: [{ id }, { _id: id }] } : { id };
    const deleted = await DestinationModel.findOneAndDelete(query);

    if (!deleted) {
      return NextResponse.json({ error: "Destination not found" }, { status: 404 });
    }

    if (deleted.image) {
      deleteUploadThingFiles([deleted.image]).catch((err) => {
        console.warn("[UploadThing] Failed to delete file after destination deletion:", err);
      });
    }

    invalidateContentCache();
    return NextResponse.json({ success: true, message: `Destination ${deleted.name} deleted successfully.` });
  } catch (err: any) {
    console.error("DELETE Destination error:", err);
    return NextResponse.json({ error: err.message || "Failed to delete destination" }, { status: 500 });
  }
}
