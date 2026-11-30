import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { PolicyModel } from "@/models/Policy";
import { INITIAL_POLICIES } from "@/data/policies";
import { getAdminSession } from "@/lib/auth";
import { invalidateContentCache } from "@/lib/contentService";

export async function GET() {
  try {
    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json({ success: true, policies: INITIAL_POLICIES });
    }

    let policies = await PolicyModel.find().sort({ order: 1 }).lean();
    if (policies.length === 0) {
      await PolicyModel.insertMany(INITIAL_POLICIES);
      policies = await PolicyModel.find().sort({ order: 1 }).lean();
    }

    return NextResponse.json({ success: true, policies });
  } catch (error: any) {
    console.error("[Policies GET Error]:", error);
    return NextResponse.json({ success: true, policies: INITIAL_POLICIES });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { id, eyebrow, titleLead, titleAccent, summary, draftNotice, sections } = body || {};

    if (!id) {
      return NextResponse.json({ error: "Policy id is required" }, { status: 400 });
    }

    await connectDB();

    const fallback = INITIAL_POLICIES.find((p) => p.id === id);
    const updatePayload: Record<string, any> = {
      eyebrow: eyebrow ?? fallback?.eyebrow ?? "Legal & Guest Care",
      titleLead: titleLead ?? fallback?.titleLead ?? "",
      titleAccent: titleAccent ?? fallback?.titleAccent ?? "",
      summary: summary ?? fallback?.summary ?? "",
      draftNotice: draftNotice ?? "",
      sections: Array.isArray(sections) ? sections : fallback?.sections ?? [],
    };

    if (fallback) {
      updatePayload.label = body.label || fallback.label;
      updatePayload.href = body.href || fallback.href;
      updatePayload.order = typeof body.order === "number" ? body.order : fallback.order;
    }

    const updated = await PolicyModel.findOneAndUpdate(
      { id },
      { $set: updatePayload },
      { upsert: true, new: true }
    ).lean();

    invalidateContentCache();
    return NextResponse.json({ success: true, policy: updated });
  } catch (error: any) {
    console.error("[Policies PUT Error]:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update policy" },
      { status: 500 }
    );
  }
}
