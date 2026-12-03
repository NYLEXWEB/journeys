"use client";

import React, { useEffect, useState } from "react";
import {
  KeyRound,
  User,
  Lock,
  Eye,
  EyeOff,
  Save,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";

export default function SecuritySettings() {
  const [newUsername, setNewUsername] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/credentials")
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.username) {
          setNewUsername(data.username);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const wantsPasswordChange = newPassword.length > 0 || confirmPassword.length > 0;
  const passwordsMismatch = wantsPasswordChange && newPassword !== confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!currentPassword) {
      setStatus({ type: "error", text: "Please enter your current password to verify your identity." });
      return;
    }

    if (wantsPasswordChange) {
      if (newPassword !== confirmPassword) {
        setStatus({ type: "error", text: "New password and confirmation password do not match." });
        return;
      }
      if (newPassword.length < 8) {
        setStatus({ type: "error", text: "New password must be at least 8 characters long." });
        return;
      }
    }

    setIsSaving(true);
    try {
      const res = await fetch("/api/auth/credentials", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          newUsername,
          newPassword,
          confirmPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", text: data.error || "Could not update your login details. Please try again." });
      } else {
        setStatus({
          type: "success",
          text: data.message || "Your login username and password have been updated.",
        });
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        if (data.username) {
          setNewUsername(data.username);
        }
      }
    } catch {
      setStatus({ type: "error", text: "Connection issue while saving. Please check your internet and try again." });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E9E0D2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B] flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-[#8B5E35]" />
            <span>Login &amp; Security</span>
          </h2>
          <p className="text-xs text-[#242424]/70 font-light mt-0.5">
            Change your admin username and password anytime. Enter your current password to confirm.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#183D2B]/10 text-[#183D2B] text-[11px] font-semibold self-start sm:self-auto">
          <ShieldCheck className="w-3.5 h-3.5 text-[#8B5E35]" />
          <span>Protected Account</span>
        </span>
      </div>

      {status && (
        <div
          className={`px-4 py-3.5 rounded-2xl text-xs font-medium flex items-start gap-2.5 border ${
            status.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-red-50 border-red-200 text-red-900"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
        {/* Username + Current Password Verification */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFCF5]/80 border border-[#E9E0D2] space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
              Admin Username
            </label>
            <div className="relative">
              <input
                type="text"
                required
                disabled={isLoading}
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                placeholder="admin"
                className="w-full px-4 py-3 pl-10 rounded-xl border border-[#E9E0D2] bg-white focus:border-[#183D2B] focus:ring-1 focus:ring-[#183D2B] outline-none text-sm"
              />
              <User className="w-4 h-4 text-[#8B5E35] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            <p className="text-[11px] text-[#242424]/55 mt-1">
              3–40 characters (letters, numbers, dot, underscore, or hyphen).
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
              Current Password <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <input
                type={showCurrentPass ? "text" : "password"}
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password to confirm changes"
                className="w-full px-4 py-3 pl-10 pr-11 rounded-xl border border-[#E9E0D2] bg-white focus:border-[#183D2B] focus:ring-1 focus:ring-[#183D2B] outline-none text-sm"
              />
              <Lock className="w-4 h-4 text-[#8B5E35] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <button
                type="button"
                onClick={() => setShowCurrentPass((prev) => !prev)}
                aria-label={showCurrentPass ? "Hide current password" : "Show current password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#242424]/55 hover:text-[#183D2B] hover:bg-[#E9E0D2]/40 transition-colors cursor-pointer"
              >
                {showCurrentPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* New Password + Confirm Password (2 Columns) */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E9E0D2] space-y-4">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#183D2B]">
              Change Password (Optional if only updating username)
            </h3>
            <p className="text-[11px] text-[#242424]/60 mt-0.5">
              Enter and confirm your new password (minimum 8 characters).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNewPass ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min. 8 characters"
                  className="w-full px-4 py-3 pl-10 pr-11 rounded-xl border border-[#E9E0D2] bg-[#FFFCF5]/40 focus:bg-white focus:border-[#183D2B] focus:ring-1 focus:ring-[#183D2B] outline-none text-sm"
                />
                <Lock className="w-4 h-4 text-[#8B5E35] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <button
                  type="button"
                  onClick={() => setShowNewPass((prev) => !prev)}
                  aria-label={showNewPass ? "Hide new password" : "Show new password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#242424]/55 hover:text-[#183D2B] hover:bg-[#E9E0D2]/40 transition-colors cursor-pointer"
                >
                  {showNewPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPass ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className={`w-full px-4 py-3 pl-10 pr-11 rounded-xl border bg-[#FFFCF5]/40 focus:bg-white outline-none text-sm ${
                    passwordsMismatch
                      ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                      : "border-[#E9E0D2] focus:border-[#183D2B] focus:ring-1 focus:ring-[#183D2B]"
                  }`}
                />
                <Lock className="w-4 h-4 text-[#8B5E35] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <button
                  type="button"
                  onClick={() => setShowConfirmPass((prev) => !prev)}
                  aria-label={showConfirmPass ? "Hide confirm password" : "Show confirm password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#242424]/55 hover:text-[#183D2B] hover:bg-[#E9E0D2]/40 transition-colors cursor-pointer"
                >
                  {showConfirmPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {passwordsMismatch && (
            <p className="text-xs text-red-600 font-medium flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>New password and confirmation password do not match.</span>
            </p>
          )}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSaving || passwordsMismatch}
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] disabled:opacity-55 text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer w-full sm:w-auto"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? "Saving..." : "Save Login Details"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
