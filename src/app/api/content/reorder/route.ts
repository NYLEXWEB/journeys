import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { getAdminSession, verifyAuthRequest } from "@/lib/auth";
import { invalidateContentCache } from "@/lib/contentService";
import { HeroSlideModel } from "@/models/HeroSlide";
import { DestinationModel } from "@/models/Destination";
import { ExperienceModel } from "@/models/Experience";
import { JourneyModel } from "@/models/Journey";
import { StayModel } from "@/models/Stay";
import { ReviewModel } from "@/models/Review";
import { ServiceModel } from "@/models/Service";
import { JournalModel } from "@/models/Journal";
import { FAQModel } from "@/models/FAQ";

const SECTION_CONFIG: Record<
  string,
  { model: mongoose.Model<any>; idField: "slideId" | "id" | "_id" }
> = {
  heroSlides: { model: HeroSlideModel, idField: "slideId" },
  destinations: { model: DestinationModel, idField: "id" },
  experiences: { model: ExperienceModel, idField: "id" },
  journeys: { model: JourneyModel, idField: "id" },
  stays: { model: StayModel, idField: "id" },
  reviews: { model: ReviewModel, idField: "_id" },
  services: { model: ServiceModel, idField: "id" },
  journal: { model: JournalModel, idField: "id" },
  faqs: { model: FAQModel, idField: "id" },
};

export async function POST(req: NextRequest) {
  try {
    const session = (await getAdminSession()) || (await verifyAuthRequest(req));
    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized. Admin session required." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { section, orderedIds } = body as {
      section?: string;
      orderedIds?: (string | number)[];
    };

    if (!section || !SECTION_CONFIG[section] || !Array.isArray(orderedIds) || orderedIds.length === 0) {
      return NextResponse.json(
        { error: "Valid section and orderedIds array are required." },
        { status: 400 }
      );
    }

    await connectDB();
    const { model, idField } = SECTION_CONFIG[section];

    const ops = orderedIds.map((rawId, idx) => {
      const orderValue = idx + 1;
      const padded = String(orderValue).padStart(2, "0");
      let filter: Record<string, any>;

      if (idField === "slideId") {
        const num = Number(rawId);
        filter = Number.isFinite(num) ? { slideId: num } : { _id: rawId };
      } else if (idField === "_id") {
        filter = mongoose.isValidObjectId(String(rawId))
          ? { _id: new mongoose.Types.ObjectId(String(rawId)) }
          : { id: String(rawId) };
      } else {
        filter = mongoose.isValidObjectId(String(rawId))
          ? { $or: [{ id: String(rawId) }, { _id: new mongoose.Types.ObjectId(String(rawId)) }] }
          : { id: String(rawId) };
      }

      const updateFields: Record<string, any> = { order: orderValue };
      if (section === "experiences" || section === "journeys" || section === "services") {
        updateFields.number = padded;
      } else if (section === "journal") {
        updateFields.issueNumber = `Dispatch ${padded}`;
      }

      return {
        updateOne: {
          filter,
          update: { $set: updateFields },
        },
      };
    });

    await model.bulkWrite(ops);
    invalidateContentCache();

    return NextResponse.json({
      success: true,
      section,
      count: orderedIds.length,
    });
  } catch (err: any) {
    console.error("[Reorder API Error]:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to reorder items" },
      { status: 500 }
    );
  }
}
