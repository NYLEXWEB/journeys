import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAdminSession, verifyAuthRequest } from "@/lib/auth";
import {
  getUploadThingStorageUsage,
  invalidateStorageUsageCache,
} from "@/lib/uploadthing-server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const session = (await getAdminSession()) || (await verifyAuthRequest(req));
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    if (searchParams.get("refresh") === "1") {
      invalidateStorageUsageCache();
    }

    const MONGODB_LIMIT_BYTES = 512 * 1024 * 1024; // 512 MB

    const [cloudUsage, conn] = await Promise.all([
      getUploadThingStorageUsage(),
      connectDB(),
    ]);

    let mongoStats = {
      connected: false,
      dataSizeBytes: 0,
      indexSizeBytes: 0,
      storageSizeBytes: 0,
      totalUsedBytes: 0,
      totalUsedMb: 0,
      limitBytes: MONGODB_LIMIT_BYTES,
      limitMb: 512,
      percentageUsed: 0,
      collections: 0,
      objects: 0,
    };

    if (conn?.connection?.db) {
      try {
        const stats = await conn.connection.db.stats();
        const dataSize = Number(stats.dataSize || 0);
        const indexSize = Number(stats.indexSize || 0);
        const storageSize = Number(stats.storageSize || 0);
        const totalUsedBytes = dataSize + indexSize;
        const totalUsedMb = Number((totalUsedBytes / (1024 * 1024)).toFixed(2));
        const percentageUsed = Math.min(
          100,
          Number(((totalUsedBytes / MONGODB_LIMIT_BYTES) * 100).toFixed(2))
        );

        mongoStats = {
          connected: true,
          dataSizeBytes: dataSize,
          indexSizeBytes: indexSize,
          storageSizeBytes: storageSize,
          totalUsedBytes,
          totalUsedMb,
          limitBytes: MONGODB_LIMIT_BYTES,
          limitMb: 512,
          percentageUsed,
          collections: Number(stats.collections || 0),
          objects: Number(stats.objects || 0),
        };
      } catch (err) {
        console.warn("[Storage API] Failed to read MongoDB stats:", err);
      }
    }

    return NextResponse.json({
      cloud: cloudUsage,
      mongodb: mongoStats,
      checkedAt: new Date().toISOString(),
    });
  } catch (err: any) {
    console.error("[Storage API Error]:", err);
    return NextResponse.json(
      { error: "Failed to fetch storage metrics", details: err?.message },
      { status: 500 }
    );
  }
}
