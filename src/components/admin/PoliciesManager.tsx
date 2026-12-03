"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, Plus, Trash2, Save, ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { INITIAL_POLICIES, type PolicyDocumentData } from "@/data/policies";

interface PoliciesManagerProps {
  initialPolicies?: PolicyDocumentData[];
  onSaved?: () => void;
}

export default function PoliciesManager({ initialPolicies, onSaved }: PoliciesManagerProps) {
  const [policies, setPolicies] = useState<PolicyDocumentData[]>(
    initialPolicies && initialPolicies.length > 0 ? initialPolicies : INITIAL_POLICIES
  );
  const [selectedId, setSelectedId] = useState<string>(
    (initialPolicies?.[0]?.id || INITIAL_POLICIES[0].id)
  );
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (initialPolicies && initialPolicies.length > 0) {
      setPolicies(initialPolicies);
    }
  }, [initialPolicies]);

  const currentPolicy =
    policies.find((p) => p.id === selectedId) || policies[0] || INITIAL_POLICIES[0];

  const updateCurrentPolicy = (patch: Partial<PolicyDocumentData>) => {
    setPolicies((prev) =>
      prev.map((p) => (p.id === currentPolicy.id ? { ...p, ...patch } : p))
    );
  };

  const updateSection = (
    secIdx: number,
    patch: Partial<PolicyDocumentData["sections"][number]>
  ) => {
    const nextSections = [...(currentPolicy.sections || [])];
    nextSections[secIdx] = { ...nextSections[secIdx], ...patch };
    updateCurrentPolicy({ sections: nextSections });
  };

  const addSection = () => {
    const nextNum = String((currentPolicy.sections?.length || 0) + 1).padStart(2, "0");
    const nextSections = [
      ...(currentPolicy.sections || []),
      {
        number: nextNum,
        title: "New Policy Section",
        paragraphs: ["Enter policy details here."],
        bullets: [],
      },
    ];
    updateCurrentPolicy({ sections: nextSections });
  };

  const removeSection = (secIdx: number) => {
    const nextSections = (currentPolicy.sections || []).filter((_, i) => i !== secIdx);
    updateCurrentPolicy({ sections: nextSections });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveMessage(null);

    try {
      const res = await fetch("/api/content/policies", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentPolicy),
      });
      const data = await res.json();
      if (!res.ok) {
        setSaveMessage({ type: "error", text: data.error || "Could not save right now. Please try again." });
      } else {
        setSaveMessage({ type: "success", text: `${currentPolicy.label} saved and updated on your website.` });
        onSaved?.();
      }
    } catch {
      setSaveMessage({ type: "error", text: "Connection issue while saving. Please check your internet and try again." });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E9E0D2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#8B5E35]" />
            <span>Legal &amp; Policy Pages</span>
          </h2>
          <p className="text-xs text-[#242424]/70 font-light mt-0.5">
            Edit your Privacy Policy, Terms, Booking Rules, Refund Rules, and Cookie Notice here.
          </p>
        </div>

        <Link
          href={currentPolicy.href}
          target="_blank"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#183D2B]/25 text-xs font-semibold text-[#183D2B] hover:bg-[#183D2B]/5 transition-colors w-full sm:w-auto"
        >
          <span>View Page on Website</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Policy Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap">
        {policies.map((p) => {
          const isSelected = p.id === currentPolicy.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelectedId(p.id);
                setSaveMessage(null);
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border whitespace-nowrap shrink-0 ${
                isSelected
                  ? "bg-[#183D2B] text-[#FFFCF5] border-[#183D2B] shadow-sm"
                  : "bg-[#FFFCF5] text-[#183D2B]/80 border-[#E9E0D2] hover:border-[#8B5E35]"
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {saveMessage && (
        <div
          className={`px-4 py-3 rounded-2xl text-xs font-medium flex items-center gap-2 border ${
            saveMessage.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-red-50 border-red-200 text-red-900"
          }`}
        >
          {saveMessage.type === "success" && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
          <span>{saveMessage.text}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 sm:p-5 rounded-2xl bg-[#FFFCF5]/60 border border-[#E9E0D2]">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#183D2B] mb-1">
              Small Top Label
            </label>
            <input
              type="text"
              value={currentPolicy.eyebrow}
              onChange={(e) => updateCurrentPolicy({ eyebrow: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs bg-white focus:border-[#183D2B] outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#183D2B] mb-1">
              Page Title
            </label>
            <input
              type="text"
              value={currentPolicy.titleLead}
              onChange={(e) => updateCurrentPolicy({ titleLead: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs bg-white focus:border-[#183D2B] outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#183D2B] mb-1">
              Highlighted Word (Gold)
            </label>
            <input
              type="text"
              value={currentPolicy.titleAccent}
              onChange={(e) => updateCurrentPolicy({ titleAccent: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs bg-white focus:border-[#183D2B] outline-none"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#183D2B] mb-1">
              Short Summary
            </label>
            <textarea
              rows={2}
              value={currentPolicy.summary}
              onChange={(e) => updateCurrentPolicy({ summary: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs bg-white focus:border-[#183D2B] outline-none"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#183D2B] mb-1">
              Draft / Approval Notice (Clear this box when ready)
            </label>
            <input
              type="text"
              value={currentPolicy.draftNotice || ""}
              onChange={(e) => updateCurrentPolicy({ draftNotice: e.target.value })}
              placeholder="Leave blank once approved"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs bg-white focus:border-[#183D2B] outline-none"
            />
          </div>
        </div>

        {/* Policy Sections */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#183D2B]">
              Sections ({currentPolicy.sections?.length || 0})
            </h3>
            <button
              type="button"
              onClick={addSection}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E9E0D2]/70 hover:bg-[#E9E0D2] text-[#183D2B] text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Section</span>
            </button>
          </div>

          {(currentPolicy.sections || []).map((sec, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white border border-[#E9E0D2] space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 flex-1">
                  <div>
                    <label className="block text-[10px] font-semibold uppercase text-[#8B5E35] mb-1">
                      Number
                    </label>
                    <input
                      type="text"
                      value={sec.number}
                      onChange={(e) => updateSection(idx, { number: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E9E0D2] text-xs outline-none focus:border-[#183D2B]"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[10px] font-semibold uppercase text-[#8B5E35] mb-1">
                      Section Title
                    </label>
                    <input
                      type="text"
                      value={sec.title}
                      onChange={(e) => updateSection(idx, { title: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E9E0D2] text-xs outline-none focus:border-[#183D2B]"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeSection(idx)}
                  title="Remove Section"
                  className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0 mt-4"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase text-[#8B5E35] mb-1">
                  Paragraphs (one paragraph per line)
                </label>
                <textarea
                  rows={3}
                  value={(sec.paragraphs || []).join("\n")}
                  onChange={(e) =>
                    updateSection(idx, {
                      paragraphs: e.target.value.split("\n").filter((line) => line.trim() !== ""),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#E9E0D2] text-xs outline-none focus:border-[#183D2B]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase text-[#8B5E35] mb-1">
                  Bullet Points (optional, one item per line)
                </label>
                <textarea
                  rows={2}
                  value={(sec.bullets || []).join("\n")}
                  onChange={(e) =>
                    updateSection(idx, {
                      bullets: e.target.value.split("\n").filter((line) => line.trim() !== ""),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#E9E0D2] text-xs outline-none focus:border-[#183D2B]"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] disabled:opacity-60 text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer"
          >
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>{isSaving ? "Saving Policy..." : `Save ${currentPolicy.label}`}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
