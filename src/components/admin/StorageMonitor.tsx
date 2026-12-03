"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Cloud, Database, RefreshCw, AlertTriangle } from "lucide-react";

interface StorageResponse {
  cloud: {
    totalBytes: number;
    totalMb: number;
    totalGb: number;
    limitBytes: number;
    limitGb: number;
    percentageUsed: number;
    filesUploaded: number;
    isWarning: boolean;
    isCritical: boolean;
  };
  mongodb: {
    connected: boolean;
    dataSizeBytes: number;
    indexSizeBytes: number;
    storageSizeBytes: number;
    totalUsedBytes: number;
    totalUsedMb: number;
    limitBytes: number;
    limitMb: number;
    percentageUsed: number;
    collections: number;
    objects: number;
  };
  checkedAt: string;
}

function getBarColor(pct: number): string {
  if (pct >= 85) return "bg-red-500";
  if (pct >= 65) return "bg-amber-500";
  return "bg-emerald-600";
}

export default function StorageMonitor() {
  const [data, setData] = useState<StorageResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchStorage = useCallback(async (forceRefresh = false) => {
    try {
      if (forceRefresh) setRefreshing(true);
      const res = await fetch(
        `/api/admin/storage${forceRefresh ? "?refresh=1" : ""}`,
        { cache: "no-store" }
      );
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch {
      // ignore transient network errors
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchStorage(false);
  }, [fetchStorage]);

  const cloudPct = data?.cloud?.percentageUsed ?? 0;
  const mongoPct = data?.mongodb?.percentageUsed ?? 0;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8B5E35]">
          Website Storage &amp; Space
        </h3>
        <button
          type="button"
          onClick={() => fetchStorage(true)}
          disabled={refreshing}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full hover:bg-[#183D2B]/5 text-[11px] font-medium text-[#183D2B]/80 hover:text-[#183D2B] transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-3 h-3 ${refreshing ? "animate-spin" : ""}`} />
          <span>{refreshing ? "Checking..." : "Refresh Space"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
        {/* Photos & Videos Space (2 GB) */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E9E0D2] shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#183D2B]/10 flex items-center justify-center text-[#183D2B] shrink-0">
                <Cloud className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#183D2B] truncate">
                  Photos &amp; Videos
                </p>
                <p className="text-[11px] text-[#242424]/60 truncate">
                  {loading
                    ? "Checking space..."
                    : `${data?.cloud.filesUploaded ?? 0} uploaded files`}
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#183D2B] tabular-nums shrink-0">
              {loading
                ? "..."
                : data?.cloud.totalGb && data.cloud.totalGb >= 0.1
                ? `${data.cloud.totalGb} GB`
                : `${data?.cloud.totalMb ?? 0} MB`}{" "}
              <span className="font-normal text-[#242424]/50">
                / {data?.cloud.limitGb ?? 2} GB
              </span>
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-[#E9E0D2]/60 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${getBarColor(cloudPct)}`}
              style={{ width: `${Math.max(cloudPct > 0 ? 2 : 0, cloudPct)}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#242424]/65">
            <span>{cloudPct}% of available photo &amp; video space used</span>
            {data?.cloud.isCritical && (
              <span className="inline-flex items-center gap-1 text-red-600 font-semibold">
                <AlertTriangle className="w-3 h-3" /> Nearly Full
              </span>
            )}
          </div>
        </div>

        {/* Website Content & Text Space (512 MB) */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E9E0D2] shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#8B5E35]/10 flex items-center justify-center text-[#8B5E35] shrink-0">
                <Database className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#183D2B] truncate">
                  Pages, Details &amp; Enquiries
                </p>
                <p className="text-[11px] text-[#242424]/60 truncate">
                  {loading
                    ? "Checking space..."
                    : data?.mongodb.connected
                    ? `${data.mongodb.objects} saved entries & settings`
                    : "Temporarily offline"}
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#183D2B] tabular-nums shrink-0">
              {loading ? "..." : `${data?.mongodb.totalUsedMb ?? 0} MB`}{" "}
              <span className="font-normal text-[#242424]/50">
                / {data?.mongodb.limitMb ?? 512} MB
              </span>
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-[#E9E0D2]/60 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${getBarColor(mongoPct)}`}
              style={{ width: `${Math.max(mongoPct > 0 ? 2 : 0, mongoPct)}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#242424]/65">
            <span>{mongoPct}% of website storage used</span>
            {data?.mongodb.connected && (
              <span className="text-emerald-700 font-medium">
                Active &amp; Ready
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
