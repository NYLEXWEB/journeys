"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { resolveContactInfo, buildWhatsAppUrl } from "@/lib/businessConfig";
import { trackWhatsAppClick } from "@/lib/analytics";

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content?.contactInfo);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const [isNearFormOrFooter, setIsNearFormOrFooter] = useState(false);
  const [isActivelyScrolling, setIsActivelyScrolling] = useState(false);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  // Never compete with dedicated enquiry form routes or admin
  const isHiddenRoute =
    pathname === "/plan-your-journey" ||
    pathname === "/contact" ||
    pathname.startsWith("/admin");

  useEffect(() => {
    const checkModal = () => {
      const locked =
        document.body.classList.contains("modal-open") ||
        document.documentElement.classList.contains("modal-open");
      setIsModalOpen(locked);
    };

    const handleScroll = () => {
      const onSubpage = window.location.pathname !== "/";
      const pastHero = window.scrollY > window.innerHeight * 0.65 || onSubpage;
      setIsPastHero(pastHero);

      // Subtle tactile compression while user actively scrolls, settling smoothly when scroll pauses
      setIsActivelyScrolling(true);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(() => {
        setIsActivelyScrolling(false);
      }, 160);

      const contactEl = document.getElementById("contact");
      const footerEl = document.querySelector("footer");
      let near = false;
      const vh = window.innerHeight;
      if (contactEl) {
        const rect = contactEl.getBoundingClientRect();
        if (rect.top < vh * 0.9 && rect.bottom > 0) near = true;
      }
      if (footerEl) {
        const rect = footerEl.getBoundingClientRect();
        if (rect.top < vh * 0.95) near = true;
      }
      setIsNearFormOrFooter(near);
    };

    checkModal();
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    const observer = new MutationObserver(checkModal);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      observer.disconnect();
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  if (isHiddenRoute) return null;

  const isVisible = isPastHero && !isModalOpen && !isNearFormOrFooter;

  return (
    <aside
      aria-label="WhatsApp Concierge"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 pointer-events-none"
    >
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.86 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: isActivelyScrolling ? 0.95 : 1,
            }}
            exit={{ opacity: 0, y: 22, scale: 0.88 }}
            transition={{
              type: "spring",
              stiffness: 340,
              damping: 26,
            }}
            className="pointer-events-auto"
          >
            <motion.a
              href={buildWhatsAppUrl(contact)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Jibu Thomas on WhatsApp"
              onClick={() => trackWhatsAppClick("Floating Bottom Right Dock")}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="group relative flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-[#0B0F0D]/92 hover:bg-[#050806] text-[#FFFCF5] backdrop-blur-xl border border-[#C49A58]/35 hover:border-[#C49A58]/80 shadow-[0_14px_34px_rgba(0,0,0,0.45),0_0_0_1px_rgba(196,154,88,0.12)] hover:shadow-[0_18px_42px_rgba(0,0,0,0.6),0_0_20px_rgba(196,154,88,0.18)] overflow-hidden transition-colors duration-300"
            >
              {/* Kinetic metallic gold sheen sweep on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-[#C49A58]/20 to-transparent"
              />

              {/* Scroll-linked subtle bronze progress hairline along bottom edge */}
              <motion.span
                aria-hidden="true"
                style={{ scaleX: smoothScrollProgress, transformOrigin: "left" }}
                className="pointer-events-none absolute bottom-0 inset-x-3 h-[1.5px] bg-gradient-to-r from-[#8B5E35] via-[#C49A58] to-[#25D366]/80 opacity-85"
              />

              {/* Original Official WhatsApp Green (#25D366) Badge */}
              <div className="relative w-7 h-7 rounded-full bg-[#25D366] flex items-center justify-center text-white shrink-0 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_14px_rgba(37,211,102,0.5)]">
                <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
              </div>

              {/* Compact Label */}
              <span className="relative z-10 text-[11px] sm:text-xs font-sans font-medium tracking-[0.04em] text-[#FFFCF5]/95 group-hover:text-white whitespace-nowrap">
                WhatsApp Jibu
              </span>

              {/* Kinetic Micro-Arrow */}
              <ArrowUpRight className="relative z-10 w-3.5 h-3.5 text-[#C49A58] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E9E0D2]" />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
