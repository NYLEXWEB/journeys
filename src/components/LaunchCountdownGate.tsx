"use client";

import React, { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Compass, Sparkles } from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { buildWhatsAppUrl, resolveContactInfo } from "@/lib/businessConfig";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

// ============================================================================
// EDIT LAUNCH DATE & TIME HERE (IST / +05:30)
// ----------------------------------------------------------------------------
// 1. To change the publish time, just update `publishAtIso`:
//    Format: "YYYY-MM-DDTHH:mm:ss+05:30" (24-hour clock in IST)
//    Examples:
//      - 12:30 AM IST -> "2026-12-04T00:30:00+05:30"
//      -  1:00 AM IST -> "2026-12-04T01:00:00+05:30"
//      -  9:30 AM IST -> "2026-12-04T09:30:00+05:30"
//      -  8:00 PM IST -> "2026-12-04T20:00:00+05:30"
// 2. All "12:30 AM IST" & date labels on screen update automatically!
// 3. To turn off the countdown anytime, set `enabled: false`.
// ============================================================================
export const LAUNCH_COUNTDOWN_CONFIG = {
  enabled: true,
  publishAtIso: "2026-12-04T00:30:00+05:30",
  eyebrow: "Calicut · Kerala & South India",
  headingLead: "Your Unhurried Journey",
  subtitle:
    "Private, tailor-made, chauffeur-driven journeys personally curated by Jibu Thomas. The website opens automatically in moments.",
  // Optional manual text overrides (leave empty "" to auto-generate from `publishAtIso`)
  customHeadingAccent: "",
  customBadgeLabel: "",
} as const;

const MONTH_SHORT_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/** Formats an ISO timestamp deterministically in IST (+05:30) for SSR + client consistency. */
function formatIstLaunchLabels(iso: string) {
  const epochMs = Date.parse(iso);
  if (!Number.isFinite(epochMs)) {
    return {
      shortTime: "12:30 AM",
      timeWithZone: "12:30 AM IST",
      badgeLabel: LAUNCH_COUNTDOWN_CONFIG.customBadgeLabel || "Launching Soon",
      headingAccent: LAUNCH_COUNTDOWN_CONFIG.customHeadingAccent || "Unfolds Soon.",
    };
  }
  const istShifted = new Date(epochMs + 330 * 60 * 1000);
  const hour24 = istShifted.getUTCHours();
  const minute = String(istShifted.getUTCMinutes()).padStart(2, "0");
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const shortTime = `${hour12}:${minute} ${period}`;
  const timeWithZone = `${shortTime} IST`;
  const dateText = `${istShifted.getUTCDate()} ${MONTH_SHORT_NAMES[istShifted.getUTCMonth()]} ${istShifted.getUTCFullYear()}`;

  return {
    shortTime,
    timeWithZone,
    badgeLabel: LAUNCH_COUNTDOWN_CONFIG.customBadgeLabel || `${timeWithZone} · ${dateText}`,
    headingAccent: LAUNCH_COUNTDOWN_CONFIG.customHeadingAccent || `Unfolds at ${shortTime}.`,
  };
}

