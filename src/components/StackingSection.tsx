"use client";

import React from "react";

interface StackingSectionProps {
  children: React.ReactNode;
  zIndex: number;
  isFirst?: boolean;
  isFooter?: boolean;
  disableOverlap?: boolean;
  disableScale?: boolean;
  className?: string;
}

export default function StackingSection({
  children,
  zIndex,
  isFirst = false,
  isFooter = false,
  disableOverlap = false,
  disableScale = true,
  className = "",
}: StackingSectionProps) {
  const sectionStyle = isFirst
    ? "rounded-t-[2.5rem] sm:rounded-t-[3.5rem] md:rounded-t-[4.5rem] border-t border-[#E9E0D2] bg-[#FFFCF5]"
    : isFooter
    ? "-mt-10 sm:-mt-14 md:-mt-16 rounded-t-[2.5rem] sm:rounded-t-[3.5rem] md:rounded-t-[4.5rem] border-t border-[#8B5E35]/40 bg-[#183D2B]"
    : disableOverlap
    ? "bg-[#FFFCF5]"
    : "-mt-10 sm:-mt-14 md:-mt-16 rounded-t-[2.5rem] sm:rounded-t-[3.5rem] md:rounded-t-[4.5rem] border-t border-[#E9E0D2] bg-[#FFFCF5]";

  return (
    <div
      style={{ zIndex }}
      className={`relative origin-top ${sectionStyle} ${className}`}
    >
      <div className="w-full origin-top">
        {children}
      </div>
    </div>
  );
}
