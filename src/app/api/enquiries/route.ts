import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { EnquiryModel } from "@/models/Enquiry";
import { getAdminSession } from "@/lib/auth";
import crypto from "crypto";
import fs from "fs";
import path from "path";

// In-memory rate limiting and duplicate payload guard
const submissionMap = new Map<string, number>();
const recentPayloadHashes = new Map<string, number>();

const BACKUP_DIR = path.join(process.cwd(), "data");
const BACKUP_FILE = path.join(BACKUP_DIR, "enquiries_backup.json");

function saveBackupEnquiry(enquiry: any): boolean {
  try {
    if (!fs.existsSync(BACKUP_DIR)) {
      fs.mkdirSync(BACKUP_DIR, { recursive: true });
    }
    let list: any[] = [];
    if (fs.existsSync(BACKUP_FILE)) {
      const raw = fs.readFileSync(BACKUP_FILE, "utf-8");
      list = JSON.parse(raw);
    }
    list.unshift(enquiry);
    fs.writeFileSync(BACKUP_FILE, JSON.stringify(list, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.warn("[Backup Store Warning]:", err);
    return false;
  }
}

function getBackupEnquiries(status?: string | null) {
  try {
    if (!fs.existsSync(BACKUP_FILE)) return [];
    const raw = fs.readFileSync(BACKUP_FILE, "utf-8");
    const list: any[] = JSON.parse(raw);
    if (!status || status === "all") return list;
    return list.filter((e) => e.status === status);
  } catch {
    return [];
  }
}

export async function POST(req: NextRequest) {
  try {
    const rawIp = req.headers.get("x-forwarded-for") || "unknown-ip";
    const ip = rawIp.split(",")[0].trim();
    const now = Date.now();
    const lastSub = submissionMap.get(ip);

    if (lastSub && now - lastSub < 1500) {
      return NextResponse.json(
        { error: "Please wait a moment before sending another request." },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Honeypot spam check
    if (body.website || body.company_hp) {
      return NextResponse.json({ success: true, message: "Enquiry received" });
    }

    const {
      fullName,
      email,
      phone,
      whatsappCountryCode,
      countryOrCity,
      travelRegions,
      travelDates,
      approximateDays,
      guestsCount,
      adultCount,
      childrenCount,
      childrenAges,
      preferredPace,
      accommodationStyle,
      specialInterests,
      budgetExpectation,
      budgetCurrency,
      mobilityRequirements,
      dietaryRequirements,
      discoverySource,
      message,
      preferredContactMethod,
      isQuickForm,
    } = body;

    if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2) {
      return NextResponse.json(
        { error: "Please provide your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!isQuickForm) {
      if (!cleanEmail || !emailRegex.test(cleanEmail)) {
        return NextResponse.json(
          { error: "Please provide a valid email address." },
          { status: 400 }
        );
      }
    } else if (cleanEmail && !emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const cleanPhone = typeof phone === "string" ? phone.trim() : "";
    const digitCount = cleanPhone.replace(/[^0-9]/g, "").length;
    if (digitCount < 6 && !(isQuickForm && cleanEmail)) {
      return NextResponse.json(
        { error: "Please provide a valid telephone or WhatsApp number." },
        { status: 400 }
      );
    }

    // Duplicate payload guard (within 2 minutes)
    const signature = crypto
      .createHash("sha256")
      .update(`${fullName.trim().toLowerCase()}|${cleanEmail}|${cleanPhone}|${(message || "").trim()}`)
      .digest("hex");
    const lastHashTime = recentPayloadHashes.get(signature);
    if (lastHashTime && now - lastHashTime < 120000) {
      return NextResponse.json(
        { error: "We have already received this exact enquiry. Please wait or contact Jibu via WhatsApp if you wish to add more details." },
        { status: 409 }
      );
    }

    const enquiryData = {
      _id: `enq_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      fullName: fullName.trim(),
      email: cleanEmail,
      phone: cleanPhone || "Provided via email",
      whatsappCountryCode: typeof whatsappCountryCode === "string" ? whatsappCountryCode.trim() : "",
      countryOrCity: typeof countryOrCity === "string" ? countryOrCity.trim() : "",
      travelRegions: Array.isArray(travelRegions) ? travelRegions : [],
      travelDates: typeof travelDates === "string" ? travelDates.trim() : "",
      approximateDays: typeof approximateDays === "string" ? approximateDays.trim() : "",
      guestsCount: typeof guestsCount === "string" && guestsCount.trim() ? guestsCount.trim() : `${Number(adultCount) || 2} Adults`,
      adultCount: Math.max(1, Number(adultCount) || 2),
      childrenCount: Math.max(0, Number(childrenCount) || 0),
      childrenAges: typeof childrenAges === "string" ? childrenAges.trim() : "",
      preferredPace: typeof preferredPace === "string" && preferredPace.trim() ? preferredPace.trim() : "Relaxed & Immersive",
      accommodationStyle: typeof accommodationStyle === "string" && accommodationStyle.trim() ? accommodationStyle.trim() : "Heritage & Boutique",
      specialInterests: Array.isArray(specialInterests) ? specialInterests : [],
      budgetExpectation: typeof budgetExpectation === "string" ? budgetExpectation.trim() : "",
      budgetCurrency: typeof budgetCurrency === "string" ? budgetCurrency.trim() : "USD",
      mobilityRequirements: typeof mobilityRequirements === "string" ? mobilityRequirements.trim() : "",
      dietaryRequirements: typeof dietaryRequirements === "string" ? dietaryRequirements.trim() : "",
      discoverySource: typeof discoverySource === "string" ? discoverySource.trim() : "",
      message: typeof message === "string" ? message.trim() : "",
      preferredContactMethod: ["whatsapp", "email", "phone"].includes(preferredContactMethod)
        ? preferredContactMethod
        : "whatsapp",
      status: "new" as const,
      ipAddress: ip,
      userAgent: req.headers.get("user-agent") || "",
      createdAt: new Date().toISOString(),
    };

    let savedToDb = false;
    try {
      const conn = await connectDB();
      if (conn) {
        await EnquiryModel.create(enquiryData);
        savedToDb = true;
      }
    } catch (dbErr) {
      console.error("[MongoDB Enquiry Save Failed]:", dbErr);
    }

    const savedToFile = saveBackupEnquiry(enquiryData);

    // Never report false success if persistence failed completely
    if (!savedToDb && !savedToFile) {
      return NextResponse.json(
        { error: "Unable to record your enquiry at the moment. Please contact Jibu directly on WhatsApp." },
        { status: 503 }
      );
    }

    submissionMap.set(ip, now);
    recentPayloadHashes.set(signature, now);

    return NextResponse.json(
      {
        success: true,
        persistedToDatabase: savedToDb,
        message: "Your journey enquiry has been received by Journeys by Jibu Thomas.",
        id: enquiryData._id,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("[Enquiry POST Error]:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while saving your request." },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    let enquiries: any[] = [];

    try {
      const conn = await connectDB();
      if (conn) {
        const query: any = {};
        if (status && status !== "all") {
          query.status = status;
        }
        enquiries = await EnquiryModel.find(query)
          .sort({ createdAt: -1 })
          .limit(100)
          .lean();
      }
    } catch {
      // Fallback to local backup store
    }

    if (enquiries.length === 0) {
      enquiries = getBackupEnquiries(status);
    }

    return NextResponse.json({ success: true, enquiries });
  } catch (error: any) {
    console.error("[Enquiry GET Error]:", error);
    return NextResponse.json({ error: "Failed to fetch enquiries." }, { status: 500 });
  }
}