interface CountdownBreakdown {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getRemaining(targetMs: number, nowMs: number): CountdownBreakdown {
  const totalMs = Math.max(0, targetMs - nowMs);
  const totalSeconds = Math.floor(totalMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { totalMs, days, hours, minutes, seconds };
}

/** Smoothly animates each 2-digit segment like an editorial timepiece. */
function EditorialDigitBlock({
  value,
  label,
  shouldReduceMotion,
}: {
  value: number;
  label: string;
  shouldReduceMotion: boolean | null;
}) {
  const formatted = String(value).padStart(2, "0");

  return (
    <div className="flex flex-col items-center gap-2 sm:gap-2.5">
      <div className="relative w-[74px] min-[400px]:w-[84px] sm:w-[110px] md:w-[126px] h-[78px] min-[400px]:h-[88px] sm:h-[116px] md:h-[128px] bg-[#0F291C]/80 backdrop-blur-md border border-[#C49A58]/40 shadow-[0_18px_45px_rgba(0,0,0,0.32)] flex items-center justify-center overflow-hidden">
        {/* Inner architectural hairline corner accents */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 border border-[#E9E0D2]/15"
        />
        {/* Horizontal subtle mid split line (heirloom flip clock cue) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-1/2 h-[1px] bg-white/[0.06]"
        />

        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={
              shouldReduceMotion
                ? false
                : { y: 16, opacity: 0, filter: "blur(3px)" }
            }
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={
              shouldReduceMotion
                ? undefined
                : { y: -16, opacity: 0, filter: "blur(3px)" }
            }
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            suppressHydrationWarning
            className="font-serif font-light tabular-nums text-[2.2rem] min-[400px]:text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] leading-none text-[#FFFCF5] tracking-[-0.02em] select-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>

      <span className="text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.24em] text-[#E9E0D2]/80 font-medium">
        {label}
      </span>
    </div>
  );
}

/** Bronze diamond separator between timepiece units. */
function DigitSeparator() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col items-center justify-center gap-2 pb-6 sm:pb-7 px-0.5 sm:px-1.5 shrink-0"
    >
      <span className="w-1.5 h-1.5 rotate-45 border border-[#C49A58] bg-[#C49A58]/50" />
      <span className="w-1 h-1 rounded-full bg-[#E9E0D2]/45" />
    </div>
  );
}

export default function LaunchCountdownGate({
  initialServerNowMs,
  children,
}: {
  initialServerNowMs: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content?.contactInfo);

  const isExemptRoute =
    Boolean(pathname?.startsWith("/admin")) ||
    Boolean(pathname?.startsWith("/api"));

  const effectiveIso = process.env.NEXT_PUBLIC_LAUNCH_AT || LAUNCH_COUNTDOWN_CONFIG.publishAtIso;
  const effectiveEnabled =
    LAUNCH_COUNTDOWN_CONFIG.enabled && process.env.NEXT_PUBLIC_LAUNCH_ENABLED !== "false";

  const targetMs = useMemo(() => Date.parse(effectiveIso), [effectiveIso]);
  const istLabels = useMemo(() => formatIstLaunchLabels(effectiveIso), [effectiveIso]);
  const isValidTarget = Number.isFinite(targetMs) && effectiveEnabled;

  // Detect preview query param (?preview-launch=1) safely after mount
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  // Stage transitions: "counting" -> "unveiling" -> "live"
  const [stage, setStage] = useState<"counting" | "unveiling" | "live">(() => {
    if (isExemptRoute || !isValidTarget) return "live";
    return initialServerNowMs < targetMs ? "counting" : "live";
  });

  const [remaining, setRemaining] = useState<CountdownBreakdown>(() =>
    getRemaining(targetMs, initialServerNowMs)
  );
  const [windowStartMs, setWindowStartMs] = useState<number>(initialServerNowMs);

  // Check URL ?preview-launch=1 on client mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview-launch") === "1" && !isExemptRoute) {
      setIsPreviewMode(true);
      setStage("counting");
      // When previewing after launch has already passed, show a clean 10-second live demo
      if (Date.now() >= targetMs) {
        const demoTarget = Date.now() + 10000;
        setWindowStartMs(Date.now() - 20000);
        setRemaining(getRemaining(demoTarget, Date.now()));
      }
      return;
    }

    // Immediate client-side clock sync (catches stale cached SSR past launch time)
    if (!isExemptRoute && isValidTarget && Date.now() >= targetMs) {
      setStage("live");
    }
  }, [isExemptRoute, isValidTarget, targetMs]);

  // 1-second precision timer (automatically unlocks at 12:30:00 AM IST)
  useEffect(() => {
    if (isExemptRoute || stage === "live") return;

    // Supports demo preview countdown if already past launch time
    const effectiveTargetMs =
      isPreviewMode && Date.now() >= targetMs ? Date.now() + 10000 : targetMs;

    const tick = () => {
      const now = Date.now();
      const next = getRemaining(effectiveTargetMs, now);
      setRemaining(next);

      if (next.totalMs <= 0) {
        setStage("unveiling");
      }
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [isExemptRoute, isPreviewMode, stage, targetMs]);

  // Brief celebratory curtain transition when countdown reaches zero
  useEffect(() => {
    if (stage !== "unveiling") return;
    const timer = setTimeout(() => {
      setStage("live");
    }, 2200);
    return () => clearTimeout(timer);
  }, [stage]);

  // Lock background scroll cleanly only while curtain overlay is covering the screen
  useEffect(() => {
    if (stage === "live" || isExemptRoute) {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [stage, isExemptRoute]);

  const progressPct = useMemo(() => {
    const totalWindow = Math.max(60_000, targetMs - Math.min(windowStartMs, targetMs - 60_000));
    const done = Math.max(0, totalWindow - remaining.totalMs);
    return Math.min(100, Math.max(4, Math.round((done / totalWindow) * 100)));
  }, [remaining.totalMs, targetMs, windowStartMs]);

  const whatsappHref = buildWhatsAppUrl(
    contact,
    "Hello Jibu, I saw your website launch countdown and would love to plan a journey to Kerala."
  );

  // If exempt or already past launch (and not in preview mode), render website normally with zero overlay
  if (isExemptRoute || (!isPreviewMode && (!isValidTarget || stage === "live"))) {
    return <>{children}</>;
  }

  return (
    <>
      {children}

      <AnimatePresence>
        {stage !== "live" && (
          <motion.div
            key="jbjt-launch-curtain"
            initial={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion || (!isPreviewMode && Date.now() > targetMs + 6000)
                ? { opacity: 0, transition: { duration: 0.2 } }
                : {
                    y: "-100%",
                    opacity: 0.96,
                    transition: { duration: 1.05, ease: [0.77, 0, 0.175, 1] },
                  }
            }
            role="dialog"
            aria-modal="true"
            aria-label="Website Launch Countdown"
            className="fixed inset-0 z-[9999] min-h-[100dvh] w-full overflow-y-auto overflow-x-hidden bg-[#122D1F] text-[#FFFCF5] flex flex-col justify-between px-4 py-6 sm:px-8 sm:py-9 selection:bg-[#C49A58] selection:text-[#122D1F]"
          >
            {/* Atmospheric Background Photography + Emerald Veil */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
              <img
                src="/images/generated/hero-kerala.webp"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover opacity-25 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0C1F15]/92 via-[#153525]/82 to-[#0A1A11]/95" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,154,88,0.12)_0%,transparent_65%)]" />
              {/* Subtle Architectural Framing Hairline */}
              <div className="hidden sm:block absolute inset-5 border border-[#C49A58]/20 pointer-events-none" />
            </div>

            {/* TOP BAR: Brand Crest + Launch Time Pill */}
            <header className="relative z-10 w-full max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
              <img
                src="/images/logo.webp"
                alt="Journeys by Jibu Thomas"
                className="h-9 sm:h-11 w-auto object-contain brightness-0 invert opacity-95"
              />

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F291C]/80 border border-[#C49A58]/40 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#E9E0D2] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C49A58] animate-pulse" />
                <span suppressHydrationWarning>{istLabels.badgeLabel}</span>
              </div>
            </header>

            {/* CENTER STAGE: Editorial Typography & Architectural Clock */}
            <main className="relative z-10 w-full max-w-4xl mx-auto my-auto py-8 sm:py-10 flex flex-col items-center text-center space-y-7 sm:space-y-9">
              {stage === "unveiling" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-5 py-6"
                >
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C49A58]/20 border border-[#C49A58]/60 text-[#E9E0D2] text-xs uppercase tracking-[0.22em] font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-[#C49A58]" />
                    <span>Now Live</span>
                  </div>
                  <h1 className="font-serif font-light text-3xl sm:text-5xl md:text-6xl text-[#FFFCF5] leading-[1.12]">
                    Welcome to{" "}
                    <span className="italic text-[#E9E0D2] font-normal">
                      Journeys by Jibu Thomas
                    </span>
                  </h1>
                  <p className="text-sm sm:text-base text-[#E9E0D2]/85 font-light">
                    Opening our Kerala &amp; South India collection for you now...
                  </p>
                  <button
                    type="button"
                    onClick={() => setStage("live")}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#FFFCF5] text-[#183D2B] text-xs uppercase tracking-[0.18em] font-semibold shadow-lg cursor-pointer"
                  >
                    <span>Enter Website</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ) : (
                <>
                  {/* Editorial Intro */}
                  <div className="space-y-3 sm:space-y-4 max-w-2xl">
                    <div className="inline-flex items-center gap-2.5 text-[10.5px] sm:text-xs uppercase tracking-[0.24em] text-[#C49A58] font-medium">
                      <span className="h-[1px] w-6 bg-[#C49A58]/50" />
                      <span>{LAUNCH_COUNTDOWN_CONFIG.eyebrow}</span>
                      <span className="h-[1px] w-6 bg-[#C49A58]/50" />
                    </div>

                    <h1 className="font-serif font-light text-[2rem] min-[400px]:text-4xl sm:text-5xl lg:text-[3.6rem] text-[#FFFCF5] tracking-[-0.02em] leading-[1.12] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
                      {LAUNCH_COUNTDOWN_CONFIG.headingLead}{" "}
                      <span
                        suppressHydrationWarning
                        className="block sm:inline italic font-normal text-[#E9E0D2]"
                      >
                        {istLabels.headingAccent}
                      </span>
                    </h1>

                    <p className="text-xs sm:text-sm md:text-base text-[#FFFCF5]/80 font-light leading-relaxed max-w-xl mx-auto">
                      {LAUNCH_COUNTDOWN_CONFIG.subtitle}
                    </p>
                  </div>

                  {/* Architectural Countdown Units */}
                  <div className="flex items-center justify-center gap-1.5 min-[400px]:gap-2.5 sm:gap-4">
                    {remaining.days > 0 && (
                      <>
                        <EditorialDigitBlock
                          value={remaining.days}
                          label={remaining.days === 1 ? "Day" : "Days"}
                          shouldReduceMotion={shouldReduceMotion}
                        />
                        <DigitSeparator />
                      </>
                    )}
                    <EditorialDigitBlock
                      value={remaining.hours}
                      label="Hours"
                      shouldReduceMotion={shouldReduceMotion}
                    />
                    <DigitSeparator />
                    <EditorialDigitBlock
                      value={remaining.minutes}
                      label="Minutes"
                      shouldReduceMotion={shouldReduceMotion}
                    />
                    <DigitSeparator />
                    <EditorialDigitBlock
                      value={remaining.seconds}
                      label="Seconds"
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  </div>

                  {/* Subtle Bronze Reveal Progress Line */}
                  <div className="w-full max-w-sm space-y-2">
                    <div className="h-[2px] w-full bg-white/15 overflow-hidden rounded-full">
                      <div
                        className="h-full bg-gradient-to-r from-[#8B5E35] via-[#C49A58] to-[#E9E0D2] transition-all duration-700"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#E9E0D2]/70 font-light">
                      <span className="inline-flex items-center gap-1.5">
                        <Compass className="w-3 h-3 text-[#C49A58]" />
                        <span>Auto-Publish Ready</span>
                      </span>
                      <span suppressHydrationWarning>{istLabels.timeWithZone}</span>
                    </div>
                  </div>
                </>
              )}
            </main>

            {/* BOTTOM BAR: Calm Concierge Contact + Preview Dismiss (if previewing) */}
            <footer className="relative z-10 w-full max-w-5xl mx-auto pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <p className="text-[11px] text-[#E9E0D2]/75 font-light text-center sm:text-left">
                Personalised assistance across Kerala &amp; South India &middot; {contact.address}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#FFFCF5] text-[#FFFCF5] hover:text-[#183D2B] border border-white/20 text-[11px] uppercase tracking-[0.16em] font-medium transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 fill-[#25D366]" />
                  <span>Message Jibu</span>
                </a>

                {isPreviewMode && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsPreviewMode(false);
                      setStage("live");
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C49A58] text-[#122D1F] text-[11px] uppercase tracking-[0.16em] font-semibold cursor-pointer"
                  >
                    <span>Exit Preview</span>
                  </button>
                )}
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
