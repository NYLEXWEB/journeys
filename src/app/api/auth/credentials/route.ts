import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { AdminUserModel } from "@/models/AdminUser";
import {
  getAdminSession,
  getActiveAdminUsername,
  verifyCurrentAdminPassword,
  createSessionToken,
  COOKIE_NAME,
  SESSION_DURATION_SECONDS,
} from "@/lib/auth";

export async function GET() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const username = await getActiveAdminUsername();
    return NextResponse.json({ success: true, username });
  } catch (error: any) {
    console.error("[Credentials GET Error]:", error);
    return NextResponse.json({ error: "Unable to load account settings." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const {
      currentPassword,
      newUsername,
      newPassword = "",
      confirmPassword = "",
    } = body || {};

    if (!currentPassword || typeof currentPassword !== "string") {
      return NextResponse.json(
        { error: "Current password is required to verify your identity." },
        { status: 400 }
      );
    }

    const isCurrentValid = await verifyCurrentAdminPassword(currentPassword);
    if (!isCurrentValid) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 403 }
      );
    }

    const cleanUsername =
      typeof newUsername === "string" && newUsername.trim().length > 0
        ? newUsername.trim().toLowerCase()
        : await getActiveAdminUsername();

    if (cleanUsername.length < 3 || cleanUsername.length > 40 || !/^[a-z0-9._-]+$/.test(cleanUsername)) {
      return NextResponse.json(
        { error: "Username must be 3–40 characters (letters, numbers, ., _, or - only)." },
        { status: 400 }
      );
    }

    const wantsPasswordChange =
      (typeof newPassword === "string" && newPassword.length > 0) ||
      (typeof confirmPassword === "string" && confirmPassword.length > 0);

    if (wantsPasswordChange) {
      if (newPassword !== confirmPassword) {
        return NextResponse.json(
          { error: "New password and confirmation password do not match." },
          { status: 400 }
        );
      }

      if (newPassword.length < 8 || newPassword.length > 128) {
        return NextResponse.json(
          { error: "New password must be between 8 and 128 characters." },
          { status: 400 }
        );
      }
    }

    const conn = await connectDB();
    if (!conn) {
      return NextResponse.json(
        { error: "Database connection unavailable. Unable to save credentials." },
        { status: 503 }
      );
    }

    const existingDb = await AdminUserModel.findOne({ key: "primary_admin" }).lean();
    const passwordHash = wantsPasswordChange
      ? await bcrypt.hash(newPassword, 12)
      : existingDb?.passwordHash || (await bcrypt.hash(currentPassword, 12));

    await AdminUserModel.findOneAndUpdate(
      { key: "primary_admin" },
      {
        $set: {
          key: "primary_admin",
          username: cleanUsername,
          passwordHash,
        },
      },
      { upsert: true, new: true }
    );

    // Refresh signed session cookie with the updated username
    const refreshedToken = await createSessionToken(cleanUsername);
    const response = NextResponse.json({
      success: true,
      username: cleanUsername,
      passwordChanged: wantsPasswordChange,
      message: wantsPasswordChange
        ? "Admin username and password updated securely."
        : "Admin username updated securely.",
    });

    response.cookies.set({
      name: COOKIE_NAME,
      value: refreshedToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: SESSION_DURATION_SECONDS,
      path: "/",
    });

    return response;
  } catch (error: any) {
    console.error("[Credentials PUT Error]:", error);
    return NextResponse.json(
      { error: "Failed to update admin credentials." },
      { status: 500 }
    );
  }
}
