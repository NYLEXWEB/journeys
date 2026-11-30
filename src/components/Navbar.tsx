"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, ChevronDown, ShieldCheck, FileText } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { resolveContactInfo, buildWhatsAppUrl } from "@/lib/businessConfig";

interface SubItem {
  name: string;
  href: string;
}

interface NavItem {
  id: string;
  name: string;
  fullName: string;
  href: string;
  matchPaths: string[];
  groups?: {
    groupTitle?: string;
    items: SubItem[];
  }[];
  items?: SubItem[];
  mobileHighlights: SubItem[];
}

export const SITE_STRUCTURE: NavItem[] = [
  {
    id: "kerala",
    name: "Kerala",
    fullName: "Explore Kerala & South India",
    href: "/destinations",
    matchPaths: ["/destinations"],
    mobileHighlights: [
      { name: "Fort Kochi · Heritage Port", href: "/destinations/fort-kochi" },
      { name: "Munnar · Misty Tea Highlands", href: "/destinations/munnar" },
      { name: "Alleppey & Kumarakom · Backwaters", href: "/destinations/alleppey" },
      { name: "Thekkady · Spice Forests & Wildlife", href: "/destinations/thekkady" },
      { name: "Wayanad · Rainforests & Hills", href: "/destinations/wayanad" },
      { name: "Explore All Destinations →", href: "/destinations" },
    ],
    groups: [
      {
        groupTitle: "Kerala Regions",
        items: [
          { name: "Kochi / Fort Kochi", href: "/destinations/fort-kochi" },
          { name: "Munnar", href: "/destinations/munnar" },
          { name: "Thekkady", href: "/destinations/thekkady" },
          { name: "Alleppey", href: "/destinations/alleppey" },
          { name: "Kumarakom", href: "/destinations/kumarakom" },
          { name: "Wayanad", href: "/destinations/wayanad" },
          { name: "Varkala", href: "/destinations/varkala" },
          { name: "Kozhikode & Malabar", href: "/destinations" },
        ],
      },
      {
        groupTitle: "Plan Your Route",
        items: [
          { name: "All Destinations", href: "/destinations" },
          { name: "When to Visit Kerala", href: "/journal" },
          { name: "How Long to Spend", href: "/journal" },
          { name: "Ways to Travel & Stays", href: "/#services" },
          { name: "South India Extensions", href: "/destinations" },
        ],
      },
    ],
  },
  {
    id: "journeys",
    name: "Journeys",
    fullName: "Journeys, Never Packages",
    href: "/journeys",
    matchPaths: ["/journeys"],
    mobileHighlights: [
      { name: "Kerala Discovery Journeys", href: "/journeys/kerala-discovery" },
      { name: "Romantic Kerala Escapes", href: "/journeys/romantic-escapes" },
      { name: "Family Holiday Journeys", href: "/journeys/family-holidays" },
      { name: "Highland Nature & Wildlife", href: "/journeys/nature-wildlife-circuit" },
      { name: "Explore All Journeys →", href: "/journeys" },
    ],
    groups: [
      {
        groupTitle: "Journey Ideas",
        items: [
          { name: "Kerala Discovery", href: "/journeys/kerala-discovery" },
          { name: "Romantic Kerala", href: "/journeys/romantic-escapes" },
          { name: "Family Holiday", href: "/journeys/family-holidays" },
          { name: "Highland Nature & Wildlife", href: "/journeys/nature-wildlife-circuit" },
          { name: "South India Grand Heritage", href: "/journeys/south-india-heritage" },
        ],
      },
      {
        groupTitle: "Tailored Styles",
        items: [
          { name: "All Journey Ideas", href: "/journeys" },
          { name: "Couples & Slow Travel", href: "/journeys/romantic-escapes" },
          { name: "Multi-Generational Families", href: "/journeys/family-holidays" },
          { name: "Tailor from a Blank Canvas", href: "/plan-your-journey" },
        ],
      },
    ],
  },
  {
    id: "experiences",
    name: "Experiences",
    fullName: "Authentic Local Experiences",
    href: "/experiences",
    matchPaths: ["/experiences"],
    mobileHighlights: [
      { name: "Backwater & Houseboat Experiences", href: "/experiences/backwaters" },
      { name: "Hill Stations & Plantation Trails", href: "/experiences/hill-stations" },
      { name: "Nature & Wildlife Experiences", href: "/experiences/nature-wildlife" },
      { name: "Culture & Living Heritage", href: "/experiences/culture-heritage" },
      { name: "Explore All Experiences →", href: "/experiences" },
    ],
    items: [
      { name: "Backwaters & Houseboats", href: "/experiences/backwaters" },
      { name: "Hill Stations & Plantations", href: "/experiences/hill-stations" },
      { name: "Nature & Wildlife", href: "/experiences/nature-wildlife" },
      { name: "Culture & Living Heritage", href: "/experiences/culture-heritage" },
      { name: "Beaches & Coastal Hideaways", href: "/experiences/coastal-escapes" },
      { name: "Culinary & Food Trails", href: "/experiences/culinary-tours" },
      { name: "Village & Community Life", href: "/experiences/village-encounters" },
    ],
  },
  {
    id: "about",
    name: "About",
    fullName: "About Journeys by Jibu Thomas",
    href: "/about",
    matchPaths: ["/about"],
    mobileHighlights: [
      { name: "Meet Founder Jibu Thomas", href: "/about#jibu" },
      { name: "Our Founding Story", href: "/about#story" },
      { name: "Our Travel Philosophy", href: "/about#philosophy" },
      { name: "Why Travel With Us", href: "/about#why-us" },
      { name: "Read Our Story →", href: "/about" },
    ],
    items: [
      { name: "Meet Jibu Thomas", href: "/about#jibu" },
      { name: "Our Story", href: "/about#story" },
      { name: "Our Travel Philosophy", href: "/about#philosophy" },
      { name: "Why Travel With Us", href: "/about#why-us" },
      { name: "How We Plan Your Journey", href: "/plan-your-journey" },
    ],
  },
  {
    id: "journal",
    name: "Travel Guide",
    fullName: "Travel Guide & Stories",
    href: "/journal",
    matchPaths: ["/journal", "/blog", "/travel-guide"],
    mobileHighlights: [
      { name: "Seasonal Travel Guidance", href: "/journal" },
      { name: "Destination Guides", href: "/blog" },
      { name: "Frequently Asked Questions", href: "/#faq" },
      { name: "Explore Travel Guide →", href: "/journal" },
    ],
    items: [
      { name: "Travel Guide & Field Notes", href: "/journal" },
      { name: "All Travel Stories", href: "/blog" },
      { name: "Munnar Highlands Guide", href: "/blog/munnar-guide" },
      { name: "Kerala Pacing & Planning", href: "/blog/travel-tips" },
      { name: "Frequently Asked Questions", href: "/#faq" },
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHomepage = pathname === "/";
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content?.contactInfo);

  const [isDocked, setIsDocked] = useState(!isHomepage);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isDockedRef = useRef(!isHomepage);

  // Dismiss menus on route navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Dismiss menus on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Hide floating navbar capsule cleanly if another page modal is open
  useEffect(() => {
    const checkModal = () => {
      const locked =
        document.body.classList.contains("modal-open") ||
        document.documentElement.classList.contains("modal-open");
      setIsModalOpen(locked);
    };

    checkModal();
    const observer = new MutationObserver(checkModal);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  // Lock background page scroll completely (both html & body) when mobile drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Reliable GPU scroll docking for Homepage hero bottom capsule -> top full bar
  useEffect(() => {
    let lastY: number | null = null;

    const updatePosition = () => {
      if (isMobileMenuOpen) return;
      const header = headerRef.current;
      if (!header) return;

      const dockTop = window.innerWidth < 640 ? 10 : 16;

      if (!isHomepage || window.scrollY >= window.innerHeight * 0.85) {
        if (!isDockedRef.current) {
          isDockedRef.current = true;
          setIsDocked(true);
        }
        if (lastY !== dockTop) {
          lastY = dockTop;
          header.style.transform = `translate3d(-50%, ${dockTop}px, 0)`;
        }
        return;
      }

      const anchor = document.getElementById("hero-navbar-anchor");
      if (!anchor) {
        if (!isDockedRef.current) {
          isDockedRef.current = true;
          setIsDocked(true);
        }
        if (lastY !== dockTop) {
          lastY = dockTop;
          header.style.transform = `translate3d(-50%, ${dockTop}px, 0)`;
        }
        return;
      }

      const rectTop = anchor.getBoundingClientRect().top;
      const targetY = Math.max(dockTop, rectTop);
      const shouldDock = targetY <= dockTop + 0.5;

      if (shouldDock !== isDockedRef.current) {
        isDockedRef.current = shouldDock;
        setIsDocked(shouldDock);
      }

      if (lastY !== targetY) {
        lastY = targetY;
        header.style.transform = `translate3d(-50%, ${targetY}px, 0)`;
      }
    };

    const initRaf = window.requestAnimationFrame(updatePosition);

    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition, { passive: true });
    window.addEventListener("orientationchange", updatePosition, { passive: true });
    window.visualViewport?.addEventListener("resize", updatePosition, { passive: true });

    return () => {
      window.cancelAnimationFrame(initRaf);
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("orientationchange", updatePosition);
      window.visualViewport?.removeEventListener("resize", updatePosition);
    };
  }, [isHomepage, isMobileMenuOpen]);

  const handleMouseEnter = (id: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(id);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 160);
  };

  const isNavItemActive = (item: NavItem) =>
    item.matchPaths.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  return (
    <>
      <header
        ref={headerRef}
        style={{
          top: "0px",
          transform: isHomepage ? "translate3d(-50%, calc(100dvh - 82px), 0)" : "translate3d(-50%, 16px, 0)",
          willChange: "transform",
        }}
        className={`fixed z-50 left-1/2 pointer-events-none transition-opacity duration-200 ${
          isModalOpen || isMobileMenuOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div
          className={`pointer-events-auto flex items-center justify-between rounded-full transition-[background-color,border-color,color] duration-200 ease-out ${
            isDocked
              ? "w-[calc(100vw-16px)] sm:w-[calc(100vw-24px)] max-w-[1600px] bg-[#FFFCF5]/98 sm:bg-[#FFFCF5]/96 sm:backdrop-blur-md border border-[#E9E0D2] shadow-[0_8px_28px_rgba(24,61,43,0.08)] text-[#242424] px-2.5 sm:px-6 py-1.5 sm:py-2 h-[50px] sm:h-[58px]"
              : "w-[calc(100vw-16px)] sm:w-auto max-w-[900px] bg-[#0E1E16]/92 sm:bg-black/75 sm:backdrop-blur-md border border-white/20 shadow-[0_12px_32px_rgba(0,0,0,0.45)] text-white px-2.5 sm:px-4 py-1.5 sm:py-2 gap-1.5 sm:gap-3 h-[50px] sm:h-[54px]"
          }`}
        >
          {/* Official JBJT Logo */}
          <Link
            href="/"
            aria-label="Journeys by Jibu Thomas — Home"
            className="flex items-center shrink-0 pl-0.5 sm:pl-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5E35] rounded-full"
          >
            <div
              className={`relative transition-[width,height] duration-200 ${
                !isDocked
                  ? "h-7 sm:h-7 w-24 sm:w-28"
                  : "h-7 sm:h-9 md:h-10 w-24 min-[400px]:w-28 sm:w-36 md:w-40"
              }`}
            >
              <Image
                src="/images/logo.webp"
                alt="Journeys by Jibu Thomas"
                fill
                priority
                sizes="(max-width: 768px) 120px, 180px"
                className={`object-contain object-left transition-[filter] duration-200 ${
                  !isDocked ? "brightness-0 invert" : ""
                }`}
              />
            </div>
          </Link>

          {/* Desktop Navigation: Kerala | Journeys | Experiences | About | Travel Guide */}
          {!isDocked ? (
            <nav aria-label="Primary Highlights" className="hidden md:flex items-center gap-1">
              <div className="h-3.5 w-px bg-white/20 mx-1" />
              {SITE_STRUCTURE.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="text-xs font-medium tracking-wide px-2.5 py-1.5 rounded-full text-white/90 hover:text-white hover:bg-white/15 transition-colors whitespace-nowrap"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          ) : (
            <nav aria-label="Main Navigation" className="hidden lg:flex items-center space-x-1 xl:space-x-2 relative">
              {SITE_STRUCTURE.map((item) => {
                const isOpen = activeDropdown === item.id;
                const isActive = isNavItemActive(item);
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.id)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onFocus={() => handleMouseEnter(item.id)}
                      className={`font-sans transition-colors duration-200 py-1.5 px-3.5 rounded-full text-[13px] tracking-wide whitespace-nowrap block ${
                        isActive
                          ? "bg-[#183D2B] text-[#FFFCF5] font-medium"
                          : isOpen
                          ? "bg-[#183D2B]/10 text-[#183D2B] font-medium"
                          : "text-[#242424] hover:text-[#183D2B] hover:bg-[#183D2B]/5 font-normal"
                      }`}
                    >
                      <span>{item.name}</span>
                    </Link>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.16 }}
                          className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-[#FFFCF5] rounded-2xl border border-[#E9E0D2] shadow-xl p-6 text-[#242424] z-50 ${
                            item.groups ? "w-[560px]" : "w-[300px]"
                          }`}
                        >
                          {item.groups ? (
                            <div className="grid grid-cols-2 gap-6">
                              {item.groups.map((grp, gIdx) => (
                                <div key={gIdx} className="space-y-2">
                                  <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8B5E35] border-b border-[#E9E0D2] pb-1 block">
                                    {grp.groupTitle}
                                  </span>
                                  <ul className="space-y-1">
                                    {grp.items.map((sub) => (
                                      <li key={sub.name}>
                                        <Link
                                          href={sub.href}
                                          onClick={() => setActiveDropdown(null)}
                                          className="text-xs text-[#242424]/85 hover:text-[#183D2B] hover:font-medium flex items-center justify-between py-1 transition-colors group"
                                        >
                                          <span>{sub.name}</span>
                                          <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#8B5E35] transition-opacity" />
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8B5E35] border-b border-[#E9E0D2] pb-1 block">
                                {item.fullName}
                              </span>
                              <ul className="space-y-1">
                                {item.items?.map((sub) => (
                                  <li key={sub.name}>
                                    <Link
                                      href={sub.href}
                                      onClick={() => setActiveDropdown(null)}
                                      className="text-xs text-[#242424]/85 hover:text-[#183D2B] hover:font-medium flex items-center justify-between py-1 transition-colors group"
                                    >
                                      <span>{sub.name}</span>
                                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#8B5E35] transition-opacity" />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <div className="mt-4 pt-3 border-t border-[#E9E0D2] flex items-center justify-between">
                            <Link
                              href={item.href}
                              onClick={() => setActiveDropdown(null)}
                              className="text-[11px] uppercase tracking-wider text-[#183D2B] font-semibold hover:text-[#8B5E35] flex items-center gap-1"
                            >
                              <span>Explore All</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>
          )}

          {/* Primary Action & Policy Icons & Mobile Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {isDocked && (
              <div className="hidden xl:flex items-center gap-1 mr-0.5">
                <Link
                  href="/privacy-policy"
                  title="Privacy Policy"
                  aria-label="Privacy Policy"
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    pathname === "/privacy-policy"
                      ? "bg-[#183D2B] text-[#FFFCF5]"
                      : "text-[#183D2B]/70 hover:text-[#183D2B] hover:bg-[#183D2B]/10"
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                </Link>
                <Link
                  href="/terms-and-conditions"
                  title="Terms & Policies"
                  aria-label="Terms & Conditions"
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    pathname === "/terms-and-conditions"
                      ? "bg-[#183D2B] text-[#FFFCF5]"
                      : "text-[#183D2B]/70 hover:text-[#183D2B] hover:bg-[#183D2B]/10"
                  }`}
                >
                  <FileText className="w-4 h-4" />
                </Link>
              </div>
            )}

            <Link
              prefetch={true}
              href="/plan-your-journey"
              className={`inline-flex items-center gap-1 sm:gap-1.5 transition-all duration-300 uppercase tracking-wider sm:tracking-widest font-semibold whitespace-nowrap px-2.5 min-[390px]:px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[9px] min-[390px]:text-[10px] sm:text-xs ${
                isDocked
                  ? pathname === "/plan-your-journey"
                    ? "bg-[#8B5E35] text-[#FFFCF5]"
                    : "bg-[#183D2B] text-[#FFFCF5] hover:bg-[#8B5E35]"
                  : "bg-white text-[#183D2B] hover:bg-[#E9E0D2]"
              }`}
            >
              <span>Plan Your Journey</span>
              <ArrowUpRight className="w-3 h-3 hidden min-[400px]:inline" />
            </Link>

            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isMobileMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
              className={`lg:hidden min-w-[38px] min-h-[38px] p-2 rounded-full transition-colors flex items-center justify-center cursor-pointer ${
                isDocked
                  ? "text-[#183D2B] bg-[#E9E0D2]/50 hover:bg-[#E9E0D2]"
                  : "text-white bg-white/15 hover:bg-white/25"
              }`}
            >
              {isMobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-[#183D2B] text-[#FFFCF5] flex flex-col justify-between p-6 sm:p-10 pt-6 sm:pt-10 lg:hidden overflow-y-auto overscroll-contain h-[100dvh]"
          >
            <div className="space-y-3 max-w-lg mx-auto w-full pb-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-2">
                <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#E9E0D2]">
                  Journeys by Jibu Thomas
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#E9E0D2] bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full cursor-pointer min-h-[36px]"
                  aria-label="Close navigation menu"
                >
                  <span>Close</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {SITE_STRUCTURE.map((item) => {
                const isExpanded = expandedMobileItem === item.id;
                const isActive = isNavItemActive(item);
                return (
                  <div key={item.id} className="border-b border-white/10 pb-2.5">
                    <div className="flex items-center justify-between min-h-[48px]">
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`font-sans font-light text-2xl transition-colors py-1 flex-1 tracking-tight ${
                          isActive ? "text-[#E9E0D2] font-normal" : "text-[#FFFCF5] hover:text-[#E9E0D2]"
                        }`}
                      >
                        {item.name}
                      </Link>

                      <button
                        type="button"
                        onClick={() => setExpandedMobileItem(isExpanded ? null : item.id)}
                        aria-expanded={isExpanded}
                        aria-label={`Expand ${item.name} links`}
                        className="w-11 h-11 rounded-full flex items-center justify-center text-[#E9E0D2] bg-white/5 hover:bg-white/15 transition-colors cursor-pointer shrink-0"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="pt-2 pl-3 space-y-1.5 overflow-hidden"
                        >
                          {item.mobileHighlights.map((sub, sIdx) => {
                            const isActionLink = sub.name.includes("→");
                            return (
                              <Link
                                key={sIdx}
                                href={sub.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`block py-2 text-xs transition-colors ${
                                  isActionLink
                                    ? "text-[#E9E0D2] font-semibold uppercase tracking-wider pt-1 hover:text-white"
                                    : "text-white/80 hover:text-white"
                                }`}
                              >
                                {!isActionLink && <span className="text-[#8B5E35] mr-2">&bull;</span>}
                                <span>{sub.name}</span>
                              </Link>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="max-w-lg mx-auto w-full pt-4 space-y-4 pb-6 border-t border-white/10">
              <Link
                prefetch={true}
                href="/plan-your-journey"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3.5 rounded-full bg-[#8B5E35] hover:bg-[#A26D3F] text-[#FFFCF5] text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>Plan Your Journey</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <div className="flex flex-col items-center gap-3 text-xs text-[#E9E0D2]/85">
                <a
                  href={buildWhatsAppUrl(contact, "Hello Jibu, I would like to plan a private journey to Kerala.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors py-1"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                  <span>Message Jibu on WhatsApp (Secondary Option)</span>
                </a>

                <div className="flex items-center justify-center gap-4 pt-1 border-t border-white/10 w-full text-[11px] text-[#E9E0D2]/75">
                  <Link
                    href="/privacy-policy"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors py-1"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C49A58]" />
                    <span>Privacy Policy</span>
                  </Link>
                  <Link
                    href="/terms-and-conditions"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors py-1"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#C49A58]" />
                    <span>Terms &amp; Policies</span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
