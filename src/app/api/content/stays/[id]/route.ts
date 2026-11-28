import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { verifyAuthRequest } from "@/lib/auth";
import { StayModel } from "@/models/Stay";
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
    const { name, location, destinationId, category, shortVibe, overview, description, highlights, order, image, status } = body;

    const query = mongoose.isValidObjectId(id) ? { $or: [{ id }, { _id: id }] } : { id };
    const existing = await StayModel.findOne(query);
    if (!existing) {
      return NextResponse.json({ error: "Stay not found" }, { status: 404 });
    }

    if (name) existing.name = name.trim();
    if (location) existing.location = location.trim();
    if (destinationId !== undefined) existing.destinationId = String(destinationId).trim();
    if (category) existing.category = category.trim();
    if (shortVibe) existing.shortVibe = shortVibe.trim();
    if (overview || description) existing.overview = String(overview || description).trim();
    if (status === "draft" || status === "published") existing.status = status;
    if (image !== undefined && image.trim() !== existing.image) {
      const oldImage = existing.image;
      existing.image = image.trim();
      if (oldImage) {
        deleteUploadThingFiles([oldImage]).catch((err) =>
          console.warn("[UploadThing] Failed to delete replaced stay image:", err)
        );
      }
    }
    if (highlights && Array.isArray(highlights)) existing.highlights = highlights;
    if (typeof order === "number") existing.order = order;

    await existing.save();

    invalidateContentCache();
    return NextResponse.json({ success: true, stay: existing });
  } catch (err: any) {
    console.error("PUT Stay error:", err);
    return NextResponse.json({ error: err.message || "Failed to update stay" }, { status: 500 });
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
    const deleted = await StayModel.findOneAndDelete(query);

    if (!deleted) {
      return NextResponse.json({ error: "Stay not found" }, { status: 404 });
    }

    if (deleted.image) {
      deleteUploadThingFiles([deleted.image]).catch((err) => {
        console.warn("[UploadThing] Failed to delete file after stay deletion:", err);
      });
    }

    invalidateContentCache();
    return NextResponse.json({ success: true, message: `Stay ${deleted.name} deleted successfully.` });
  } catch (err: any) {
    console.error("DELETE Stay error:", err);
    return NextResponse.json({ error: err.message || "Failed to delete stay" }, { status: 500 });
  }
}
