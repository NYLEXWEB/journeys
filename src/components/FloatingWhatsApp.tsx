"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { resolveContactInfo, buildWhatsAppUrl } from "@/lib/businessConfig";

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content?.contactInfo);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const [isNearFormOrFooter, setIsNearFormOrFooter] = useState(false);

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
      const pastHero = window.scrollY > window.innerHeight * 0.8 || onSubpage;
      setIsPastHero(pastHero);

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
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  if (isHiddenRoute) return null;

  const isVisible = isPastHero && !isModalOpen && !isNearFormOrFooter;

  return (
    <aside
      aria-label="WhatsApp Enquiry"
      className={`fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 transition-all duration-500 ease-out ${
        isVisible
          ? "opacity-100 pointer-events-auto translate-y-0"
          : "opacity-0 pointer-events-none translate-y-6"
      }`}
    >
      <a
        href={buildWhatsAppUrl(contact)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Jibu Thomas"
        className="group flex items-center p-1.5 sm:px-3.5 sm:py-2 rounded-full bg-[#183D2B]/95 hover:bg-[#183D2B] text-white backdrop-blur-md border border-[#E9E0D2]/30 shadow-lg transition-colors duration-200"
      >
        <div className="w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-[#25D366] flex items-center justify-center text-white shrink-0">
          <WhatsAppIcon className="w-4 h-4 fill-current" />
        </div>
        <span className="hidden sm:inline text-xs font-sans font-medium text-white/95 pl-2.5 pr-1">
          WhatsApp Jibu
        </span>
      </a>
    </aside>
  );
}
