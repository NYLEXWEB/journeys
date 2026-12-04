import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { verifyAuthRequest } from "@/lib/auth";
import { ContactInfoModel } from "@/models/ContactInfo";
import { INITIAL_CONTACT_INFO } from "@/lib/seedData";
import { invalidateContentCache } from "@/lib/contentService";
import { sanitizeContactDocument } from "@/lib/businessConfig";

export async function GET() {
  try {
    const db = await connectToDatabase();
    if (!db) {
      return NextResponse.json({ contact: sanitizeContactDocument(INITIAL_CONTACT_INFO), isLiveDb: false });
    }
    const contact = await ContactInfoModel.findOne().lean();
    return NextResponse.json({
      contact: sanitizeContactDocument(contact || INITIAL_CONTACT_INFO),
      isLiveDb: true,
    });
  } catch (err: any) {
    return NextResponse.json({ contact: sanitizeContactDocument(INITIAL_CONTACT_INFO), error: err.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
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
      whatsappNumber,
      whatsappMessage,
      phoneNumber,
      phoneDisplay,
      email,
      address,
      conciergeTitle,
      conciergeSubtitle,
      conciergeNote,
      googleBusinessProfileUrl,
      tripAdvisorUrl,
    } = body;

    let contact = await ContactInfoModel.findOne();
    if (!contact) {
      contact = new ContactInfoModel(INITIAL_CONTACT_INFO);
    }

    const safeTrim = (v: any) =>
      typeof v === "string" ? v.trim() : v !== null && v !== undefined ? String(v).trim() : "";

    if (whatsappNumber !== undefined && whatsappNumber !== null) contact.whatsappNumber = safeTrim(whatsappNumber);
    if (whatsappMessage !== undefined && whatsappMessage !== null) contact.whatsappMessage = safeTrim(whatsappMessage);
    if (phoneNumber !== undefined && phoneNumber !== null) contact.phoneNumber = safeTrim(phoneNumber);
    if (phoneDisplay !== undefined && phoneDisplay !== null) contact.phoneDisplay = safeTrim(phoneDisplay);
    if (email !== undefined && email !== null) contact.email = safeTrim(email);
    if (address !== undefined && address !== null) contact.address = safeTrim(address);
    if (conciergeTitle !== undefined && conciergeTitle !== null) contact.conciergeTitle = safeTrim(conciergeTitle);
    if (conciergeSubtitle !== undefined && conciergeSubtitle !== null) contact.conciergeSubtitle = safeTrim(conciergeSubtitle);
    if (conciergeNote !== undefined && conciergeNote !== null) contact.conciergeNote = safeTrim(conciergeNote);
    if (googleBusinessProfileUrl !== undefined && googleBusinessProfileUrl !== null) contact.googleBusinessProfileUrl = safeTrim(googleBusinessProfileUrl);
    if (tripAdvisorUrl !== undefined && tripAdvisorUrl !== null) contact.tripAdvisorUrl = safeTrim(tripAdvisorUrl);

    await contact.save();

    invalidateContentCache();
    return NextResponse.json({ success: true, contact });
  } catch (err: any) {
    console.error("PUT Contact error:", err);
    return NextResponse.json({ error: err.message || "Failed to update contact info" }, { status: 500 });
  }
}
