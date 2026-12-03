"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { MediaUploaderWithPreview } from "@/components/admin/MediaUploaderWithPreview";
import { GoogleOfficialIcon } from "@/components/GoogleOfficialIcon";
import {
  Lock,
  User,
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Edit2,
  Check,
  AlertCircle,
  Save,
  Compass,
  MapPin,
  Waves,
  Star,
  Phone,
  LayoutTemplate,
  X,
  Share2,
  Inbox,
  MessageSquare,
  RefreshCw,
  BookOpen,
  FileText,
  Eye,
  EyeOff,
  KeyRound,
  UserCheck,
  Bed,
  Sparkles,
  ShieldCheck,
  Heart,
  HelpCircle,
  LayoutDashboard,
  ChevronDown,
  Video,
  Film,
  ArrowUpRight,
  GripVertical,
  ArrowUp,
  ArrowDown,
  Loader2,
  Search,
} from "lucide-react";
import StorageMonitor from "@/components/admin/StorageMonitor";
import PoliciesManager from "@/components/admin/PoliciesManager";
import SecuritySettings from "@/components/admin/SecuritySettings";

type ActiveTab =
  | "dashboard"
  | "hero"
  | "about"
  | "destinations"
  | "experiences"
  | "journeys"
  | "services"
  | "stays"
  | "journal"
  | "reviews"
  | "faq"
  | "enquiries"
  | "policies"
  | "security"
  | "contact"
  | "footer";

const DIRTY_SECTION_NAMES: Record<string, string> = {
  "hero-copy": "Home Banner Text",
  about: "About & Media",
  contact: "Contact Info",
  footer: "Footer & Links",
};

const MODAL_SECTION_LABELS: Record<string, string> = {
  destination: "Destination",
  experience: "Experience",
  journey: "Signature Journey",
  service: "Travel Style / Service",
  stay: "Handpicked Stay",
  review: "Guest Review",
  hero: "Home Banner Slide",
  journal: "Travel Story",
  about: "About Section",
  faq: "Question (FAQ)",
  social: "Social Channel Card",
};

function FieldLimitMeta({
  value,
  max,
  hint,
}: {
  value?: string | null;
  max: number;
  hint?: string;
}) {
  const len = typeof value === "string" ? value.length : 0;
  const nearLimit = len >= Math.floor(max * 0.85);
  return (
    <div className="mt-1 flex items-center justify-between gap-2 text-[10.5px]">
      <span className="text-[#242424]/55 font-light truncate">{hint || ""}</span>
      <span
        className={`tabular-nums shrink-0 font-medium ${
          nearLimit ? "text-amber-700" : "text-[#8B5E35]/80"
        }`}
      >
        {len} / {max} letters
      </span>
    </div>
  );
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<ActiveTab>("dashboard");
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [listSearch, setListSearch] = useState("");
  const [googleProfileInput, setGoogleProfileInput] = useState("");
  const [tripAdvisorInput, setTripAdvisorInput] = useState("");
  const [content, setContent] = useState<any>(null);
  const [isLoadingContent, setIsLoadingContent] = useState(false);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [aboutStoryImage, setAboutStoryImage] = useState<string>("");
  const [aboutJibuImage, setAboutJibuImage] = useState<string>("");
  const [curtainVideo1, setCurtainVideo1] = useState<string>("");
  const [curtainVideo2, setCurtainVideo2] = useState<string>("");
  const [curtainImage, setCurtainImage] = useState<string>("");
  const [curtain1Mode, setCurtain1Mode] = useState<"video" | "image">("video");
  const [curtain2Mode, setCurtain2Mode] = useState<"video" | "image">("image");
  const [curtain3Mode, setCurtain3Mode] = useState<"video" | "image">("video");

  // Guest Enquiries state
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [isLoadingEnquiries, setIsLoadingEnquiries] = useState(false);
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState("all");

  // Notification Toast & Save Loading states
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [savingAction, setSavingAction] = useState<string | null>(null);

  const selectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    setListSearch("");
    setIsMobileNavOpen(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Default social cards template (used when CMS has not saved custom social cards yet)
  const DEFAULT_SOCIAL_CARDS = [
    {
      id: "instagram",
      platform: "Instagram",
      handle: "@journeysbyjibu",
      caption: "Visual dispatches from misty tea ridges, quiet canals, and coastal hideaways.",
      cta: "Follow Stories",
      iconKey: "instagram",
      url: siteConfig.social.instagramUrl || "",
      active: true,
    },
    {
      id: "facebook",
      platform: "Facebook",
      handle: "Journeys by Jibu Thomas",
      caption: "Guest travel reflections, seasonal route highlights, and regional updates.",
      cta: "Visit Page",
      iconKey: "facebook",
      url: siteConfig.social.facebookUrl || "",
      active: true,
    },
    {
      id: "youtube",
      platform: "YouTube",
      handle: "Journeys by Jibu",
      caption: "Slow travel films across Kerala's Western Ghats, houseboats, and heritage towns.",
      cta: "Watch Films",
      iconKey: "youtube",
      url: siteConfig.social.youtubeUrl || "",
      active: true,
    },
    {
      id: "x",
      platform: "X",
      handle: "@journeysbyjibu",
      caption: "Monsoon notes, route advisories, and quiet observations from the road.",
      cta: "Follow Updates",
      iconKey: "x",
      url: "",
      active: true,
    },
    {
      id: "threads",
      platform: "Threads",
      handle: "@journeysbyjibu",
      caption: "Daily moments from plantation stays, spice trails, and local kitchens.",
      cta: "Join Thread",
      iconKey: "threads",
      url: "",
      active: true,
    },
  ];

  const getEditableSocialCards = () => {
    const raw = Array.isArray(content?.footerContent?.socialLinks) && content.footerContent.socialLinks.length > 0
      ? content.footerContent.socialLinks
      : DEFAULT_SOCIAL_CARDS;
    return raw.map((card: any, idx: number) => ({
      id: card.id || card._id || `${String(card.platform || "social").toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${idx}`,
      platform: card.platform || "Social",
      handle: card.handle || "",
      caption: card.caption || "",
      cta: card.cta || "Visit Profile",
      iconKey: card.iconKey || String(card.platform || "globe").toLowerCase(),
      url: card.url || "",
      active: card.active !== undefined ? Boolean(card.active) : true,
    }));
  };

  // Unsaved changes tracker across Admin forms
  const [dirtyForms, setDirtyForms] = useState<Record<string, boolean>>({});
  const markFormDirty = useCallback((key: string) => {
    setDirtyForms((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  }, []);
  const markFormSaved = useCallback((key: string) => {
    setDirtyForms((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);
  const hasUnsavedChanges = Object.keys(dirtyForms).length > 0;

  useEffect(() => {
    if (!hasUnsavedChanges) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasUnsavedChanges]);

  // Delete modal state
  const [deleteModal, setDeleteModal] = useState<{
    type: "destination" | "experience" | "journey" | "service" | "stay" | "review" | "journal" | "faq" | "hero" | "social";
    id: string;
    title: string;
  } | null>(null);

  // Drag-and-drop / Reorder state
  const [dragState, setDragState] = useState<{
    section: string;
    fromIdx: number;
    overIdx: number | null;
  } | null>(null);
  const [isReordering, setIsReordering] = useState(false);

  // Modal edit/create forms
  const [editModal, setEditModal] = useState<{
    section: "destination" | "experience" | "journey" | "service" | "stay" | "review" | "hero" | "journal" | "about" | "faq" | "social";
    isNew: boolean;
    data: any;
  } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ message, type });
    toastTimerRef.current = setTimeout(() => setToast(null), 4200);
  };

  const handleUploadImageFile = async (
    e: React.ChangeEvent<HTMLInputElement>,
    onUploaded: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingPhoto(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        onUploaded(data.url);
        showToast("Photo uploaded successfully!");
      } else {
        showToast(data.error || "Failed to upload photo.", "error");
      }
    } catch {
      showToast("Network error uploading photo.", "error");
    } finally {
      setIsUploadingPhoto(false);
      e.target.value = "";
    }
  };

  // Check current session
  const checkAuth = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        if (data.authenticated) {
          setIsAuthenticated(true);
          return;
        }
      }
      setIsAuthenticated(false);
    } catch {
      setIsAuthenticated(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Fetch all content
  const loadContent = useCallback(async () => {
    setIsLoadingContent(true);
    try {
      const res = await fetch("/api/content/all");
      const data = await res.json();
      setContent(data);
      if (data?.about?.storyImage) setAboutStoryImage(data.about.storyImage);
      if (data?.about?.jibuImage) setAboutJibuImage(data.about.jibuImage);
      const isVid = (u?: string) =>
        Boolean(u && (/\.(mp4|webm|mov|m4v)(\?|$)/i.test(u) || (u.includes("/video/") && !/\.(webp|jpg|jpeg|png|avif)(\?|$)/i.test(u))));
      if (data?.about?.curtainVideo1) {
        setCurtainVideo1(data.about.curtainVideo1);
        setCurtain1Mode(isVid(data.about.curtainVideo1) ? "video" : "image");
      }
      if (data?.about?.curtainVideo2) {
        setCurtainVideo2(data.about.curtainVideo2);
        setCurtain3Mode(isVid(data.about.curtainVideo2) ? "video" : "image");
      }
      if (data?.about?.curtainImage) {
        setCurtainImage(data.about.curtainImage);
        setCurtain2Mode(isVid(data.about.curtainImage) ? "video" : "image");
      }
      setGoogleProfileInput(data?.contactInfo?.googleBusinessProfileUrl || siteConfig.reviewProfiles.googleBusinessProfileUrl || "");
      setTripAdvisorInput(data?.contactInfo?.tripAdvisorUrl || siteConfig.reviewProfiles.tripAdvisorUrl || "");
    } catch {
      showToast("Could not load website details right now. Please try again.", "error");
    } finally {
      setIsLoadingContent(false);
    }
  }, []);

  // Fetch enquiries
  const loadEnquiries = useCallback(async (status = "all") => {
    setIsLoadingEnquiries(true);
    try {
      const res = await fetch(`/api/enquiries?status=${status}`);
      if (res.ok) {
        const data = await res.json();
        setEnquiries(data.enquiries || []);
      } else {
        showToast("Could not load guest enquiries.", "error");
      }
    } catch {
      showToast("Connection issue while loading enquiries. Please try again.", "error");
    } finally {
      setIsLoadingEnquiries(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadContent();
      loadEnquiries();
    }
  }, [isAuthenticated, loadContent, loadEnquiries]);

  // Update Enquiry Status
  const handleUpdateEnquiryStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        showToast(`Enquiry updated to ${newStatus}.`);
        loadEnquiries(enquiryStatusFilter);
      } else {
        showToast("Could not update enquiry status.", "error");
      }
    } catch {
      showToast("Connection issue while updating enquiry.", "error");
    }
  };

  // Delete Enquiry
  const handleDeleteEnquiry = async (id: string) => {
    if (!confirm("Remove this guest enquiry permanently?")) return;
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        showToast("Enquiry removed.");
        loadEnquiries(enquiryStatusFilter);
      } else {
        showToast("Could not remove enquiry.", "error");
      }
    } catch {
      showToast("Connection issue while removing enquiry.", "error");
    }
  };

  // Login Handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsLoggingIn(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setLoginError(data.error || "Incorrect username or password.");
        return;
      }

      setIsAuthenticated(true);
      showToast("Welcome back, Jibu.");
      loadContent();
    } catch {
      setLoginError("Could not connect right now. Please check your internet and try again.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Logout Handler
  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setIsAuthenticated(false);
      setContent(null);
      showToast("Signed out safely.");
    } catch {
      setIsAuthenticated(false);
    }
  };

  // Generic Save / Update Handler
  const handleSaveEntity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editModal || savingAction === "modal") return;

    const { section, isNew, data } = editModal;

    if (["destination", "experience", "journey", "service", "stay"].includes(section) && !data.image && data.status !== "draft") {
      showToast("Please upload a photo before saving.", "error");
      return;
    }
    if (section === "journal" && !data.image && data.status !== "draft") {
      showToast("Please upload a cover photo or video before saving.", "error");
      return;
    }

    if (section === "social") {
      const currentCards = getEditableSocialCards();
      const cardPayload = {
        id:
          data.id ||
          String(data.platform || "social")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-") +
            "-" +
            Date.now().toString().slice(-4),
        platform: String(data.platform || "").trim() || "Social",
        handle: String(data.handle || "").trim(),
        caption: String(data.caption || "").trim(),
        cta: String(data.cta || "").trim() || "Visit Profile",
        iconKey: String(data.iconKey || "globe").trim(),
        url: String(data.url || "").trim(),
        active: data.active !== undefined ? Boolean(data.active) : true,
      };
      const nextCards = isNew
        ? [...currentCards, cardPayload]
        : currentCards.map((c: any, idx: number) =>
            idx === data._index || c.id === cardPayload.id ? cardPayload : c
          );

      setSavingAction("modal");
      try {
        const res = await fetch("/api/content/footer", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            brandName: content?.footerContent?.brandName || siteConfig.brand.name,
            tagline: content?.footerContent?.tagline || siteConfig.brand.tagline,
            atelierDescription: content?.footerContent?.atelierDescription || siteConfig.brand.description,
            copyrightText: content?.footerContent?.copyrightText || "© 2026 Journeys by Jibu Thomas. All rights reserved.",
            socialLinks: nextCards,
          }),
        });
        const result = await res.json();
        if (!res.ok) {
          showToast(result.error || "Failed to save social card.", "error");
          return;
        }
        showToast("Social card saved successfully!");
        setEditModal(null);
        loadContent();
      } catch {
        showToast("Network error while saving social card.", "error");
      } finally {
        setSavingAction(null);
      }
      return;
    }

    let url = "";
    let method = isNew ? "POST" : "PUT";

    if (section === "destination") {
      url = isNew ? "/api/content/destinations" : `/api/content/destinations/${data.id}`;
    } else if (section === "experience") {
      url = isNew ? "/api/content/experiences" : `/api/content/experiences/${data.id}`;
    } else if (section === "journey") {
      url = isNew ? "/api/content/journeys" : `/api/content/journeys/${data.id}`;
    } else if (section === "service") {
      url = isNew ? "/api/content/services" : `/api/content/services/${data.id || data._id}`;
    } else if (section === "stay") {
      url = isNew ? "/api/content/stays" : `/api/content/stays/${data.id}`;
    } else if (section === "review") {
      url = isNew ? "/api/content/reviews" : `/api/content/reviews/${data._id || data.id}`;
    } else if (section === "journal") {
      url = isNew ? "/api/content/journal" : `/api/content/journal/${data.id || data._id}`;
    } else if (section === "faq") {
      url = isNew ? "/api/content/faq" : `/api/content/faq/${data.id || data._id}`;
    } else if (section === "about") {
      url = "/api/content/about";
      method = "PUT";
    } else if (section === "hero") {
      url = "/api/content/hero";
      method = isNew ? "POST" : "PUT";
    }

    setSavingAction("modal");
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        showToast(result.error || "Could not save right now. Please check your entries.", "error");
        return;
      }

      const prettyName = MODAL_SECTION_LABELS[section] || "Item";
      showToast(`${prettyName} saved and updated on your website!`);
      setEditModal(null);
      loadContent();
    } catch {
      showToast("Connection issue while saving. Please check your internet.", "error");
    } finally {
      setSavingAction(null);
    }
  };

  // Toggle Draft / Published status directly from list cards
  const handleTogglePublishStatus = async (section: string, item: any) => {
    const nextStatus = item.status === "draft" ? "published" : "draft";
    let url = "";
    if (section === "destination") url = `/api/content/destinations/${item.id}`;
    if (section === "experience") url = `/api/content/experiences/${item.id}`;
    if (section === "journey") url = `/api/content/journeys/${item.id}`;
    if (section === "stay") url = `/api/content/stays/${item.id}`;
    if (section === "journal") url = `/api/content/journal/${item.id || item._id}`;
    if (section === "review") url = `/api/content/reviews/${item._id || item.id}`;
    if (section === "faq") url = `/api/content/faq/${item.id || item._id}`;
    if (!url) return;

    try {
      const res = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...item, status: nextStatus }),
      });
      if (!res.ok) {
        showToast("Could not update visibility.", "error");
        return;
      }
      showToast(nextStatus === "published" ? "Now visible on your website!" : "Hidden as a draft.");
      loadContent();
    } catch {
      showToast("Connection issue while updating visibility.", "error");
    }
  };

  // Unified Drag-and-Drop / Arrow Reorder Handler
  const getReorderId = (section: string, item: any): string => {
    if (section === "heroSlides") return String(item.slideId);
    if (section === "reviews") return String(item._id || item.id);
    return String(item.id || item._id);
  };

  const handleReorder = async (section: string, fromIdx: number, toIdx: number) => {
    const currentList: any[] = Array.isArray(content?.[section]) ? content[section] : [];
    if (
      fromIdx === toIdx ||
      fromIdx < 0 ||
      toIdx < 0 ||
      fromIdx >= currentList.length ||
      toIdx >= currentList.length
    ) {
      return;
    }

    const previousList = [...currentList];
    const nextList = [...currentList];
    const [moved] = nextList.splice(fromIdx, 1);
    nextList.splice(toIdx, 0, moved);
    const reindexed = nextList.map((it, i) => ({ ...it, order: i + 1 }));

    // Optimistic update
    setContent((prev: any) => ({ ...prev, [section]: reindexed }));
    setIsReordering(true);

    try {
      const orderedIds = reindexed.map((it) => getReorderId(section, it));
      const res = await fetch("/api/content/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section, orderedIds }),
      });
      if (!res.ok) {
        setContent((prev: any) => ({ ...prev, [section]: previousList }));
        showToast("Could not save the new order.", "error");
        return;
      }
      showToast("Display order saved!");
    } catch {
      setContent((prev: any) => ({ ...prev, [section]: previousList }));
      showToast("Connection issue while updating order.", "error");
    } finally {
      setIsReordering(false);
    }
  };

  const getDragProps = (section: string, idx: number) => ({
    draggable: true,
    onDragStart: (e: React.DragEvent) => {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", String(idx));
      setDragState({ section, fromIdx: idx, overIdx: idx });
    },
    onDragOver: (e: React.DragEvent) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      if (dragState && dragState.section === section && dragState.overIdx !== idx) {
        setDragState({ ...dragState, overIdx: idx });
      }
    },
    onDrop: (e: React.DragEvent) => {
      e.preventDefault();
      if (dragState && dragState.section === section && dragState.fromIdx !== idx) {
        handleReorder(section, dragState.fromIdx, idx);
      }
      setDragState(null);
    },
    onDragEnd: () => setDragState(null),
  });

  const getDragHighlightClass = (section: string, idx: number) => {
    if (!dragState || dragState.section !== section) return "";
    if (dragState.fromIdx === idx) return "opacity-60 scale-[0.99]";
    if (dragState.overIdx === idx) return "ring-2 ring-[#8B5E35] border-[#8B5E35] bg-[#8B5E35]/5";
    return "";
  };

  const renderReorderControls = (section: string, idx: number, total: number) => (
    <div className="inline-flex items-center gap-1 rounded-lg border border-[#E9E0D2] bg-white px-1.5 py-0.5 shadow-2xs">
      <span
        className="inline-flex items-center gap-0.5 text-[10px] font-mono text-[#8B5E35] cursor-grab active:cursor-grabbing px-0.5"
        title="Drag card to reorder"
      >
        <GripVertical className="w-3.5 h-3.5" />
        <span>#{idx + 1}</span>
      </span>
      <button
        type="button"
        disabled={idx === 0 || isReordering}
        onClick={(e) => {
          e.stopPropagation();
          handleReorder(section, idx, idx - 1);
        }}
        className="p-0.5 rounded text-[#183D2B] hover:bg-[#183D2B]/10 disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
        title="Move Up"
      >
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        disabled={idx === total - 1 || isReordering}
        onClick={(e) => {
          e.stopPropagation();
          handleReorder(section, idx, idx + 1);
        }}
        className="p-0.5 rounded text-[#183D2B] hover:bg-[#183D2B]/10 disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
        title="Move Down"
      >
        <ArrowDown className="w-3.5 h-3.5" />
      </button>
    </div>
  );

  const handleUpdateSocialCards = async (nextCards: any[], successMsg = "Social cards updated!") => {
    setSavingAction("social-cards");
    try {
      const res = await fetch("/api/content/footer", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandName: content?.footerContent?.brandName || siteConfig.brand.name,
          tagline: content?.footerContent?.tagline || siteConfig.brand.tagline,
          atelierDescription: content?.footerContent?.atelierDescription || siteConfig.brand.description,
          copyrightText: content?.footerContent?.copyrightText || "© 2026 Journeys by Jibu Thomas. All rights reserved.",
          socialLinks: nextCards,
        }),
      });
      if (!res.ok) {
        showToast("Could not update social cards.", "error");
        return;
      }
      showToast(successMsg);
      loadContent();
    } catch {
      showToast("Connection issue while updating social cards.", "error");
    } finally {
      setSavingAction(null);
    }
  };

  // Delete Handler
  const confirmDelete = async () => {
    if (!deleteModal) return;
    const { type, id } = deleteModal;

    if (type === "social") {
      const currentCards = getEditableSocialCards();
      const nextCards = currentCards.filter((c: any) => c.id !== id);
      setDeleteModal(null);
      await handleUpdateSocialCards(nextCards, "Social card deleted.");
      return;
    }

    let url = "";

    if (type === "destination") url = `/api/content/destinations/${id}`;
    if (type === "experience") url = `/api/content/experiences/${id}`;
    if (type === "journey") url = `/api/content/journeys/${id}`;
    if (type === "service") url = `/api/content/services/${id}`;
    if (type === "stay") url = `/api/content/stays/${id}`;
    if (type === "review") url = `/api/content/reviews/${id}`;
    if (type === "journal") url = `/api/content/journal/${id}`;
    if (type === "faq") url = `/api/content/faq/${id}`;
    if (type === "hero") url = `/api/content/hero?slideId=${id}`;

    setSavingAction("delete");
    try {
      const res = await fetch(url, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok) {
        showToast(data.error || "Could not remove this item.", "error");
        return;
      }

      showToast("Removed from your website.");
      setDeleteModal(null);
      loadContent();
    } catch {
      showToast("Connection issue while removing item.", "error");
    } finally {
      setSavingAction(null);
    }
  };

  // Contact Info Save
  const handleSaveContact = async (contactData: any) => {
    setSavingAction("contact");
    try {
      const res = await fetch("/api/content/contact", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData),
      });

      if (!res.ok) {
        showToast("Could not save contact details.", "error");
        return;
      }

      markFormSaved("contact");
      showToast("Contact details saved!");
      loadContent();
    } catch {
      showToast("Connection issue while saving contact details.", "error");
    } finally {
      setSavingAction(null);
    }
  };

  // Footer & Social Save
  const handleSaveFooter = async (footerData: any) => {
    setSavingAction("footer");
    try {
      const res = await fetch("/api/content/footer", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(footerData),
      });

      if (!res.ok) {
        showToast("Could not save footer details.", "error");
        return;
      }

      markFormSaved("footer");
      showToast("Footer details saved!");
      loadContent();
    } catch {
      showToast("Connection issue while saving footer details.", "error");
    } finally {
      setSavingAction(null);
    }
  };

  // Predefined Curated Images for New Content
  const CURATED_IMAGES = [
    { label: "Munnar Highlands Tea Plantation", path: "/images/generated/tea-plantation-approach.webp" },
    { label: "Alleppey Luxury Kettuvallam Houseboat", path: "/images/generated/houseboat-backwaters.webp" },
    { label: "Fort Kochi Colonial Maritime Heritage", path: "/images/generated/fort-kochi-heritage.webp" },
    { label: "Varkala Red Laterite Coastline", path: "/images/generated/coastal-varkala.webp" },
    { label: "Wayanad Cardamom Rainforest & Spices", path: "/images/generated/spice-gardens.webp" },
    { label: "Kumarakom Lakeside Luxury Resort", path: "/images/generated/luxury-resort-stay.webp" },
    { label: "Periyar Wildlife Sanctuary", path: "/images/generated/hero-kerala.webp" },
  ];

  // 1. Loading Initial Authentication Check
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#FFFCF5] flex items-center justify-center p-6 text-[#183D2B]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#183D2B] border-t-transparent animate-spin" />
          <span className="text-xs uppercase tracking-widest font-semibold">Opening Website Manager...</span>
        </div>
      </div>
    );
  }

  // 2. Unauthenticated: Professional Minimal Admin Login
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#FFFCF5] flex flex-col justify-between p-5 sm:p-10 font-sans text-[#242424]">
        {/* Top Header */}
        <div className="flex items-center justify-between max-w-5xl mx-auto w-full gap-3">
          <div className="relative h-9 w-36">
            <Image
              src="/images/logo.webp"
              alt="Journeys by Jibu Thomas"
              fill
              priority
              className="object-contain object-left"
            />
          </div>
          <Link
            href="/"
            className="text-xs uppercase tracking-wider text-[#183D2B] font-semibold hover:text-[#8B5E35] flex items-center gap-1.5 transition-colors"
          >
            <span>Visit Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Login Box */}
        <div className="max-w-md w-full mx-auto my-8 sm:my-12 bg-white rounded-3xl border border-[#E9E0D2] shadow-[0_20px_50px_rgba(24,61,43,0.06)] p-6 sm:p-10">
          <div className="space-y-2 mb-7 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#183D2B]/5 text-[#183D2B] text-[11px] uppercase tracking-wider font-semibold">
              <Lock className="w-3 h-3" />
              <span>Admin Access &bull; Jibu Thomas</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#183D2B]">
              Sign in to Website Manager
            </h1>
            <p className="text-xs text-[#242424]/70 font-light leading-relaxed">
              Update photos, destinations, handpicked stays, stories, guest reviews, and traveller enquiries.
            </p>
          </div>

          {loginError && (
            <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                Username
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full px-4 py-3.5 pl-10 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] focus:ring-1 focus:ring-[#183D2B] outline-none text-sm transition-all"
                />
                <User className="w-4 h-4 text-[#8B5E35] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showLoginPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3.5 pl-10 pr-11 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] focus:ring-1 focus:ring-[#183D2B] outline-none text-sm transition-all"
                />
                <Lock className="w-4 h-4 text-[#8B5E35] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword((prev) => !prev)}
                  aria-label={showLoginPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-xl text-[#242424]/55 hover:text-[#183D2B] hover:bg-[#E9E0D2]/40 transition-colors cursor-pointer"
                >
                  {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-4 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-md hover:shadow-xl active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer mt-6"
            >
              {isLoggingIn ? (
                <>
                  <div className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>
        </div>

        {/* Footer info */}
        <div className="text-center text-[11px] text-[#242424]/50 font-light">
          &copy; 2026 Journeys by Jibu Thomas &bull; Website Content Manager
        </div>
      </div>
    );
  }

  const newEnquiriesCount = enquiries.filter((e) => e.status === "new").length;
  const reviewList = Array.isArray(content?.reviews) ? content.reviews : [];
  const calculatedAvgRating =
    reviewList.length > 0
      ? (
          reviewList.reduce((acc: number, r: any) => acc + (Number(r.rating) || 5), 0) /
          reviewList.length
        ).toFixed(1)
      : null;

  const navItems: {
    id: ActiveTab;
    label: string;
    shortLabel: string;
    icon: any;
    badge?: string;
  }[] = [
    { id: "dashboard", label: "Home Overview", shortLabel: "Overview", icon: LayoutDashboard },
    {
      id: "enquiries",
      label: "Guest Enquiries",
      shortLabel: "Enquiries",
      icon: Inbox,
      badge: newEnquiriesCount > 0 ? `${newEnquiriesCount} New` : String(enquiries.length),
    },
    {
      id: "destinations",
      label: "Destinations",
      shortLabel: "Places",
      icon: MapPin,
      badge: String(content?.destinations?.length || 0),
    },
    {
      id: "experiences",
      label: "Experiences",
      shortLabel: "Experiences",
      icon: Waves,
      badge: String(content?.experiences?.length || 0),
    },
    {
      id: "journeys",
      label: "Signature Journeys",
      shortLabel: "Journeys",
      icon: Compass,
      badge: String(content?.journeys?.length || 0),
    },
    {
      id: "stays",
      label: "Handpicked Stays",
      shortLabel: "Stays",
      icon: Bed,
      badge: String(content?.stays?.length || 0),
    },
    {
      id: "reviews",
      label: "Google Reviews",
      shortLabel: "Reviews",
      icon: Star,
      badge: String(reviewList.length),
    },
    {
      id: "journal",
      label: "Travel Stories",
      shortLabel: "Stories",
      icon: BookOpen,
      badge: String(content?.journal?.length || 0),
    },
    {
      id: "services",
      label: "Ways to Travel",
      shortLabel: "Services",
      icon: Compass,
      badge: String(content?.services?.length || 0),
    },
    { id: "hero", label: "Home Banner", shortLabel: "Banner", icon: LayoutTemplate },
    { id: "about", label: "About & Photos", shortLabel: "About", icon: UserCheck },
    {
      id: "faq",
      label: "Questions (FAQ)",
      shortLabel: "FAQ",
      icon: HelpCircle,
      badge: String(content?.faqs?.length || 0),
    },
    { id: "policies", label: "Legal & Policies", shortLabel: "Policies", icon: ShieldCheck },
    { id: "contact", label: "Contact Info", shortLabel: "Contact", icon: Phone },
    { id: "footer", label: "Footer & Social", shortLabel: "Social", icon: Share2 },
    { id: "security", label: "Login & Security", shortLabel: "Security", icon: KeyRound },
  ];

  const activeNav = navItems.find((t) => t.id === activeTab) || navItems[0];
  const ActiveNavIcon = activeNav.icon;
  const mobileQuickTabs: ActiveTab[] = [
    "dashboard",
    "enquiries",
    "stays",
    "reviews",
    "destinations",
    "journal",
  ];

  // 3. Authenticated: Clean, Mobile-First Website Manager
  return (
    <div className="min-h-screen bg-[#FFFCF5] font-sans text-[#242424] flex flex-col overflow-x-clip">
      {/* Top Safe Toast Notification (Works reliably across mobile & above modals) */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-16 sm:top-5 inset-x-3 sm:inset-x-auto sm:right-6 sm:w-full sm:max-w-sm z-[100] pointer-events-none flex justify-center sm:justify-end"
        >
          <div
            className={`pointer-events-auto w-full p-3.5 sm:p-4 rounded-2xl shadow-2xl text-xs font-medium flex items-start justify-between gap-3 border animate-in fade-in slide-in-from-top-3 duration-200 ${
              toast.type === "success"
                ? "bg-[#183D2B] text-white border-[#C49A58]/60"
                : "bg-red-700 text-white border-red-900"
            }`}
          >
            <div className="flex items-start gap-2.5 min-w-0">
              {toast.type === "success" ? (
                <Check className="w-4 h-4 text-[#E9E0D2] shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-white shrink-0 mt-0.5" />
              )}
              <span className="leading-relaxed break-words">{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="p-1 rounded-lg hover:bg-white/15 text-white/80 hover:text-white shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-[#FFFCF5]/95 backdrop-blur-xl border-b border-[#E9E0D2] px-3.5 sm:px-8 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/admin/jibu" className="flex items-center gap-2 shrink-0">
            <div className="relative h-7 sm:h-8 w-28 sm:w-32">
              <Image
                src="/images/logo.webp"
                alt="Journeys by Jibu Thomas"
                fill
                priority
                className="object-contain object-left"
              />
            </div>
          </Link>
          <span className="hidden sm:inline-block h-4 w-px bg-[#E9E0D2]" />
          <span className="hidden sm:inline-block text-[11px] uppercase tracking-widest font-semibold text-[#8B5E35]">
            Website Manager
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full border border-[#E9E0D2] bg-white hover:bg-[#183D2B] text-[#183D2B] hover:text-white text-xs font-medium transition-all shadow-sm"
          >
            <span>View Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full bg-red-50 hover:bg-red-600 text-red-700 hover:text-white text-xs font-medium transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto px-2.5 sm:px-6 lg:px-8 py-4 sm:py-8 flex flex-col md:flex-row gap-4 sm:gap-7 items-start">
        {/* MOBILE FAST SECTION BAR + 2-COLUMN MENU (Visible on < md) */}
        <div className="md:hidden w-full space-y-2.5">
          <div className="bg-white rounded-2xl border border-[#E9E0D2] p-3 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#183D2B] text-white flex items-center justify-center shrink-0">
                  <ActiveNavIcon className="w-4 h-4 text-[#E9E0D2]" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-wider text-[#8B5E35] font-semibold block">
                    Current Section
                  </span>
                  <span className="text-xs font-bold text-[#183D2B] truncate block">
                    {activeNav.label}
                    {activeNav.badge ? ` (${activeNav.badge})` : ""}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsMobileNavOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E9E0D2] bg-[#FFFCF5] text-xs font-semibold text-[#183D2B] hover:bg-[#183D2B]/5 transition-colors cursor-pointer shrink-0"
              >
                <span>All Sections</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isMobileNavOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {/* 1-Tap Quick-Switch Pills on Mobile */}
            <div className="mt-2.5 pt-2.5 border-t border-[#E9E0D2]/70 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {mobileQuickTabs.map((tId) => {
                const item = navItems.find((n) => n.id === tId);
                if (!item) return null;
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTab(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                      isActive
                        ? "bg-[#183D2B] text-white border-[#183D2B]"
                        : "bg-[#FFFCF5] text-[#183D2B] border-[#E9E0D2]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.shortLabel}</span>
                    {item.id === "enquiries" && newEnquiriesCount > 0 && (
                      <span className="px-1.5 py-0.2 rounded-full bg-amber-400 text-[#183D2B] text-[9.5px] font-bold">
                        {newEnquiriesCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Organized 2-Column Mobile Section Grid Drawer */}
            {isMobileNavOpen && (
              <div className="mt-3 pt-3 border-t border-[#E9E0D2] grid grid-cols-2 gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
                {navItems.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => selectTab(tab.id)}
                      className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left cursor-pointer border ${
                        isActive
                          ? "bg-[#183D2B] text-white border-[#183D2B] shadow-sm"
                          : "bg-[#FFFCF5]/60 text-[#242424]/85 border-[#E9E0D2]/80 hover:border-[#183D2B]"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? "text-[#E9E0D2]" : "text-[#8B5E35]"
                          }`}
                        />
                        <span className="truncate">{tab.shortLabel}</span>
                      </div>
                      {tab.badge && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full shrink-0 ${
                            isActive
                              ? "bg-white/20 text-white"
                              : "bg-[#E9E0D2]/70 text-[#183D2B]"
                          }`}
                        >
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* DESKTOP SIDEBAR (Visible on md+) */}
        <aside className="hidden md:block w-64 bg-white rounded-3xl border border-[#E9E0D2] p-4 shadow-sm shrink-0 md:sticky md:top-24">
          <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8B5E35] px-3 pb-2 block border-b border-[#E9E0D2] mb-3">
            Website Sections
          </span>
          <nav className="flex flex-col space-y-1">
            {navItems.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-semibold tracking-wide transition-all cursor-pointer w-full text-left ${
                    isActive
                      ? "bg-[#183D2B] text-white shadow-md"
                      : "text-[#242424]/80 hover:bg-[#183D2B]/5 hover:text-[#183D2B] bg-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-[#E9E0D2]" : "text-[#8B5E35]"}`} />
                    <span className="truncate">{tab.label}</span>
                  </div>
                  {tab.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full shrink-0 ${
                        isActive ? "bg-white/20 text-white" : "bg-[#F5EFE4] text-[#8B5E35]"
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Content Area */}
        <main
          className="flex-1 w-full min-w-0 bg-white rounded-2xl sm:rounded-3xl border border-[#E9E0D2] p-4 sm:p-6 lg:p-8 shadow-sm min-h-[540px]"
          onInputCapture={(e) => {
            const form = (e.target as HTMLElement)?.closest("form[data-dirty-track]");
            const key = form?.getAttribute("data-dirty-track");
            if (key) markFormDirty(key);
          }}
          onChangeCapture={(e) => {
            const form = (e.target as HTMLElement)?.closest("form[data-dirty-track]");
            const key = form?.getAttribute("data-dirty-track");
            if (key) markFormDirty(key);
          }}
        >
          {hasUnsavedChanges && (
            <div className="mb-5 px-4 py-3 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 font-medium min-w-0">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="break-words">
                  You have unsaved edits in{" "}
                  <strong>
                    {Object.keys(dirtyForms)
                      .map((k) => DIRTY_SECTION_NAMES[k] || k)
                      .join(", ")}
                  </strong>
                  . Remember to tap <strong>Save</strong> before leaving.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDirtyForms({})}
                className="text-[11px] font-semibold text-amber-800 hover:underline cursor-pointer shrink-0"
              >
                Hide Notice
              </button>
            </div>
          )}
          {isLoadingContent ? (
            <div className="py-24 flex flex-col items-center justify-center gap-3 text-[#183D2B]">
              <div className="w-7 h-7 rounded-full border-2 border-[#183D2B] border-t-transparent animate-spin" />
              <span className="text-xs uppercase tracking-widest font-semibold">
                Loading your website details...
              </span>
            </div>
          ) : (
            <>
              {/* SECTION: HOME OVERVIEW */}
              {activeTab === "dashboard" && (
                <div className="space-y-6 sm:space-y-8">
                  {/* Dashboard Header */}
                  <div className="pb-5 border-b border-[#E9E0D2] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#183D2B]/5 text-[#183D2B] text-[11px] uppercase tracking-wider font-semibold mb-2">
                        <LayoutDashboard className="w-3 h-3 text-[#8B5E35]" />
                        <span>Website Overview</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#183D2B]">
                        Manage Your Website
                      </h2>
                      <p className="text-xs text-[#242424]/70 font-light mt-1 max-w-2xl">
                        Quickly update photos, places, stays, guest reviews, and reply to new trip requests.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          loadContent();
                          loadEnquiries(enquiryStatusFilter);
                          showToast("Website details refreshed!");
                        }}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[#E9E0D2] bg-white hover:bg-[#183D2B]/5 text-[#183D2B] text-xs font-semibold transition-all shadow-sm cursor-pointer flex-1 sm:flex-initial"
                      >
                        <RefreshCw
                          className={`w-3.5 h-3.5 text-[#8B5E35] ${
                            isLoadingContent || isLoadingEnquiries ? "animate-spin" : ""
                          }`}
                        />
                        <span>Refresh</span>
                      </button>

                      <Link
                        href="/"
                        target="_blank"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs font-semibold transition-all shadow-sm flex-1 sm:flex-initial"
                      >
                        <span>Open Website</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Website Storage & Space Monitor */}
                  <StorageMonitor />

                  {/* Content Overview Cards */}
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8B5E35] mb-3">
                      Your Website Sections
                    </h3>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                      {/* Metric 1: Destinations */}
                      <div
                        onClick={() => selectTab("destinations")}
                        className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] transition-all shadow-sm hover:shadow-md cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] uppercase tracking-wider text-[#242424]/60 font-semibold truncate">
                            Destinations
                          </span>
                          <MapPin className="w-4 h-4 text-[#8B5E35] shrink-0" />
                        </div>
                        <div className="mt-2.5 flex items-baseline gap-2">
                          <span className="text-2xl sm:text-3xl font-serif font-bold text-[#183D2B]">
                            {content?.destinations?.length || 0}
                          </span>
                          <span className="text-[11px] text-[#242424]/60 font-medium">Places</span>
                        </div>
                        <p className="text-[11px] text-[#242424]/60 mt-1 font-light hidden sm:block">
                          Highlands, backwaters, coasts &amp; heritage
                        </p>
                      </div>

                      {/* Metric 2: Signature Journeys */}
                      <div
                        onClick={() => selectTab("journeys")}
                        className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] transition-all shadow-sm hover:shadow-md cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] uppercase tracking-wider text-[#242424]/60 font-semibold truncate">
                            Journeys
                          </span>
                          <Compass className="w-4 h-4 text-[#8B5E35] shrink-0" />
                        </div>
                        <div className="mt-2.5 flex items-baseline gap-2">
                          <span className="text-2xl sm:text-3xl font-serif font-bold text-[#183D2B]">
                            {content?.journeys?.length || 0}
                          </span>
                          <span className="text-[11px] text-[#242424]/60 font-medium">Routes</span>
                        </div>
                        <p className="text-[11px] text-[#242424]/60 mt-1 font-light hidden sm:block">
                          Private multi-day trip ideas
                        </p>
                      </div>

                      {/* Metric 3: Experiences */}
                      <div
                        onClick={() => selectTab("experiences")}
                        className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] transition-all shadow-sm hover:shadow-md cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] uppercase tracking-wider text-[#242424]/60 font-semibold truncate">
                            Experiences
                          </span>
                          <Waves className="w-4 h-4 text-[#8B5E35] shrink-0" />
                        </div>
                        <div className="mt-2.5 flex items-baseline gap-2">
                          <span className="text-2xl sm:text-3xl font-serif font-bold text-[#183D2B]">
                            {content?.experiences?.length || 0}
                          </span>
                          <span className="text-[11px] text-[#242424]/60 font-medium">Activities</span>
                        </div>
                        <p className="text-[11px] text-[#242424]/60 mt-1 font-light hidden sm:block">
                          Plantation walks, houseboats &amp; food
                        </p>
                      </div>

                      {/* Metric 4: Handpicked Stays */}
                      <div
                        onClick={() => selectTab("stays")}
                        className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] transition-all shadow-sm hover:shadow-md cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] uppercase tracking-wider text-[#242424]/60 font-semibold truncate">
                            Handpicked Stays
                          </span>
                          <Bed className="w-4 h-4 text-[#8B5E35] shrink-0" />
                        </div>
                        <div className="mt-2.5 flex items-baseline gap-2">
                          <span className="text-2xl sm:text-3xl font-serif font-bold text-[#183D2B]">
                            {content?.stays?.length || 0}
                          </span>
                          <span className="text-[11px] text-[#242424]/60 font-medium">Stays</span>
                        </div>
                        <p className="text-[11px] text-[#242424]/60 mt-1 font-light hidden sm:block">
                          Bungalows, retreats &amp; heritage homes
                        </p>
                      </div>

                      {/* Metric 5: Google Reviews */}
                      <div
                        onClick={() => selectTab("reviews")}
                        className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] transition-all shadow-sm hover:shadow-md cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] uppercase tracking-wider text-[#242424]/60 font-semibold truncate">
                            Guest Reviews
                          </span>
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
                        </div>
                        <div className="mt-2.5 flex items-baseline gap-2">
                          <span className="text-2xl sm:text-3xl font-serif font-bold text-[#183D2B]">
                            {reviewList.length}
                          </span>
                          {calculatedAvgRating && (
                            <span className="text-[11px] text-amber-700 font-semibold">
                              ★ {calculatedAvgRating}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#242424]/60 mt-1 font-light hidden sm:block">
                          Guest reviews &amp; Google link
                        </p>
                      </div>

                      {/* Metric 6: Travel Stories */}
                      <div
                        onClick={() => selectTab("journal")}
                        className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] transition-all shadow-sm hover:shadow-md cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] uppercase tracking-wider text-[#242424]/60 font-semibold truncate">
                            Travel Stories
                          </span>
                          <BookOpen className="w-4 h-4 text-[#8B5E35] shrink-0" />
                        </div>
                        <div className="mt-2.5 flex items-baseline gap-2">
                          <span className="text-2xl sm:text-3xl font-serif font-bold text-[#183D2B]">
                            {content?.journal?.length || 0}
                          </span>
                          <span className="text-[11px] text-[#242424]/60 font-medium">Stories</span>
                        </div>
                        <p className="text-[11px] text-[#242424]/60 mt-1 font-light hidden sm:block">
                          Guides, travel notes &amp; tips
                        </p>
                      </div>

                      {/* Metric 7: FAQs */}
                      <div
                        onClick={() => selectTab("faq")}
                        className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] transition-all shadow-sm hover:shadow-md cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] uppercase tracking-wider text-[#242424]/60 font-semibold truncate">
                            Questions
                          </span>
                          <HelpCircle className="w-4 h-4 text-[#8B5E35] shrink-0" />
                        </div>
                        <div className="mt-2.5 flex items-baseline gap-2">
                          <span className="text-2xl sm:text-3xl font-serif font-bold text-[#183D2B]">
                            {content?.faqs?.length || 0}
                          </span>
                          <span className="text-[11px] text-[#242424]/60 font-medium">FAQs</span>
                        </div>
                        <p className="text-[11px] text-[#242424]/60 mt-1 font-light hidden sm:block">
                          Common guest questions answered
                        </p>
                      </div>

                      {/* Metric 8: Guest Enquiries */}
                      <div
                        onClick={() => selectTab("enquiries")}
                        className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] transition-all shadow-sm hover:shadow-md cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] uppercase tracking-wider text-[#242424]/60 font-semibold truncate">
                            Enquiries
                          </span>
                          <Inbox className="w-4 h-4 text-[#8B5E35] shrink-0" />
                        </div>
                        <div className="mt-2.5 flex items-baseline gap-2">
                          <span className="text-2xl sm:text-3xl font-serif font-bold text-[#183D2B]">
                            {enquiries.length}
                          </span>
                          {newEnquiriesCount > 0 && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                              {newEnquiriesCount} New
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#242424]/60 mt-1 font-light hidden sm:block">
                          Guest trip requests &amp; messages
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Action Shortcuts */}
                  <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-neutral-50/70 border border-[#E9E0D2] space-y-4">
                    <div className="flex items-center gap-2 text-[#8B5E35] font-semibold text-xs uppercase tracking-wider">
                      <Sparkles className="w-4 h-4" />
                      <span>Quick Add &amp; Shortcuts</span>
                    </div>

                    <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setEditModal({
                            section: "destination",
                            isNew: true,
                            data: {
                              state: "Kerala",
                              region: "Highlands",
                              highlights: [],
                              bestTimeToVisit: "October to March",
                              suggestedDuration: "2 to 3 Nights",
                            },
                          })
                        }
                        className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] hover:bg-[#183D2B] hover:text-white text-xs font-semibold text-[#183D2B] transition-all shadow-sm cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Add Destination</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setEditModal({
                            section: "stay",
                            isNew: true,
                            data: {
                              category: "Heritage Bungalow",
                              highlights: ["", ""],
                              status: "published",
                              order: (content?.stays?.length || 0) + 1,
                            },
                          })
                        }
                        className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] hover:bg-[#183D2B] hover:text-white text-xs font-semibold text-[#183D2B] transition-all shadow-sm cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Add Stay</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setEditModal({
                            section: "experience",
                            isNew: true,
                            data: {
                              locations: "Kerala",
                              idealDuration: "Half Day",
                              highlights: [],
                            },
                          })
                        }
                        className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] hover:bg-[#183D2B] hover:text-white text-xs font-semibold text-[#183D2B] transition-all shadow-sm cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Add Experience</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setEditModal({
                            section: "journey",
                            isNew: true,
                            data: {
                              duration: "7 Days / 6 Nights",
                              bestFor: "Couples & Families",
                              highlights: [],
                            },
                          })
                        }
                        className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] hover:bg-[#183D2B] hover:text-white text-xs font-semibold text-[#183D2B] transition-all shadow-sm cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Add Journey</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setEditModal({
                            section: "review",
                            isNew: true,
                            data: {
                              rating: 5,
                              relativeTime: "Recently",
                              sourceLabel: "Google Review",
                              isVerifiedGenuine: true,
                              status: "published",
                            },
                          })
                        }
                        className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] hover:bg-[#183D2B] hover:text-white text-xs font-semibold text-[#183D2B] transition-all shadow-sm cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Add Review</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setEditModal({
                            section: "faq",
                            isNew: true,
                            data: {
                              category: "Planning & Booking",
                              order: (content?.faqs?.length || 0) + 1,
                            },
                          })
                        }
                        className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] hover:bg-[#183D2B] hover:text-white text-xs font-semibold text-[#183D2B] transition-all shadow-sm cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Add Question</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => selectTab("hero")}
                        className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] hover:bg-[#183D2B] hover:text-white text-xs font-semibold text-[#183D2B] transition-all shadow-sm cursor-pointer"
                      >
                        <Film className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Home Banner</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => selectTab("about")}
                        className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl bg-white border border-[#E9E0D2] hover:border-[#183D2B] hover:bg-[#183D2B] hover:text-white text-xs font-semibold text-[#183D2B] transition-all shadow-sm cursor-pointer"
                      >
                        <Video className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Photos &amp; Videos</span>
                      </button>
                    </div>
                  </div>

                  {/* Recent Guest Enquiries & Leads */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-[#E9E0D2] gap-3">
                      <div className="min-w-0">
                        <h3 className="text-base font-serif font-bold text-[#183D2B]">
                          Latest Guest Enquiries
                        </h3>
                        <p className="text-xs text-[#242424]/60 font-light">
                          Recent trip requests sent by visitors on your website.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => selectTab("enquiries")}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#183D2B] hover:text-[#8B5E35] transition-colors cursor-pointer shrink-0"
                      >
                        <span>View All ({enquiries.length})</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {enquiries.length === 0 ? (
                      <div className="p-8 rounded-2xl bg-neutral-50 border border-[#E9E0D2] text-center text-xs text-[#242424]/60">
                        No guest enquiries yet. When someone sends a trip request, it will appear here right away.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {enquiries.slice(0, 5).map((enq) => {
                          const id = enq._id || enq.id;
                          const guestName = enq.fullName || enq.name || "Guest Traveller";
                          const guestDates = enq.travelDates || enq.dates;
                          const guestNote = enq.message || enq.notes;
                          const phoneClean = (enq.phone || "").replace(/[^0-9]/g, "");
                          return (
                            <div
                              key={id}
                              className="p-4 rounded-2xl border border-[#E9E0D2] bg-white hover:border-[#183D2B]/40 transition-all shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3.5"
                            >
                              <div className="space-y-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-sm font-bold text-[#183D2B] break-words">
                                    {guestName}
                                  </span>
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                      enq.status === "new"
                                        ? "bg-amber-100 text-amber-800"
                                        : enq.status === "contacted"
                                        ? "bg-blue-100 text-blue-800"
                                        : enq.status === "confirmed" || enq.status === "converted"
                                        ? "bg-emerald-100 text-emerald-800"
                                        : "bg-neutral-100 text-neutral-700"
                                    }`}
                                  >
                                    {enq.status || "new"}
                                  </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#242424]/70 font-light">
                                  {enq.email && <span className="break-all">{enq.email}</span>}
                                  {enq.phone && <span>&bull; {enq.phone}</span>}
                                  {guestDates && <span>&bull; Dates: {guestDates}</span>}
                                </div>
                                {guestNote && (
                                  <p className="text-xs text-[#242424]/75 italic mt-1 line-clamp-1 break-words">
                                    &ldquo;{guestNote}&rdquo;
                                  </p>
                                )}
                              </div>

                              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                                {phoneClean && (
                                  <a
                                    href={`https://wa.me/${phoneClean}?text=Hello%20${encodeURIComponent(
                                      guestName
                                    )}%2C%20thank%20you%20for%20contacting%20Journeys%20by%20Jibu%20Thomas.`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-all shadow-sm"
                                  >
                                    <MessageSquare className="w-3.5 h-3.5" />
                                    <span>WhatsApp</span>
                                  </a>
                                )}

                                <select
                                  value={enq.status || "new"}
                                  onChange={(e) => handleUpdateEnquiryStatus(id, e.target.value)}
                                  className="px-3 py-2 rounded-full border border-[#E9E0D2] bg-white text-xs font-semibold text-[#183D2B] outline-none cursor-pointer"
                                >
                                  <option value="new">New</option>
                                  <option value="in-progress">In Progress</option>
                                  <option value="contacted">Contacted</option>
                                  <option value="confirmed">Confirmed</option>
                                  <option value="archived">Archived</option>
                                </select>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* SECTION: LEGAL & POLICIES */}
              {activeTab === "policies" && (
                <PoliciesManager
                  initialPolicies={content?.policies}
                  onSaved={() => loadContent()}
                />
              )}

              {/* SECTION: LOGIN & SECURITY */}
              {activeTab === "security" && <SecuritySettings />}

              {/* SECTION: ABOUT & MEDIA */}
              {activeTab === "about" && (
                <div className="space-y-6 sm:space-y-8">
                  <div className="pb-4 border-b border-[#E9E0D2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B]">
                        About Story, Founder &amp; Media
                      </h2>
                      <p className="text-xs text-[#242424]/70 font-light">
                        Update your brand story, Jibu Thomas&apos;s portrait &amp; bio, and full-width photo or video banners.
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={savingAction === "about"}
                      onClick={() => {
                        const form = document.getElementById("about-atelier-form") as HTMLFormElement;
                        if (form) form.requestSubmit();
                      }}
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] disabled:opacity-60 text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-md active:scale-95 cursor-pointer w-full sm:w-auto"
                    >
                      {savingAction === "about" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      <span>{savingAction === "about" ? "Saving..." : "Save About & Media"}</span>
                    </button>
                  </div>

                  <form
                    id="about-atelier-form"
                    data-dirty-track="about"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setSavingAction("about");
                      const form = e.target as HTMLFormElement;
                      const formData = new FormData(form);

                      const payload = {
                        storyBadge: formData.get("storyBadge") as string,
                        storyTitle: formData.get("storyTitle") as string,
                        storyQuote: formData.get("storyQuote") as string,
                        storyImage: formData.get("storyImage") as string,
                        storyDescription: formData.get("storyDescription") as string,

                        jibuBadge: formData.get("jibuBadge") as string,
                        jibuTitle: formData.get("jibuTitle") as string,
                        jibuSubtitle: formData.get("jibuSubtitle") as string,
                        jibuImage: formData.get("jibuImage") as string,
                        jibuDescription: formData.get("jibuDescription") as string,
                        jibuStats: [
                          { value: (formData.get("jibu_stat_0_val") as string) || "Private", label: (formData.get("jibu_stat_0_lbl") as string) || "Chauffeur-Guided" },
                          { value: (formData.get("jibu_stat_1_val") as string) || "100%", label: (formData.get("jibu_stat_1_lbl") as string) || "Tailored Routes" },
                          { value: (formData.get("jibu_stat_2_val") as string) || "Direct", label: (formData.get("jibu_stat_2_lbl") as string) || "On-Trip Support" },
                        ],

                        philosophyBadge: formData.get("philosophyBadge") as string,
                        philosophyTitle: formData.get("philosophyTitle") as string,
                        philosophyQuote: formData.get("philosophyQuote") as string,

                        whyUsBadge: formData.get("whyUsBadge") as string,
                        whyUsTitle: formData.get("whyUsTitle") as string,
                        whyUsQuote: formData.get("whyUsQuote") as string,

                        curtainVideo1: (formData.get("curtainVideo1") as string) || curtainVideo1 || content?.about?.curtainVideo1 || "/video/video-1.mp4",
                        curtainVideo2: (formData.get("curtainVideo2") as string) || curtainVideo2 || content?.about?.curtainVideo2 || "/video/video-4.mp4",
                        curtainImage: (formData.get("curtainImage") as string) || curtainImage || content?.about?.curtainImage || "/images/generated/hero-kerala.webp",

                        curtain1Tag: formData.get("curtain1Tag") as string,
                        curtain1Quote: formData.get("curtain1Quote") as string,
                        curtain1SubQuote: formData.get("curtain1SubQuote") as string,

                        curtain2Tag: formData.get("curtain2Tag") as string,
                        curtain2Quote: formData.get("curtain2Quote") as string,
                        curtain2SubQuote: formData.get("curtain2SubQuote") as string,

                        curtain3Tag: formData.get("curtain3Tag") as string,
                        curtain3Quote: formData.get("curtain3Quote") as string,
                        curtain3SubQuote: formData.get("curtain3SubQuote") as string,
                      };

                      try {
                        const res = await fetch("/api/content/about", {
                          method: "PUT",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify(payload),
                        });
                        if (res.ok) {
                          markFormSaved("about");
                          showToast("About story & media saved!");
                          loadContent();
                        } else {
                          showToast("Could not save About details.", "error");
                        }
                      } catch {
                        showToast("Connection issue while saving About details.", "error");
                      } finally {
                        setSavingAction(null);
                      }
                    }}
                    className="space-y-8"
                  >
                    {/* Part 1: Our Story & Founding Vision */}
                    <div className="p-6 rounded-3xl bg-neutral-50/70 border border-[#E9E0D2] space-y-4">
                      <div className="flex items-center gap-2 text-[#8B5E35] font-semibold text-xs uppercase tracking-wider">
                        <Sparkles className="w-4 h-4" />
                        <span>Part 1: Our Story &amp; Founding Vision</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1">
                            Story Badge
                          </label>
                          <input
                            name="storyBadge"
                            defaultValue={content?.about?.storyBadge || "Our Story • Founding Vision"}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none bg-white"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1">
                            Headline Title
                          </label>
                          <input
                            name="storyTitle"
                            defaultValue={content?.about?.storyTitle || "The Founding Vision of Journeys by Jibu Thomas"}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none bg-white"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1">
                            Signature Quote / Subtitle
                          </label>
                          <input
                            name="storyQuote"
                            defaultValue={content?.about?.storyQuote || "South India, experienced with soul, depth, and unhurried grace."}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none bg-white"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <input
                            type="hidden"
                            name="storyImage"
                            value={aboutStoryImage || content?.about?.storyImage || "/images/generated/tea-plantation-approach.webp"}
                          />
                          <MediaUploaderWithPreview
                            label="Story Photo *"
                            value={aboutStoryImage || content?.about?.storyImage || "/images/generated/tea-plantation-approach.webp"}
                            onChange={({ url }) => setAboutStoryImage(url)}
                            onClear={() => setAboutStoryImage("")}
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1">
                            Full Story Description
                          </label>
                          <textarea
                            rows={3}
                            name="storyDescription"
                            defaultValue={content?.about?.storyDescription || "Journeys by Jibu Thomas was created to show South India differently. We grew up along these waterways and highland ridges, unlocking private tea bungalows, quiet family kitchens, and secret viewpoints."}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none bg-white font-sans"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Part 2: Meet Jibu Thomas */}
                    <div className="p-6 rounded-3xl bg-neutral-50/70 border border-[#E9E0D2] space-y-4">
                      <div className="flex items-center gap-2 text-[#8B5E35] font-semibold text-xs uppercase tracking-wider">
                        <UserCheck className="w-4 h-4" />
                        <span>Part 2: Meet Founder Jibu Thomas</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1">
                            Founder Badge
                          </label>
                          <input
                            name="jibuBadge"
                            defaultValue={content?.about?.jibuBadge || "Founder • Lead Travel Designer"}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none bg-white"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1">
                            Founder Title
                          </label>
                          <input
                            name="jibuTitle"
                            defaultValue={content?.about?.jibuTitle || "Personal oversight from first conversation to departure."}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none bg-white"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1">
                            Founder Subtitle Quote
                          </label>
                          <input
                            name="jibuSubtitle"
                            defaultValue={content?.about?.jibuSubtitle || "Direct personal accountability for every journey that carries my name."}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none bg-white"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <input
                            type="hidden"
                            name="jibuImage"
                            value={aboutJibuImage || content?.about?.jibuImage || ""}
                          />
                          <MediaUploaderWithPreview
                            label="Jibu Thomas Portrait Photo (optional)"
                            value={aboutJibuImage || content?.about?.jibuImage || ""}
                            onChange={({ url }) => setAboutJibuImage(url)}
                            onClear={() => setAboutJibuImage("")}
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1">
                            Founder Bio / Overview
                          </label>
                          <textarea
                            rows={3}
                            name="jibuDescription"
                            defaultValue={content?.about?.jibuDescription || "Personalised assistance before, during and throughout your journey, with dedicated on-trip support."}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none bg-white font-sans"
                          />
                        </div>

                        {/* Experience Stats */}
                        <div>
                          <label className="block text-[11px] font-semibold text-[#183D2B] mb-1">Stat 1 (e.g. Private / Chauffeur-Guided)</label>
                          <div className="grid grid-cols-2 gap-2">
                            <input name="jibu_stat_0_val" defaultValue={content?.about?.jibuStats?.[0]?.value || "Private"} placeholder="Value" className="px-3 py-2 rounded-lg border border-[#E9E0D2] text-xs bg-white" />
                            <input name="jibu_stat_0_lbl" defaultValue={content?.about?.jibuStats?.[0]?.label || "Chauffeur-Guided"} placeholder="Label" className="px-3 py-2 rounded-lg border border-[#E9E0D2] text-xs bg-white" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-[#183D2B] mb-1">Stat 2 (e.g. 100% / Tailored)</label>
                          <div className="grid grid-cols-2 gap-2">
                            <input name="jibu_stat_1_val" defaultValue={content?.about?.jibuStats?.[1]?.value || "100%"} placeholder="Value" className="px-3 py-2 rounded-lg border border-[#E9E0D2] text-xs bg-white" />
                            <input name="jibu_stat_1_lbl" defaultValue={content?.about?.jibuStats?.[1]?.label || "Tailored"} placeholder="Label" className="px-3 py-2 rounded-lg border border-[#E9E0D2] text-xs bg-white" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Part 3 & 4: Philosophy & Why Us */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-6 rounded-3xl bg-neutral-50/70 border border-[#E9E0D2] space-y-3">
                        <div className="flex items-center gap-2 text-[#8B5E35] font-semibold text-xs uppercase tracking-wider">
                          <Heart className="w-4 h-4" />
                          <span>Part 3: Philosophy</span>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase text-[#183D2B] mb-1">Philosophy Title</label>
                          <input name="philosophyTitle" defaultValue={content?.about?.philosophyTitle || "How We Approach Every Single Itinerary"} className="w-full px-3 py-2 rounded-xl border border-[#E9E0D2] text-xs bg-white" />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase text-[#183D2B] mb-1">Philosophy Quote</label>
                          <input name="philosophyQuote" defaultValue={content?.about?.philosophyQuote || "Generous pacing, living heritage, and conscious respect for local hosts."} className="w-full px-3 py-2 rounded-xl border border-[#E9E0D2] text-xs bg-white" />
                        </div>
                      </div>

                      <div className="p-6 rounded-3xl bg-neutral-50/70 border border-[#E9E0D2] space-y-3">
                        <div className="flex items-center gap-2 text-[#8B5E35] font-semibold text-xs uppercase tracking-wider">
                          <ShieldCheck className="w-4 h-4" />
                          <span>Part 4: Standards / Why Us</span>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase text-[#183D2B] mb-1">Why Us Title</label>
                          <input name="whyUsTitle" defaultValue={content?.about?.whyUsTitle || "The Discerning Boutique Difference"} className="w-full px-3 py-2 rounded-xl border border-[#E9E0D2] text-xs bg-white" />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase text-[#183D2B] mb-1">Why Us Quote</label>
                          <input name="whyUsQuote" defaultValue={content?.about?.whyUsQuote || "No middle-tier sales reps, no hidden commissions, pristine standards."} className="w-full px-3 py-2 rounded-xl border border-[#E9E0D2] text-xs bg-white" />
                        </div>
                      </div>
                    </div>

                    {/* Part 5: Cinematic Curtain Video & Image Reveals */}
                    <div className="p-6 rounded-3xl bg-neutral-50/70 border border-[#E9E0D2] space-y-6">
                      <div className="flex items-center gap-2 text-[#8B5E35] font-semibold text-xs uppercase tracking-wider">
                        <Film className="w-4 h-4" />
                        <span>Part 5: Full-Width Cinematic Curtain Video &amp; Image Reveals</span>
                      </div>
                      <p className="text-xs text-[#242424]/70 font-light leading-relaxed">
                        Each of the 3 full-width homepage curtains supports either a Video (MP4/WebM up to 16MB) or a Photo (JPG/PNG/WebP up to 10MB), plus its own Tag, Heading, and Description.
                      </p>

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Curtain 1 */}
                        <div className="p-4 rounded-2xl bg-white border border-[#E9E0D2] space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 text-xs font-bold text-[#183D2B]">
                              <Film className="w-4 h-4 text-[#8B5E35]" />
                              <span>Curtain Reveal #1</span>
                            </div>
                            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-neutral-100 border border-[#E9E0D2]">
                              <button
                                type="button"
                                onClick={() => setCurtain1Mode("video")}
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                                  curtain1Mode === "video" ? "bg-[#183D2B] text-white" : "text-[#242424]/70"
                                }`}
                              >
                                Video
                              </button>
                              <button
                                type="button"
                                onClick={() => setCurtain1Mode("image")}
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                                  curtain1Mode === "image" ? "bg-[#183D2B] text-white" : "text-[#242424]/70"
                                }`}
                              >
                                Photo
                              </button>
                            </div>
                          </div>
                          <input
                            type="hidden"
                            name="curtainVideo1"
                            value={curtainVideo1 || content?.about?.curtainVideo1 || "/video/video-1.mp4"}
                          />
                          <MediaUploaderWithPreview
                            label={curtain1Mode === "video" ? "Video (MP4/WebM up to 16MB)" : "Photo (JPG/PNG/WebP up to 10MB)"}
                            value={curtainVideo1 || content?.about?.curtainVideo1 || "/video/video-1.mp4"}
                            mediaType={curtain1Mode}
                            maxSizeMb={curtain1Mode === "video" ? 16 : 10}
                            onChange={({ url }) => {
                              setCurtainVideo1(url);
                              markFormDirty("about");
                            }}
                            onClear={() => {
                              setCurtainVideo1("");
                              markFormDirty("about");
                            }}
                          />
                          <div className="space-y-2 pt-2 border-t border-[#E9E0D2]/60">
                            <input
                              name="curtain1Tag"
                              maxLength={45}
                              defaultValue={content?.about?.curtain1Tag || "Malabar to the Highlands"}
                              placeholder="Top tag (max 45 letters, e.g. Malabar to the Highlands)"
                              className="w-full px-3 py-1.5 rounded-lg border border-[#E9E0D2] text-[11px] bg-neutral-50/50"
                            />
                            <input
                              name="curtain1Quote"
                              maxLength={65}
                              defaultValue={content?.about?.curtain1Quote || "Where Every Mile Unfolds Gently"}
                              placeholder="Single-line heading (max 65 letters)"
                              className="w-full px-3 py-1.5 rounded-lg border border-[#E9E0D2] text-[11px] font-medium bg-neutral-50/50"
                            />
                            <textarea
                              name="curtain1SubQuote"
                              rows={2}
                              maxLength={140}
                              defaultValue={
                                content?.about?.curtain1SubQuote ||
                                "Private chauffeur-driven routes linking quiet backwaters, spice-scented hills, and living coastal heritage."
                              }
                              placeholder="Optional note (max 140 letters)..."
                              className="w-full px-3 py-1.5 rounded-lg border border-[#E9E0D2] text-[11px] bg-neutral-50/50"
                            />
                            <p className="text-[10px] text-[#242424]/50">
                              Keep top tag within 45 letters and main heading within 65 letters for a clean single line.
                            </p>
                          </div>
                        </div>

                        {/* Curtain 2 (Middle) */}
                        <div className="p-4 rounded-2xl bg-white border border-[#E9E0D2] space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 text-xs font-bold text-[#183D2B]">
                              <Sparkles className="w-4 h-4 text-[#8B5E35]" />
                              <span>Curtain Reveal #2</span>
                            </div>
                            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-neutral-100 border border-[#E9E0D2]">
                              <button
                                type="button"
                                onClick={() => setCurtain2Mode("video")}
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                                  curtain2Mode === "video" ? "bg-[#183D2B] text-white" : "text-[#242424]/70"
                                }`}
                              >
                                Video
                              </button>
                              <button
                                type="button"
                                onClick={() => setCurtain2Mode("image")}
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                                  curtain2Mode === "image" ? "bg-[#183D2B] text-white" : "text-[#242424]/70"
                                }`}
                              >
                                Photo
                              </button>
                            </div>
                          </div>
                          <input
                            type="hidden"
                            name="curtainImage"
                            value={curtainImage || content?.about?.curtainImage || "/images/generated/hero-kerala.webp"}
                          />
                          <MediaUploaderWithPreview
                            label={curtain2Mode === "video" ? "Video (MP4/WebM up to 16MB)" : "Photo (JPG/PNG/WebP up to 10MB)"}
                            value={curtainImage || content?.about?.curtainImage || "/images/generated/hero-kerala.webp"}
                            mediaType={curtain2Mode}
                            maxSizeMb={curtain2Mode === "video" ? 16 : 10}
                            onChange={({ url }) => {
                              setCurtainImage(url);
                              markFormDirty("about");
                            }}
                            onClear={() => {
                              setCurtainImage("");
                              markFormDirty("about");
                            }}
                          />
                          <div className="space-y-2 pt-2 border-t border-[#E9E0D2]/60">
                            <input
                              name="curtain2Tag"
                              maxLength={45}
                              defaultValue={content?.about?.curtain2Tag || "Western Ghats · Kerala"}
                              placeholder="Top tag (max 45 letters, e.g. Western Ghats · Kerala)"
                              className="w-full px-3 py-1.5 rounded-lg border border-[#E9E0D2] text-[11px] bg-neutral-50/50"
                            />
                            <input
                              name="curtain2Quote"
                              maxLength={65}
                              defaultValue={content?.about?.curtain2Quote || "Mornings Above the Mist Line"}
                              placeholder="Single-line heading (max 65 letters)"
                              className="w-full px-3 py-1.5 rounded-lg border border-[#E9E0D2] text-[11px] font-medium bg-neutral-50/50"
                            />
                            <textarea
                              name="curtain2SubQuote"
                              rows={2}
                              maxLength={140}
                              defaultValue={
                                content?.about?.curtain2SubQuote ||
                                "Unhurried hours in tea planters' bungalows, forest trails, and serene hillside sanctuaries."
                              }
                              placeholder="Optional note (max 140 letters)..."
                              className="w-full px-3 py-1.5 rounded-lg border border-[#E9E0D2] text-[11px] bg-neutral-50/50"
                            />
                            <p className="text-[10px] text-[#242424]/50">
                              Keep top tag within 45 letters and main heading within 65 letters for a clean single line.
                            </p>
                          </div>
                        </div>

                        {/* Curtain 3 */}
                        <div className="p-4 rounded-2xl bg-white border border-[#E9E0D2] space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 text-xs font-bold text-[#183D2B]">
                              <Video className="w-4 h-4 text-[#8B5E35]" />
                              <span>Curtain Reveal #3</span>
                            </div>
                            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-neutral-100 border border-[#E9E0D2]">
                              <button
                                type="button"
                                onClick={() => setCurtain3Mode("video")}
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                                  curtain3Mode === "video" ? "bg-[#183D2B] text-white" : "text-[#242424]/70"
                                }`}
                              >
                                Video
                              </button>
                              <button
                                type="button"
                                onClick={() => setCurtain3Mode("image")}
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                                  curtain3Mode === "image" ? "bg-[#183D2B] text-white" : "text-[#242424]/70"
                                }`}
                              >
                                Photo
                              </button>
                            </div>
                          </div>
                          <input
                            type="hidden"
                            name="curtainVideo2"
                            value={curtainVideo2 || content?.about?.curtainVideo2 || "/video/video-4.mp4"}
                          />
                          <MediaUploaderWithPreview
                            label={curtain3Mode === "video" ? "Video (MP4/WebM up to 16MB)" : "Photo (JPG/PNG/WebP up to 10MB)"}
                            value={curtainVideo2 || content?.about?.curtainVideo2 || "/video/video-4.mp4"}
                            mediaType={curtain3Mode}
                            maxSizeMb={curtain3Mode === "video" ? 16 : 10}
                            onChange={({ url }) => {
                              setCurtainVideo2(url);
                              markFormDirty("about");
                            }}
                            onClear={() => {
                              setCurtainVideo2("");
                              markFormDirty("about");
                            }}
                          />
                          <div className="space-y-2 pt-2 border-t border-[#E9E0D2]/60">
                            <input
                              name="curtain3Tag"
                              maxLength={45}
                              defaultValue={content?.about?.curtain3Tag || "Travel, Tailored Around You"}
                              placeholder="Top tag (max 45 letters, e.g. Travel, Tailored Around You)"
                              className="w-full px-3 py-1.5 rounded-lg border border-[#E9E0D2] text-[11px] bg-neutral-50/50"
                            />
                            <input
                              name="curtain3Quote"
                              maxLength={65}
                              defaultValue={content?.about?.curtain3Quote || "Crafted Around Your Own Rhythm"}
                              placeholder="Single-line heading (max 65 letters)"
                              className="w-full px-3 py-1.5 rounded-lg border border-[#E9E0D2] text-[11px] font-medium bg-neutral-50/50"
                            />
                            <textarea
                              name="curtain3SubQuote"
                              rows={2}
                              maxLength={140}
                              defaultValue={
                                content?.about?.curtain3SubQuote ||
                                "Personalised assistance before, during, and throughout your journey across Kerala and South India."
                              }
                              placeholder="Optional note (max 140 letters)..."
                              className="w-full px-3 py-1.5 rounded-lg border border-[#E9E0D2] text-[11px] bg-neutral-50/50"
                            />
                            <p className="text-[10px] text-[#242424]/50">
                              Keep top tag within 45 letters and main heading within 65 letters for a clean single line.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={savingAction === "about"}
                        className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] disabled:opacity-60 text-white text-xs uppercase tracking-widest font-semibold transition-all shadow-md active:scale-95 cursor-pointer"
                      >
                        {savingAction === "about" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                        <span>{savingAction === "about" ? "Saving About Content..." : "Save All About Content & Photos"}</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* SECTION: DESTINATIONS */}
              {activeTab === "destinations" && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-4 border-b border-[#E9E0D2]">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B]">
                        Destinations Directory
                      </h2>
                      <p className="text-xs text-[#242424]/70 font-light">
                        Add, edit, or reorder destinations shown across Kerala, Tamil Nadu, and Karnataka.
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        setEditModal({
                          section: "destination",
                          isNew: true,
                          data: {
                            name: "",
                            state: "Kerala",
                            region: "",
                            shortVibe: "",
                            overview: "",
                            highlights: ["", "", ""],
                            image: "",
                          },
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-md active:scale-95 cursor-pointer shrink-0 w-full sm:w-auto"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Destination</span>
                    </button>
                  </div>

                  <div className="relative max-w-md">
                    <Search className="w-4 h-4 text-[#8B5E35] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={listSearch}
                      onChange={(e) => setListSearch(e.target.value)}
                      placeholder="Quick search destinations..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E9E0D2] bg-[#FFFCF5]/60 focus:bg-white text-xs outline-none focus:border-[#183D2B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(content?.destinations || [])
                      .filter((dest: any) =>
                        !listSearch.trim() ||
                        `${dest.name} ${dest.state} ${dest.region}`.toLowerCase().includes(listSearch.trim().toLowerCase())
                      )
                      .map((dest: any, idx: number) => (
                      <div
                        key={dest.id}
                        {...getDragProps("destinations", idx)}
                        className={`p-5 rounded-2xl border border-[#E9E0D2] bg-[#FFFCF5]/50 hover:bg-[#FFFCF5] hover:shadow-md transition-all flex flex-col justify-between space-y-4 ${getDragHighlightClass("destinations", idx)}`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full bg-[#8B5E35]/10 text-[#8B5E35]">
                              {dest.state} &bull; {dest.region}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleTogglePublishStatus("destination", dest)}
                              className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full cursor-pointer ${
                                dest.status === "draft"
                                  ? "bg-amber-100 text-amber-800 border border-amber-300"
                                  : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                              }`}
                              title="Click to toggle Published / Draft"
                            >
                              {dest.status === "draft" ? "Draft" : "Published"}
                            </button>
                          </div>
                          <h3 className="text-base font-serif font-bold text-[#183D2B]">{dest.name}</h3>
                          <p className="text-xs text-[#242424]/80 font-light line-clamp-2 leading-relaxed">
                            {dest.shortVibe}
                          </p>
                          <p className="text-xs text-[#242424]/60 font-light line-clamp-3 leading-relaxed">
                            {dest.overview}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#E9E0D2] flex items-center justify-between text-xs gap-2">
                          <div className="flex items-center gap-2">
                            {renderReorderControls("destinations", idx, content?.destinations?.length || 0)}
                            <span className="text-[11px] text-[#242424]/50 hidden sm:inline">
                              {dest.highlights?.length || 0} Highlights
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                setEditModal({
                                  section: "destination",
                                  isNew: false,
                                  data: { ...dest },
                                })
                              }
                              className="p-1.5 rounded-lg text-[#183D2B] hover:bg-[#183D2B]/10 transition-colors"
                              title="Edit Destination"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() =>
                                setDeleteModal({
                                  type: "destination",
                                  id: dest.id,
                                  title: dest.name,
                                })
                              }
                              className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                              title="Delete Destination"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION: EXPERIENCES */}
              {activeTab === "experiences" && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-4 border-b border-[#E9E0D2]">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B]">
                        Local Experiences
                      </h2>
                      <p className="text-xs text-[#242424]/70 font-light">
                        Add or update curated experiences, durations, places, and story descriptions.
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        setEditModal({
                          section: "experience",
                          isNew: true,
                          data: {
                            title: "",
                            idealDuration: "",
                            locations: "",
                            description: "",
                            highlights: ["", "", ""],
                            image: "",
                          },
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-md active:scale-95 cursor-pointer shrink-0 w-full sm:w-auto"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Experience</span>
                    </button>
                  </div>

                  <div className="relative max-w-md">
                    <Search className="w-4 h-4 text-[#8B5E35] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={listSearch}
                      onChange={(e) => setListSearch(e.target.value)}
                      placeholder="Quick search experiences..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E9E0D2] bg-[#FFFCF5]/60 focus:bg-white text-xs outline-none focus:border-[#183D2B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(content?.experiences || [])
                      .filter((exp: any) =>
                        !listSearch.trim() ||
                        `${exp.title} ${exp.locations}`.toLowerCase().includes(listSearch.trim().toLowerCase())
                      )
                      .map((exp: any, idx: number) => (
                      <div
                        key={exp.id}
                        {...getDragProps("experiences", idx)}
                        className={`p-5 rounded-2xl border border-[#E9E0D2] bg-[#FFFCF5]/50 hover:bg-[#FFFCF5] hover:shadow-md transition-all flex flex-col justify-between space-y-4 ${getDragHighlightClass("experiences", idx)}`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-md bg-[#183D2B]/10 text-[#183D2B]">
                              #{String(idx + 1).padStart(2, "0")} &bull; {exp.idealDuration}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleTogglePublishStatus("experience", exp)}
                              className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full cursor-pointer ${
                                exp.status === "draft"
                                  ? "bg-amber-100 text-amber-800 border border-amber-300"
                                  : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                              }`}
                              title="Click to toggle Published / Draft"
                            >
                              {exp.status === "draft" ? "Draft" : "Published"}
                            </button>
                          </div>
                          <h3 className="text-base font-serif font-bold text-[#183D2B]">{exp.title}</h3>
                          <span className="text-[11px] text-[#8B5E35] font-medium block">
                            {exp.locations}
                          </span>
                          <p className="text-xs text-[#242424]/75 font-light line-clamp-3 leading-relaxed">
                            {exp.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#E9E0D2] flex items-center justify-between text-xs gap-2">
                          <div className="flex items-center gap-2">
                            {renderReorderControls("experiences", idx, content?.experiences?.length || 0)}
                            <span className="text-[11px] text-[#242424]/50 hidden sm:inline">
                              {exp.highlights?.length || 0} Key Highlights
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                setEditModal({
                                  section: "experience",
                                  isNew: false,
                                  data: { ...exp },
                                })
                              }
                              className="p-1.5 rounded-lg text-[#183D2B] hover:bg-[#183D2B]/10 transition-colors"
                              title="Edit Experience"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() =>
                                setDeleteModal({
                                  type: "experience",
                                  id: exp.id,
                                  title: exp.title,
                                })
                              }
                              className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                              title="Delete Experience"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION: TRAVEL WITH JIBU */}
              {activeTab === "journeys" && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-4 border-b border-[#E9E0D2]">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B]">
                        Signature Journeys &amp; Routes
                      </h2>
                      <p className="text-xs text-[#242424]/70 font-light">
                        Add, edit, or reorder your private multi-day routes and trip durations.
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        setEditModal({
                          section: "journey",
                          isNew: true,
                          data: {
                            title: "",
                            route: "",
                            duration: "",
                            shortVibe: "",
                            overview: "",
                            highlights: ["", "", ""],
                            image: "",
                          },
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-md active:scale-95 cursor-pointer shrink-0 w-full sm:w-auto"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Journey</span>
                    </button>
                  </div>

                  <div className="relative max-w-md">
                    <Search className="w-4 h-4 text-[#8B5E35] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={listSearch}
                      onChange={(e) => setListSearch(e.target.value)}
                      placeholder="Quick search journeys..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E9E0D2] bg-[#FFFCF5]/60 focus:bg-white text-xs outline-none focus:border-[#183D2B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(content?.journeys || [])
                      .filter((j: any) =>
                        !listSearch.trim() ||
                        `${j.title} ${j.route}`.toLowerCase().includes(listSearch.trim().toLowerCase())
                      )
                      .map((j: any, idx: number) => (
                      <div
                        key={j.id}
                        {...getDragProps("journeys", idx)}
                        className={`p-5 rounded-2xl border border-[#E9E0D2] bg-[#FFFCF5]/50 hover:bg-[#FFFCF5] hover:shadow-md transition-all flex flex-col justify-between space-y-4 ${getDragHighlightClass("journeys", idx)}`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-md bg-[#8B5E35]/15 text-[#8B5E35]">
                              #{String(idx + 1).padStart(2, "0")} &bull; {j.duration}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleTogglePublishStatus("journey", j)}
                              className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full cursor-pointer ${
                                j.status === "draft"
                                  ? "bg-amber-100 text-amber-800 border border-amber-300"
                                  : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                              }`}
                              title="Click to toggle Published / Draft"
                            >
                              {j.status === "draft" ? "Draft" : "Published"}
                            </button>
                          </div>
                          <h3 className="text-base font-serif font-bold text-[#183D2B]">{j.title}</h3>
                          <span className="text-[10px] uppercase tracking-wider text-[#242424]/60 font-semibold block">
                            {j.route}
                          </span>
                          <p className="text-xs text-[#242424]/75 font-light line-clamp-3 leading-relaxed">
                            {j.overview}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#E9E0D2] flex items-center justify-between text-xs gap-2">
                          <div className="flex items-center gap-2">
                            {renderReorderControls("journeys", idx, content?.journeys?.length || 0)}
                            <span className="text-[11px] text-[#242424]/50 hidden sm:inline">
                              {j.highlights?.length || 0} Inclusions
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                setEditModal({
                                  section: "journey",
                                  isNew: false,
                                  data: { ...j },
                                })
                              }
                              className="p-1.5 rounded-lg text-[#183D2B] hover:bg-[#183D2B]/10 transition-colors"
                              title="Edit Journey"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() =>
                                setDeleteModal({
                                  type: "journey",
                                  id: j.id,
                                  title: j.title,
                                })
                              }
                              className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                              title="Delete Journey"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION: WAYS TO TRAVEL & HANDPICKED STAYS */}
              {activeTab === "services" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#E9E0D2]">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B]">
                        Ways to Travel &amp; Handpicked Stays
                      </h2>
                      <p className="text-xs text-[#242424]/70 font-light">
                        Add and edit your travel services, private chauffeurs, heritage stays, and bespoke on-ground coordination.
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        setEditModal({
                          section: "service",
                          isNew: true,
                          data: {
                            id: `service-${Date.now().toString().slice(-4)}`,
                            number: `0${(content?.services?.length || 0) + 1}`,
                            title: "",
                            shortVibe: "",
                            description: "",
                            points: [],
                            image: "",
                            order: (content?.services?.length || 0) + 1,
                          },
                        })
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-md active:scale-95 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Service / Stay</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {(content?.services || []).map((srv: any, idx: number) => (
                      <div
                        key={srv.id || srv._id || idx}
                        {...getDragProps("services", idx)}
                        className={`rounded-3xl bg-white border border-[#E9E0D2] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between ${getDragHighlightClass("services", idx)}`}
                      >
                        <div className="relative h-44 w-full bg-neutral-100 overflow-hidden">
                          <img
                            src={srv.image || "/images/WAYS TO TRAVEL & STAYS/29.jpg"}
                            alt={srv.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-3 left-3 bg-[#183D2B]/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] uppercase font-semibold text-white tracking-wider">
                            Service {String(idx + 1).padStart(2, "0")}
                          </div>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                          <div>
                            <h3 className="text-base font-serif font-bold text-[#183D2B] leading-snug">
                              {srv.title}
                            </h3>
                            <p className="text-xs text-[#8B5E35] font-medium mt-1">
                              {srv.shortVibe}
                            </p>
                            <p className="text-xs text-[#242424]/75 font-light line-clamp-3 mt-2 leading-relaxed">
                              {srv.description}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-[#E9E0D2]/70 flex items-center justify-between gap-2">
                            {renderReorderControls("services", idx, content?.services?.length || 0)}
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() =>
                                  setEditModal({
                                    section: "service",
                                    isNew: false,
                                    data: { ...srv },
                                  })
                                }
                                className="p-2 rounded-xl text-[#183D2B] hover:bg-[#183D2B]/10 transition-colors cursor-pointer"
                                title="Edit Service"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() =>
                                  setDeleteModal({
                                    type: "service",
                                    id: srv.id || srv._id,
                                    title: srv.title,
                                  })
                                }
                                className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                                title="Delete Service"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION: HANDPICKED STAYS */}
              {activeTab === "stays" && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E9E0D2]">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B]">
                        Handpicked Stays &amp; Retreats
                      </h2>
                      <p className="text-xs text-[#242424]/70 font-light">
                        Add bungalows, heritage homes, houseboats, and retreats. Switch between Visible or Hidden anytime.
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        setEditModal({
                          section: "stay",
                          isNew: true,
                          data: {
                            id: `stay-${Date.now().toString().slice(-4)}`,
                            name: "",
                            location: "",
                            category: "Heritage Bungalow",
                            shortVibe: "",
                            description: "",
                            highlights: [],
                            image: "",
                            status: "published",
                            relatedDestinations: [],
                            order: (content?.stays?.length || 0) + 1,
                          },
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-md active:scale-95 cursor-pointer w-full sm:w-auto"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Stay</span>
                    </button>
                  </div>

                  {(content?.stays || []).length > 0 && (
                    <div className="relative max-w-md">
                      <Search className="w-4 h-4 text-[#8B5E35] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={listSearch}
                        onChange={(e) => setListSearch(e.target.value)}
                        placeholder="Quick search stays by name or location..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E9E0D2] bg-[#FFFCF5]/60 focus:bg-white text-xs outline-none focus:border-[#183D2B]"
                      />
                    </div>
                  )}

                  {(content?.stays || []).length === 0 ? (
                    <div className="p-10 rounded-2xl bg-[#FFFCF5] border border-[#E9E0D2] text-center space-y-2">
                      <Bed className="w-8 h-8 text-[#8B5E35] mx-auto opacity-60" />
                      <h4 className="text-sm font-serif font-bold text-[#183D2B]">
                        No Stays Added Yet
                      </h4>
                      <p className="text-xs text-[#242424]/60 max-w-md mx-auto font-light">
                        Add your favourite bungalows, retreats, and homestays here so visitors can explore them on your website.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {(content?.stays || [])
                        .filter((stay: any) =>
                          !listSearch.trim() ||
                          `${stay.name} ${stay.location} ${stay.category}`.toLowerCase().includes(listSearch.trim().toLowerCase())
                        )
                        .map((stay: any, idx: number) => (
                        <div
                          key={stay.id || stay._id || idx}
                          {...getDragProps("stays", idx)}
                          className={`rounded-3xl bg-white border border-[#E9E0D2] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-full ${getDragHighlightClass("stays", idx)}`}
                        >
                          <div className="relative h-44 w-full bg-neutral-100 overflow-hidden">
                            <img
                              src={stay.image || "/images/WAYS TO TRAVEL & STAYS/30.jpg"}
                              alt={stay.name}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-3 left-3 bg-[#183D2B]/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] uppercase font-semibold text-white tracking-wider max-w-[60%] truncate">
                              {stay.category}
                            </div>
                            <button
                              type="button"
                              onClick={() => handleTogglePublishStatus("stay", stay)}
                              className={`absolute top-3 right-3 text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full cursor-pointer ${
                                stay.status === "draft"
                                  ? "bg-amber-100 text-amber-800 border border-amber-300"
                                  : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                              }`}
                              title="Tap to show or hide on website"
                            >
                              {stay.status === "draft" ? "Hidden Draft" : "Visible"}
                            </button>
                          </div>

                          <div className="p-5 flex-1 flex flex-col justify-between space-y-3 min-w-0">
                            <div className="min-w-0">
                              <span className="text-[10px] uppercase tracking-wider text-[#8B5E35] font-semibold block truncate">
                                {stay.location}
                              </span>
                              <h3 className="text-base font-serif font-bold text-[#183D2B] leading-snug mt-1 line-clamp-2 break-words">
                                {stay.name}
                              </h3>
                              <p className="text-xs text-[#242424]/75 font-light line-clamp-3 mt-1.5 leading-relaxed break-words">
                                {stay.overview || stay.description || stay.shortVibe}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-[#E9E0D2]/70 flex items-center justify-between gap-2">
                              {renderReorderControls("stays", idx, content?.stays?.length || 0)}
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditModal({
                                      section: "stay",
                                      isNew: false,
                                      data: {
                                        ...stay,
                                        description: stay.overview || stay.description || "",
                                      },
                                    })
                                  }
                                  className="p-2 rounded-xl text-[#183D2B] hover:bg-[#183D2B]/10 transition-colors cursor-pointer"
                                  title="Edit Stay"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setDeleteModal({
                                      type: "stay",
                                      id: stay.id,
                                      title: stay.name,
                                    })
                                  }
                                  className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                                  title="Delete Stay"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* SECTION: GOOGLE REVIEWS */}
              {activeTab === "reviews" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-4 border-b border-[#E9E0D2]">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B]">
                        Google Reviews &amp; Guest Reflections
                      </h2>
                      <p className="text-xs text-[#242424]/70 font-light">
                        Add guest reviews and set your direct Google Business Profile link. The top 4 appear on the homepage and all reviews appear on the Reviews page.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setEditModal({
                          section: "review",
                          isNew: true,
                          data: {
                            author: "",
                            location: "",
                            rating: 5,
                            relativeTime: "Recently",
                            tripType: "Private Kerala Journey",
                            text: "",
                            sourceLabel: "Google Review",
                            sourceUrl: "",
                            isVerifiedGenuine: true,
                            status: "published",
                            ownerResponseDate: "",
                            ownerResponseText: "",
                          },
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-md active:scale-95 cursor-pointer shrink-0 w-full sm:w-auto"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Review</span>
                    </button>
                  </div>

                  {/* Direct Google Profile Link Manager Card */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFCF5] border border-[#E9E0D2] space-y-3">
                    <div className="flex items-center gap-2.5">
                      <GoogleOfficialIcon className="w-5 h-5 shrink-0" />
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-[#183D2B]">
                          Your Google Profile Link
                        </h3>
                        <p className="text-[11px] text-[#242424]/65 font-light">
                          Paste your official Google Business Profile link so the &ldquo;View Google Profile&rdquo; button sends visitors straight to your Google page.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="url"
                        value={googleProfileInput}
                        onChange={(e) => setGoogleProfileInput(e.target.value)}
                        placeholder="https://g.page/r/... or https://maps.app.goo.gl/..."
                        className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] bg-white text-xs focus:border-[#183D2B] outline-none"
                      />
                      <button
                        type="button"
                        disabled={savingAction === "google-link"}
                        onClick={async () => {
                          setSavingAction("google-link");
                          try {
                            const res = await fetch("/api/content/contact", {
                              method: "PUT",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                googleBusinessProfileUrl: googleProfileInput,
                                tripAdvisorUrl: tripAdvisorInput,
                              }),
                            });
                            if (res.ok) {
                              showToast("Google Profile link saved!");
                              loadContent();
                            } else {
                              showToast("Could not save Google Profile link.", "error");
                            }
                          } catch {
                            showToast("Connection issue while saving Google link.", "error");
                          } finally {
                            setSavingAction(null);
                          }
                        }}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#183D2B] hover:bg-[#8B5E35] disabled:opacity-60 text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
                      >
                        {savingAction === "google-link" ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Save className="w-3.5 h-3.5" />
                        )}
                        <span>Save Google Link</span>
                      </button>
                    </div>
                  </div>

                  {reviewList.length > 0 && (
                    <div className="relative max-w-md">
                      <Search className="w-4 h-4 text-[#8B5E35] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={listSearch}
                        onChange={(e) => setListSearch(e.target.value)}
                        placeholder="Search reviews by guest name or place..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E9E0D2] bg-[#FFFCF5]/60 focus:bg-white text-xs outline-none focus:border-[#183D2B]"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {reviewList
                      .filter((r: any) =>
                        !listSearch.trim() ||
                        `${r.author} ${r.location} ${r.text}`.toLowerCase().includes(listSearch.trim().toLowerCase())
                      )
                      .map((r: any, idx: number) => (
                      <div
                        key={r._id || r.id}
                        {...getDragProps("reviews", idx)}
                        className={`p-5 rounded-2xl border border-[#E9E0D2] bg-[#FFFCF5]/50 hover:bg-[#FFFCF5] hover:shadow-md transition-all flex flex-col justify-between space-y-4 ${getDragHighlightClass("reviews", idx)}`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-serif font-bold text-[#183D2B] text-sm">
                              {r.author}
                            </span>
                            <div className="flex items-center gap-0.5 text-amber-500">
                              {Array.from({ length: r.rating || 5 }).map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 fill-current" />
                              ))}
                            </div>
                          </div>
                          <span className="text-[11px] text-[#8B5E35] font-light block">
                            {r.location} &bull; {r.relativeTime}
                          </span>
                          <p className="text-xs text-[#242424]/80 font-light line-clamp-4 leading-relaxed">
                            &ldquo;{r.text}&rdquo;
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#E9E0D2] flex items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {renderReorderControls("reviews", idx, content?.reviews?.length || 0)}
                            <button
                              type="button"
                              onClick={() => handleTogglePublishStatus("review", r)}
                              className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full cursor-pointer ${
                                r.status === "draft"
                                  ? "bg-amber-100 text-amber-800 border border-amber-300"
                                  : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                              }`}
                            >
                              {r.status === "draft" ? "Draft" : "Published"}
                            </button>
                            <span
                              className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full ${
                                r.isVerifiedGenuine
                                  ? "bg-[#183D2B]/10 text-[#183D2B]"
                                  : "bg-stone-100 text-stone-600"
                              }`}
                            >
                              {r.isVerifiedGenuine ? "Verified" : "Unverified"}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() =>
                                setEditModal({
                                  section: "review",
                                  isNew: false,
                                  data: { ...r },
                                })
                              }
                              className="p-1.5 rounded-lg text-[#183D2B] hover:bg-[#183D2B]/10 transition-colors"
                              title="Edit Review"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() =>
                                setDeleteModal({
                                  type: "review",
                                  id: r._id || r.id,
                                  title: r.author,
                                })
                              }
                              className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                              title="Delete Review"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION: HERO HEADINGS */}
              {activeTab === "hero" && (
                <div className="space-y-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E9E0D2]">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B]">
                        Home Banner Heading, Subtitle &amp; Slides
                      </h2>
                      <p className="text-xs text-[#242424]/70 font-light">
                        Edit the main home banner headline and subtitle, or add, update, and reorder background slides.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setEditModal({
                          section: "hero",
                          isNew: true,
                          data: {
                            word: "",
                            subWord: "",
                            location: "Kerala, India",
                            description: "",
                            src: "",
                            mediaType: "image",
                            order: (content?.heroSlides?.length || 0) + 1,
                          },
                        })
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-md active:scale-95 cursor-pointer shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Slide</span>
                    </button>
                  </div>

                  {/* Main Hero Headline & Description Form */}
                  <form
                    data-dirty-track="hero-copy"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setSavingAction("hero-copy");
                      const formEl = e.currentTarget;
                      const formData = new FormData(formEl);
                      const payload = {
                        heroTitleLead: formData.get("heroTitleLead") as string,
                        heroTitleAccent: formData.get("heroTitleAccent") as string,
                        heroDescription: formData.get("heroDescription") as string,
                      };
                      try {
                        const res = await fetch("/api/content/about", {
                          method: "PUT",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify(payload),
                        });
                        if (res.ok) {
                          markFormSaved("hero-copy");
                          showToast("Home banner heading & description saved!");
                          loadContent();
                        } else {
                          showToast("Could not save banner heading.", "error");
                        }
                      } catch {
                        showToast("Connection issue while saving banner text.", "error");
                      } finally {
                        setSavingAction(null);
                      }
                    }}
                    className="p-6 rounded-3xl bg-neutral-50/70 border border-[#E9E0D2] space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#8B5E35]">
                        Main Home Banner Heading &amp; Subtitle
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase text-[#183D2B] mb-1">
                          Headline Line 1 (max 70 letters)
                        </label>
                        <input
                          name="heroTitleLead"
                          maxLength={70}
                          defaultValue={content?.about?.heroTitleLead || "Kerala & South India,"}
                          required
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs bg-white focus:border-[#183D2B] outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase text-[#183D2B] mb-1">
                          Headline Line 2 — Gold Italic (max 70 letters)
                        </label>
                        <input
                          name="heroTitleAccent"
                          maxLength={70}
                          defaultValue={content?.about?.heroTitleAccent || "thoughtfully planned around you."}
                          required
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs bg-white focus:border-[#183D2B] outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-[#183D2B] mb-1">
                        Supporting Subtitle (max 190 letters)
                      </label>
                      <textarea
                        name="heroDescription"
                        rows={2}
                        maxLength={190}
                        defaultValue={
                          content?.about?.heroDescription ||
                          "Private, personalised journeys. Handpicked stays. Authentic local experiences. Personally curated by Jibu Thomas."
                        }
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs bg-white focus:border-[#183D2B] outline-none"
                      />
                    </div>
                    <div>
                      <button
                        type="submit"
                        disabled={savingAction === "hero-copy"}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] disabled:opacity-60 text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-sm cursor-pointer"
                      >
                        {savingAction === "hero-copy" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                        <span>{savingAction === "hero-copy" ? "Saving..." : "Save Home Banner Text"}</span>
                      </button>
                    </div>
                  </form>

                  {/* Hero Slides List */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8B5E35]">
                      Background Slides ({content?.heroSlides?.length || 0})
                    </h3>
                    {content?.heroSlides?.map((slide: any, idx: number) => (
                      <div
                        key={slide.slideId}
                        {...getDragProps("heroSlides", idx)}
                        className={`p-5 rounded-2xl border border-[#E9E0D2] bg-[#FFFCF5]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${getDragHighlightClass("heroSlides", idx)}`}
                      >
                        <div className="space-y-1">
                          <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8B5E35]">
                            Slide #{slide.slideId} &bull; {slide.location} &bull;{" "}
                            {slide.mediaType === "video" ? "Video" : "Photo"}
                          </span>
                          <h3 className="text-base font-bold text-[#183D2B]">
                            {slide.word} <span className="italic font-serif font-normal">{slide.subWord}</span>
                          </h3>
                          <p className="text-xs text-[#242424]/75 font-light max-w-xl">
                            {slide.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {renderReorderControls("heroSlides", idx, content?.heroSlides?.length || 0)}
                          <button
                            type="button"
                            onClick={() =>
                              setEditModal({
                                section: "hero",
                                isNew: false,
                                data: { ...slide },
                              })
                            }
                            className="px-4 py-2 rounded-full border border-[#183D2B] text-[#183D2B] hover:bg-[#183D2B] hover:text-white text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
                          >
                            Edit Slide
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteModal({
                                type: "hero",
                                id: String(slide.slideId),
                                title: `Slide #${slide.slideId} (${slide.word})`,
                              })
                            }
                            className="p-2 rounded-full border border-red-200 text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                            title="Delete Slide"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION: ENQUIRIES & LEADS */}
              {activeTab === "enquiries" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#E9E0D2]">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B]">
                        Guest Enquiries &amp; Journey Leads
                      </h2>
                      <p className="text-xs text-[#242424]/70 font-light">
                        Review, manage, and follow up with travellers who submitted bespoke journey requests.
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => loadEnquiries(enquiryStatusFilter)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E9E0D2] text-[#183D2B] text-xs font-semibold hover:bg-[#183D2B]/5 transition-all cursor-pointer"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isLoadingEnquiries ? "animate-spin" : ""}`} />
                        <span>Refresh</span>
                      </button>
                    </div>
                  </div>

                  {/* Filter Badges */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {[
                      { id: "all", label: "All Enquiries" },
                      { id: "new", label: "New" },
                      { id: "in-progress", label: "In Progress" },
                      { id: "contacted", label: "Contacted" },
                      { id: "confirmed", label: "Confirmed" },
                      { id: "archived", label: "Archived" },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => {
                          setEnquiryStatusFilter(f.id);
                          loadEnquiries(f.id);
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          enquiryStatusFilter === f.id
                            ? "bg-[#183D2B] text-white shadow-sm"
                            : "bg-[#FFFCF5] border border-[#E9E0D2] text-[#242424]/70 hover:border-[#183D2B]"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  {/* Enquiries Listing */}
                  {isLoadingEnquiries ? (
                    <div className="py-16 text-center text-xs text-[#183D2B] font-semibold">
                      <div className="w-6 h-6 rounded-full border-2 border-[#183D2B] border-t-transparent animate-spin mx-auto mb-2" />
                      Loading guest enquiries...
                    </div>
                  ) : enquiries.length === 0 ? (
                    <div className="p-10 rounded-2xl bg-[#FFFCF5] border border-[#E9E0D2] text-center space-y-2">
                      <Inbox className="w-8 h-8 text-[#8B5E35] mx-auto opacity-60" />
                      <h4 className="text-sm font-serif font-bold text-[#183D2B]">
                        No Enquiries Found
                      </h4>
                      <p className="text-xs text-[#242424]/60 max-w-sm mx-auto font-light">
                        When travellers submit requests through the Plan Your Journey forms, their details and travel preferences will appear here.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {enquiries.map((enq) => {
                        const cleanPhone = (enq.phone || "").replace(/[^0-9]/g, "");
                        const waLink = cleanPhone
                          ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hello ${enq.fullName}, this is Jibu Thomas from Journeys by Jibu. I received your bespoke journey request and would love to consult with you.`)}`
                          : null;

                        return (
                          <div
                            key={enq._id}
                            className="p-5 sm:p-6 rounded-2xl border border-[#E9E0D2] bg-[#FFFCF5] hover:border-[#8B5E35]/40 transition-all shadow-sm space-y-4"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E9E0D2]">
                              <div>
                                <div className="flex items-center gap-2">
                                  <h3 className="text-base font-bold text-[#183D2B]">
                                    {enq.fullName}
                                  </h3>
                                  <span
                                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                      enq.status === "new"
                                        ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                                        : enq.status === "contacted"
                                        ? "bg-amber-100 text-amber-800 border border-amber-300"
                                        : enq.status === "confirmed"
                                        ? "bg-blue-100 text-blue-800 border border-blue-300"
                                        : "bg-stone-100 text-stone-700 border border-stone-300"
                                    }`}
                                  >
                                    {enq.status}
                                  </span>
                                </div>
                                <span className="text-[11px] text-[#242424]/60 font-light">
                                  Received {new Date(enq.createdAt).toLocaleString()}
                                </span>
                              </div>

                              <div className="flex flex-wrap items-center gap-2">
                                {waLink && (
                                  <a
                                    href={waLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold shadow-sm transition-all"
                                  >
                                    <MessageSquare className="w-3.5 h-3.5 fill-current" />
                                    <span>Reply on WhatsApp</span>
                                  </a>
                                )}
                                <a
                                  href={`mailto:${enq.email}`}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#E9E0D2] bg-white hover:bg-[#183D2B] text-[#183D2B] hover:text-white text-xs font-medium transition-all"
                                >
                                  <span>Email</span>
                                </a>
                                <select
                                  value={enq.status}
                                  onChange={(e) => handleUpdateEnquiryStatus(enq._id, e.target.value)}
                                  className="px-2.5 py-1.5 rounded-full border border-[#E9E0D2] bg-white text-xs text-[#183D2B] font-medium outline-none cursor-pointer"
                                >
                                  <option value="new">Mark New</option>
                                  <option value="in-progress">In Progress</option>
                                  <option value="contacted">Mark Contacted</option>
                                  <option value="confirmed">Mark Confirmed</option>
                                  <option value="archived">Archive</option>
                                </select>
                                <button
                                  onClick={() => handleDeleteEnquiry(enq._id)}
                                  className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                                  title="Delete Enquiry"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                              <div className="p-3 rounded-xl bg-white border border-[#E9E0D2]">
                                <span className="text-[10px] uppercase font-semibold text-[#8B5E35] block">
                                  Contact Phone / WhatsApp
                                </span>
                                <span className="text-[#183D2B] font-medium block mt-0.5">
                                  {enq.phone || "Not specified"}
                                </span>
                              </div>
                              <div className="p-3 rounded-xl bg-white border border-[#E9E0D2]">
                                <span className="text-[10px] uppercase font-semibold text-[#8B5E35] block">
                                  Email Address
                                </span>
                                <span className="text-[#183D2B] font-medium block mt-0.5 break-all">
                                  {enq.email || "Not specified"}
                                </span>
                              </div>
                              <div className="p-3 rounded-xl bg-white border border-[#E9E0D2]">
                                <span className="text-[10px] uppercase font-semibold text-[#8B5E35] block">
                                  Travel Dates &amp; Days
                                </span>
                                <span className="text-[#183D2B] font-medium block mt-0.5">
                                  {enq.travelDates || "Flexible"}{" "}
                                  {enq.approximateDays ? `(${enq.approximateDays})` : ""}
                                </span>
                              </div>
                              <div className="p-3 rounded-xl bg-white border border-[#E9E0D2]">
                                <span className="text-[10px] uppercase font-semibold text-[#8B5E35] block">
                                  Guests / Party
                                </span>
                                <span className="text-[#183D2B] font-medium block mt-0.5">
                                  {enq.guestsCount || `${enq.adultCount || 2} Adults`}
                                </span>
                              </div>
                            </div>

                            {/* Extended 4-step Guided Preferences */}
                            {(enq.accommodationStyle || enq.preferredPace || enq.budgetExpectation || enq.travelRegions?.length > 0 || enq.specialInterests?.length > 0 || enq.mobilityRequirements || enq.dietaryRequirements || enq.countryOrCity || enq.preferredContactMethod) && (
                              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                                {enq.countryOrCity && (
                                  <span className="px-2.5 py-1 rounded-lg bg-[#E9E0D2]/40 text-[#183D2B] border border-[#E9E0D2]">
                                    <strong>From:</strong> {enq.countryOrCity}
                                  </span>
                                )}
                                {enq.preferredContactMethod && (
                                  <span className="px-2.5 py-1 rounded-lg bg-[#E9E0D2]/40 text-[#183D2B] border border-[#E9E0D2] uppercase">
                                    <strong>Prefer:</strong> {enq.preferredContactMethod}
                                  </span>
                                )}
                                {enq.preferredPace && (
                                  <span className="px-2.5 py-1 rounded-lg bg-[#183D2B]/5 text-[#183D2B] border border-[#183D2B]/10">
                                    <strong>Pace:</strong> {enq.preferredPace}
                                  </span>
                                )}
                                {enq.accommodationStyle && (
                                  <span className="px-2.5 py-1 rounded-lg bg-[#183D2B]/5 text-[#183D2B] border border-[#183D2B]/10">
                                    <strong>Stay:</strong> {enq.accommodationStyle}
                                  </span>
                                )}
                                {enq.budgetExpectation && (
                                  <span className="px-2.5 py-1 rounded-lg bg-[#183D2B]/5 text-[#183D2B] border border-[#183D2B]/10">
                                    <strong>Budget:</strong> {enq.budgetCurrency || "GBP"} {enq.budgetExpectation}
                                  </span>
                                )}
                                {enq.mobilityRequirements && (
                                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 border border-amber-200">
                                    <strong>Mobility:</strong> {enq.mobilityRequirements}
                                  </span>
                                )}
                                {enq.dietaryRequirements && (
                                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 border border-amber-200">
                                    <strong>Dietary:</strong> {enq.dietaryRequirements}
                                  </span>
                                )}
                                {enq.travelRegions?.map((r: string) => (
                                  <span
                                    key={`reg-${r}`}
                                    className="px-2.5 py-1 rounded-lg bg-[#183D2B]/10 text-[#183D2B] font-medium"
                                  >
                                    {r}
                                  </span>
                                ))}
                                {enq.specialInterests?.map((item: string) => (
                                  <span
                                    key={item}
                                    className="px-2.5 py-1 rounded-lg bg-[#8B5E35]/10 text-[#8B5E35] border border-[#8B5E35]/20 font-medium"
                                  >
                                    {item}
                                  </span>
                                ))}
                              </div>
                            )}

                            {/* Guest Message */}
                            {enq.message && (
                              <div className="p-3.5 rounded-xl bg-white border border-[#E9E0D2] text-xs text-[#242424]/85 leading-relaxed">
                                <span className="text-[10px] uppercase tracking-wider text-[#8B5E35] font-semibold block mb-1">
                                  Guest Note &amp; Vision:
                                </span>
                                <p className="whitespace-pre-wrap">{enq.message}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* SECTION: CONTACT & CONCIERGE */}
              {activeTab === "contact" && (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-[#E9E0D2]">
                    <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B]">
                      Contact Details & WhatsApp Concierge
                    </h2>
                    <p className="text-xs text-[#242424]/70 font-light">
                      Manage phone numbers, email addresses, WhatsApp concierge numbers, and consultation copy.
                    </p>
                  </div>

                  <form
                    data-dirty-track="contact"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const form = e.target as HTMLFormElement;
                      const formData = new FormData(form);
                      handleSaveContact({
                        whatsappNumber: formData.get("whatsappNumber"),
                        whatsappMessage: formData.get("whatsappMessage"),
                        phoneNumber: formData.get("phoneNumber"),
                        phoneDisplay: formData.get("phoneDisplay"),
                        email: formData.get("email"),
                        address: formData.get("address"),
                        conciergeTitle: formData.get("conciergeTitle"),
                        conciergeSubtitle: formData.get("conciergeSubtitle"),
                        conciergeNote: formData.get("conciergeNote"),
                      });
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-5"
                  >
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                        WhatsApp Number 
                      </label>
                      <input
                        name="whatsappNumber"
                        defaultValue={content?.contactInfo?.whatsappNumber || ""}
                        className="w-full px-4 py-3 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] outline-none text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                        Display Phone Number 
                      </label>
                      <input
                        name="phoneDisplay"
                        defaultValue={content?.contactInfo?.phoneDisplay || ""}
                        className="w-full px-4 py-3 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] outline-none text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                        Direct Dial Phone
                      </label>
                      <input
                        name="phoneNumber"
                        defaultValue={content?.contactInfo?.phoneNumber || ""}
                        placeholder={siteConfig.contact.phoneNumber}
                        className="w-full px-4 py-3 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] outline-none text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                        Official Inquiry Email
                      </label>
                      <input
                        name="email"
                        type="email"
                        defaultValue={content?.contactInfo?.email || ""}
                        className="w-full px-4 py-3 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] outline-none text-xs"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                        Office Address / Home Base
                      </label>
                      <input
                        name="address"
                        defaultValue={content?.contactInfo?.address || ""}
                        className="w-full px-4 py-3 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] outline-none text-xs"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                        Default WhatsApp Greeting Message
                      </label>
                      <input
                        name="whatsappMessage"
                        defaultValue={content?.contactInfo?.whatsappMessage || ""}
                        className="w-full px-4 py-3 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] outline-none text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                        Consultation Heading
                      </label>
                      <input
                        name="conciergeTitle"
                        defaultValue={content?.contactInfo?.conciergeTitle || "Direct Consultation with Jibu Thomas"}
                        className="w-full px-4 py-3 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] outline-none text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                        Consultation Subheading
                      </label>
                      <input
                        name="conciergeSubtitle"
                        defaultValue={content?.contactInfo?.conciergeSubtitle || "Every journey begins with a conversation."}
                        className="w-full px-4 py-3 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] outline-none text-xs"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                        Short Reply Note
                      </label>
                      <input
                        name="conciergeNote"
                        defaultValue={content?.contactInfo?.conciergeNote || "Personalised assistance before, during, and throughout your journey."}
                        className="w-full px-4 py-3 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] outline-none text-xs"
                      />
                    </div>

                    <div className="md:col-span-2 pt-4">
                      <button
                        type="submit"
                        disabled={savingAction === "contact"}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] disabled:opacity-60 text-white text-xs uppercase tracking-widest font-semibold transition-all shadow-md active:scale-95 cursor-pointer"
                      >
                        {savingAction === "contact" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                        <span>{savingAction === "contact" ? "Saving Contact..." : "Save Contact Details"}</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* SECTION: FOOTER & SOCIAL LINKS */}
              {activeTab === "footer" && (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-[#E9E0D2]">
                    <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B]">
                      Footer Information & Social Media Links
                    </h2>
                    <p className="text-xs text-[#242424]/70 font-light">
                      Manage footer branding, company description, and social media links with active/disabled toggles.
                    </p>
                  </div>

                  <form
                    data-dirty-track="footer"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const form = e.target as HTMLFormElement;
                      const formData = new FormData(form);

                      handleSaveFooter({
                        brandName: formData.get("brandName"),
                        tagline: formData.get("tagline"),
                        atelierDescription: formData.get("atelierDescription"),
                        copyrightText: formData.get("copyrightText"),
                        socialLinks: getEditableSocialCards(),
                      });
                    }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                          Brand / Company Name
                        </label>
                        <input
                          name="brandName"
                          defaultValue={content?.footerContent?.brandName || "Journeys by Jibu Thomas"}
                          className="w-full px-4 py-3 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] outline-none text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                          Tagline
                        </label>
                        <input
                          name="tagline"
                          defaultValue={content?.footerContent?.tagline || "Travel, Tailored Around You."}
                          className="w-full px-4 py-3 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] outline-none text-xs"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                          Company Description
                        </label>
                        <textarea
                          rows={2}
                          name="atelierDescription"
                          defaultValue={content?.footerContent?.atelierDescription || ""}
                          className="w-full px-4 py-3 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] outline-none text-xs"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-2">
                          Copyright Notice Text
                        </label>
                        <input
                          name="copyrightText"
                          defaultValue={content?.footerContent?.copyrightText || "© 2026 Journeys by Jibu Thomas. All Rights Reserved."}
                          className="w-full px-4 py-3 rounded-2xl border border-[#E9E0D2] focus:border-[#183D2B] outline-none text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <button
                        type="submit"
                        disabled={savingAction === "footer"}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] disabled:opacity-60 text-white text-xs uppercase tracking-widest font-semibold transition-all shadow-md active:scale-95 cursor-pointer"
                      >
                        {savingAction === "footer" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                        <span>{savingAction === "footer" ? "Saving Footer..." : "Save Footer Details"}</span>
                      </button>
                    </div>
                  </form>

                  {/* FULL CRUD + DISPLAY ORDER FOR FOLLOW OUR JOURNEYS SOCIAL CARDS */}
                  <div className="space-y-5 pt-6 border-t border-[#E9E0D2]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-serif font-bold text-[#183D2B]">
                          Follow Our Journeys — Social Media Cards ({getEditableSocialCards().length})
                        </h3>
                        <p className="text-xs text-[#242424]/70 font-light">
                          Add, edit, delete, toggle visibility, or change display order of the homepage social media cards.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setEditModal({
                            section: "social",
                            isNew: true,
                            data: {
                              id: `social-${Date.now().toString().slice(-4)}`,
                              platform: "",
                              handle: "",
                              caption: "",
                              cta: "Follow Us",
                              iconKey: "instagram",
                              url: "",
                              active: true,
                            },
                          })
                        }
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-md active:scale-95 cursor-pointer shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add Social Card</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {getEditableSocialCards().map((card: any, idx: number, arr: any[]) => (
                        <div
                          key={card.id || idx}
                          className={`p-5 rounded-2xl border border-[#E9E0D2] bg-[#FFFCF5]/60 hover:bg-[#FFFCF5] transition-all flex flex-col justify-between space-y-4 ${
                            card.active ? "" : "opacity-65"
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-md bg-[#183D2B]/10 text-[#183D2B]">
                                #{String(idx + 1).padStart(2, "0")} &bull; {card.iconKey || card.platform}
                              </span>
                              <button
                                type="button"
                                disabled={savingAction === "social-cards"}
                                onClick={() => {
                                  const next = arr.map((c: any, i: number) =>
                                    i === idx ? { ...c, active: !c.active } : c
                                  );
                                  handleUpdateSocialCards(next, card.active ? "Card hidden from homepage." : "Card enabled on homepage.");
                                }}
                                className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full cursor-pointer ${
                                  card.active
                                    ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                                    : "bg-amber-100 text-amber-800 border border-amber-300"
                                }`}
                              >
                                {card.active ? "Active" : "Hidden"}
                              </button>
                            </div>

                            <h4 className="text-base font-serif font-bold text-[#183D2B]">{card.platform}</h4>
                            <p className="text-[11px] font-medium text-[#8B5E35]">
                              {card.handle || "No handle set"}
                            </p>
                            <p className="text-xs text-[#242424]/75 font-light line-clamp-2 leading-relaxed">
                              {card.caption || "No description"}
                            </p>
                            <p className="text-[11px] text-[#242424]/55 truncate">
                              URL: {card.url || "Coming Soon (not linked yet)"}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-[#E9E0D2] flex items-center justify-between gap-2">
                            <div className="inline-flex items-center gap-1 rounded-lg border border-[#E9E0D2] bg-white px-1.5 py-0.5">
                              <span className="text-[10px] font-mono text-[#8B5E35] px-1">
                                #{idx + 1}
                              </span>
                              <button
                                type="button"
                                disabled={idx === 0 || savingAction === "social-cards"}
                                onClick={() => {
                                  const next = [...arr];
                                  [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                                  handleUpdateSocialCards(next, "Social card order updated!");
                                }}
                                className="p-0.5 rounded text-[#183D2B] hover:bg-[#183D2B]/10 disabled:opacity-25 cursor-pointer"
                                title="Move Up"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === arr.length - 1 || savingAction === "social-cards"}
                                onClick={() => {
                                  const next = [...arr];
                                  [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
                                  handleUpdateSocialCards(next, "Social card order updated!");
                                }}
                                className="p-0.5 rounded text-[#183D2B] hover:bg-[#183D2B]/10 disabled:opacity-25 cursor-pointer"
                                title="Move Down"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setEditModal({
                                    section: "social",
                                    isNew: false,
                                    data: { ...card, _index: idx },
                                  })
                                }
                                className="p-1.5 rounded-lg text-[#183D2B] hover:bg-[#183D2B]/10 transition-colors cursor-pointer"
                                title="Edit Social Card"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setDeleteModal({
                                    type: "social",
                                    id: card.id,
                                    title: card.platform,
                                  })
                                }
                                className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                                title="Delete Social Card"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION: BLOG & JOURNAL ARTICLES */}
              {activeTab === "journal" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E9E0D2]">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B]">
                        Blog &amp; Travel Journal Articles
                      </h2>
                      <p className="text-xs text-[#242424]/70 font-light">
                        Publish editorial stories with photo or video covers. Top 5 published items in display order appear on the homepage; all published stories appear on /blog and /journal.
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        setEditModal({
                          section: "journal",
                          isNew: true,
                          data: {
                            id: `dispatch-${Date.now().toString().slice(-4)}`,
                            issueNumber: `Dispatch ${String((content?.journal?.length || 0) + 1).padStart(2, "0")}`,
                            title: "",
                            subtitle: "",
                            category: "Destination Guides",
                            categoryKey: "guides",
                            readTime: "5 min read",
                            date: "Kerala · Travel Guide",
                            image: "",
                            mediaType: "image",
                            summary: "",
                            fullContent: [],
                            takeaways: [],
                            order: (content?.journal?.length || 0) + 1,
                          },
                        })
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-md active:scale-95 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Article</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {(content?.journal || []).map((art: any, idx: number) => {
                      const isVideoArt =
                        art.mediaType === "video" ||
                        (/\.(mp4|webm|mov|m4v)(\?|$)/i.test(String(art.image || "")) || String(art.image || "").includes("/video/"));
                      return (
                      <div
                        key={art.id || art._id || idx}
                        {...getDragProps("journal", idx)}
                        className={`rounded-3xl bg-white border border-[#E9E0D2] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between ${getDragHighlightClass("journal", idx)}`}
                      >
                        <div className="relative h-44 w-full bg-[#183D2B] overflow-hidden">
                          {isVideoArt ? (
                            <video
                              src={art.image}
                              autoPlay
                              muted
                              loop
                              playsInline
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <img
                              src={art.image || "/images/generated/tea-plantation-approach.webp"}
                              alt={art.title}
                              className="w-full h-full object-cover"
                            />
                          )}
                          <div className="absolute top-3 left-3 flex items-center gap-1.5">
                            <span className="bg-[#183D2B]/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] uppercase font-semibold text-white tracking-wider">
                              Dispatch {String(idx + 1).padStart(2, "0")}
                            </span>
                            {isVideoArt && (
                              <span className="bg-[#8B5E35]/95 px-2 py-0.5 rounded-full text-[9px] uppercase font-bold text-white tracking-wider">
                                VIDEO
                              </span>
                            )}
                          </div>
                          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full text-[10px] text-white">
                            {art.readTime || "5 min read"}
                          </div>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                          <div>
                            <span className="text-[10px] uppercase tracking-wider text-[#8B5E35] font-semibold block mb-1">
                              {art.category || "Journal"} &bull; {art.date || "Dispatch"}
                            </span>
                            <h3 className="text-base font-serif font-bold text-[#183D2B] leading-snug line-clamp-2">
                              {art.title}
                            </h3>
                            <p className="text-xs text-[#242424]/75 font-light line-clamp-3 mt-2 leading-relaxed">
                              {art.summary}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-[#E9E0D2]/70 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              {renderReorderControls("journal", idx, content?.journal?.length || 0)}
                              <button
                                type="button"
                                onClick={() => handleTogglePublishStatus("journal", art)}
                                className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full cursor-pointer ${
                                  art.status === "draft"
                                    ? "bg-amber-100 text-amber-800 border border-amber-300"
                                    : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                                }`}
                              >
                                {art.status === "draft" ? "Hidden Draft" : "Visible"}
                              </button>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() =>
                                  setEditModal({
                                    section: "journal",
                                    isNew: false,
                                    data: {
                                      ...art,
                                      mediaType: isVideoArt ? "video" : "image",
                                    },
                                  })
                                }
                                className="p-2 rounded-xl text-[#183D2B] hover:bg-[#183D2B]/10 transition-colors cursor-pointer"
                                title="Edit Article"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() =>
                                  setDeleteModal({
                                    type: "journal",
                                    id: art.id || art._id,
                                    title: art.title,
                                  })
                                }
                                className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                                title="Delete Article"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      );
                    })}
                  </div>
                </div>
              )}





              {/* SECTION: FREQUENTLY ASKED QUESTIONS (FAQ) */}
              {activeTab === "faq" && (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-[#E9E0D2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#183D2B]">
                        Frequently Asked Questions (FAQ)
                      </h2>
                      <p className="text-xs text-[#242424]/70 font-light">
                        Add, edit, reorder, or remove guest questions and detailed answers. Changes are live immediately.
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        setEditModal({
                          section: "faq",
                          isNew: true,
                          data: {
                            question: "",
                            answer: "",
                            category: "General",
                            order: (content?.faqs?.length || 0) + 1,
                          },
                        })
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-md active:scale-95 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Question</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {(content?.faqs || []).map((faq: any, idx: number) => (
                      <div
                        key={faq.id || faq._id || idx}
                        {...getDragProps("faqs", idx)}
                        className={`p-5 sm:p-6 rounded-2xl border border-[#E9E0D2] bg-white hover:border-[#8B5E35]/40 transition-all shadow-sm hover:shadow-md space-y-3 ${getDragHighlightClass("faqs", idx)}`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className="w-7 h-7 rounded-full bg-[#183D2B]/5 text-[#183D2B] font-serif font-bold text-xs flex items-center justify-center shrink-0">
                              {(idx + 1).toString().padStart(2, "0")}
                            </span>
                            {faq.category && (
                              <span className="px-2.5 py-1 rounded-full bg-[#8B5E35]/10 text-[#8B5E35] text-[10px] uppercase tracking-wider font-semibold">
                                {faq.category}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => handleTogglePublishStatus("faq", faq)}
                              className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full cursor-pointer ${
                                faq.status === "draft"
                                  ? "bg-amber-100 text-amber-800 border border-amber-300"
                                  : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                              }`}
                            >
                              {faq.status === "draft" ? "Hidden Draft" : "Visible"}
                            </button>
                          </div>

                          <div className="flex items-center gap-2 self-end sm:self-auto">
                            {renderReorderControls("faqs", idx, content?.faqs?.length || 0)}
                            <button
                              onClick={() =>
                                setEditModal({
                                  section: "faq",
                                  isNew: false,
                                  data: { ...faq },
                                })
                              }
                              className="p-2 rounded-xl text-[#183D2B] hover:bg-[#183D2B]/10 transition-colors cursor-pointer"
                              title="Edit Question"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() =>
                                setDeleteModal({
                                  type: "faq",
                                  id: faq.id || faq._id,
                                  title: faq.question,
                                })
                              }
                              className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                              title="Delete Question"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-base sm:text-lg font-medium text-[#183D2B] leading-snug">
                            {faq.question}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#242424]/80 font-light mt-2 leading-relaxed bg-[#FFFCF5] p-3.5 rounded-xl border border-[#E9E0D2]/60">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* EDIT / CREATE MODAL (Mobile Bottom-Sheet & Desktop Centered Dialog) */}
      {editModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-hidden">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl border border-[#E9E0D2] max-w-2xl w-full max-h-[92dvh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* STICKY HEADER - NEVER CUT OFF ON ANY SCREEN */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#E9E0D2] shrink-0 bg-white">
              <div className="min-w-0 pr-2">
                <h3 className="text-lg sm:text-xl font-serif font-bold text-[#183D2B] truncate">
                  {editModal.isNew
                    ? `Add ${MODAL_SECTION_LABELS[editModal.section] || editModal.section}`
                    : `Edit ${MODAL_SECTION_LABELS[editModal.section] || editModal.section}`}
                </h3>
                <p className="text-[11px] text-[#242424]/60 font-light mt-0.5">
                  Updates appear on your website right away once you tap Save.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditModal(null)}
                className="p-2.5 rounded-full text-[#242424]/60 hover:text-[#183D2B] hover:bg-[#183D2B]/5 transition-colors cursor-pointer shrink-0"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* SCROLLABLE FORM BODY & STICKY FOOTER */}
            <form onSubmit={handleSaveEntity} className="flex flex-col flex-1 min-h-0 overflow-hidden">
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {/* Universal Visibility Bar */}
              {["destination", "experience", "journey", "stay", "review", "journal", "faq"].includes(editModal.section) && (
                <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FFFCF5] border border-[#E9E0D2]">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#8B5E35] font-semibold block">
                      Website Visibility
                    </span>
                    <span className="text-xs text-[#242424]/75 font-light">
                      Hidden drafts stay saved privately here and will not show on your live site.
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {(["published", "draft"] as const).map((st) => {
                      const active = (editModal.data.status || "published") === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          onClick={() =>
                            setEditModal({
                              ...editModal,
                              data: { ...editModal.data, status: st },
                            })
                          }
                          className={`px-3.5 py-2 rounded-full text-[11px] uppercase tracking-wider font-semibold cursor-pointer border transition-colors ${
                            active
                              ? st === "published"
                                ? "bg-emerald-700 text-white border-emerald-700"
                                : "bg-amber-600 text-white border-amber-600"
                              : "bg-white text-[#242424]/70 border-[#E9E0D2]"
                          }`}
                        >
                          {st === "published" ? "Visible" : "Hidden Draft"}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Destination Form Fields */}
              {editModal.section === "destination" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Destination Name *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={60}
                        value={editModal.data.name || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, name: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                      <FieldLimitMeta value={editModal.data.name} max={60} hint="Keep place names brief" />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        State *
                      </label>
                      <select
                        value={editModal.data.state || "Kerala"}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, state: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      >
                        <option value="Kerala">Kerala</option>
                        <option value="Tamil Nadu">Tamil Nadu</option>
                        <option value="Karnataka">Karnataka</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Geographic Region * (e.g. Western Ghats Highlands)
                    </label>
                    <input
                      type="text"
                      required
                      value={editModal.data.region || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, region: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Short Atmosphere Line * (1 line on cards)
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={110}
                      value={editModal.data.shortVibe || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, shortVibe: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta
                      value={editModal.data.shortVibe}
                      max={110}
                      hint="Under 90 letters looks neatest on destination cards"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Full Overview Description *
                    </label>
                    <textarea
                      rows={3}
                      required
                      maxLength={1200}
                      value={editModal.data.overview || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, overview: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta
                      value={editModal.data.overview}
                      max={1200}
                      hint="Cards show a short preview with a link to the full guide"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Highlights (Separate with commas)
                    </label>
                    <input
                      type="text"
                      value={
                        Array.isArray(editModal.data.highlights)
                          ? editModal.data.highlights.join(", ")
                          : editModal.data.highlights || ""
                      }
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: {
                            ...editModal.data,
                            highlights: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                          },
                        })
                      }
                      placeholder="Private Tea Estate Walks, Top Station Sunrise Vistas"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Best Time to Visit
                      </label>
                      <input
                        type="text"
                        value={editModal.data.bestTimeToVisit || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, bestTimeToVisit: e.target.value },
                          })
                        }
                        placeholder="e.g. October to March"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Suggested Duration
                      </label>
                      <input
                        type="text"
                        value={editModal.data.suggestedDuration || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, suggestedDuration: e.target.value },
                          })
                        }
                        placeholder="e.g. 2 to 3 Nights"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Practical Routing Guidance (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={editModal.data.practicalGuidance || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, practicalGuidance: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                  </div>

                  <div>
                    <MediaUploaderWithPreview
                      label="Destination Cover Photo *"
                      value={editModal.data.image || ""}
                      onChange={({ url }) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, image: url },
                        })
                      }
                      onClear={() =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, image: "" },
                        })
                      }
                    />
                  </div>
                </>
              )}

              {/* Experience Form Fields */}
              {editModal.section === "experience" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Experience Title *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={75}
                      value={editModal.data.title || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, title: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta value={editModal.data.title} max={75} hint="Clear, concise title for cards" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Ideal Duration * (e.g. 2 to 3 Nights)
                      </label>
                      <input
                        type="text"
                        required
                        value={editModal.data.idealDuration || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, idealDuration: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Locations * (e.g. Alleppey &bull; Kumarakom)
                      </label>
                      <input
                        type="text"
                        required
                        value={editModal.data.locations || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, locations: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Experience Description *
                    </label>
                    <textarea
                      rows={3}
                      required
                      maxLength={1200}
                      value={editModal.data.description || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, description: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta
                      value={editModal.data.description}
                      max={1200}
                      hint="Long descriptions neatly link to the full experience page"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Highlights (Separate with commas)
                    </label>
                    <input
                      type="text"
                      value={
                        Array.isArray(editModal.data.highlights)
                          ? editModal.data.highlights.join(", ")
                          : editModal.data.highlights || ""
                      }
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: {
                            ...editModal.data,
                            highlights: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                          },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Suitability (Optional)
                      </label>
                      <input
                        type="text"
                        value={editModal.data.suitability || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, suitability: e.target.value },
                          })
                        }
                        placeholder="e.g. Couples, families, gentle pacing"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Seasonality (Optional)
                      </label>
                      <input
                        type="text"
                        value={editModal.data.seasonality || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, seasonality: e.target.value },
                          })
                        }
                        placeholder="e.g. October to April"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Booking Conditions / Practical Note (Optional)
                    </label>
                    <input
                      type="text"
                      value={editModal.data.bookingConditions || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, bookingConditions: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                  </div>

                  <div>
                    <MediaUploaderWithPreview
                      label="Experience Cover Photo *"
                      value={editModal.data.image || ""}
                      onChange={({ url }) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, image: url },
                        })
                      }
                      onClear={() =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, image: "" },
                        })
                      }
                    />
                  </div>
                </>
              )}

              {/* Journey Form Fields */}
              {editModal.section === "journey" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Journey Title *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={75}
                      value={editModal.data.title || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, title: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta value={editModal.data.title} max={75} hint="Fits cleanly inside journey square cards" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Route * (e.g. KOCHI &bull; MUNNAR &bull; ALLEPPEY)
                      </label>
                      <input
                        type="text"
                        required
                        value={editModal.data.route || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, route: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Duration * (e.g. 10 Days &bull; 9 Nights)
                      </label>
                      <input
                        type="text"
                        required
                        value={editModal.data.duration || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, duration: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Short Tagline * (1 line)
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={editModal.data.shortVibe || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, shortVibe: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta value={editModal.data.shortVibe} max={100} />
                  </div>

                  <div>
                    <MediaUploaderWithPreview
                      label="Journey Route Photo *"
                      value={editModal.data.image || ""}
                      onChange={({ url }) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, image: url },
                        })
                      }
                      onClear={() =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, image: "" },
                        })
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Overview Description *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={editModal.data.overview || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, overview: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Stay Style
                      </label>
                      <input
                        type="text"
                        value={editModal.data.stayStyle || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, stayStyle: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Best Suited For
                      </label>
                      <input
                        type="text"
                        value={editModal.data.bestFor || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, bestFor: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Handpicked Stay Form Fields */}
              {editModal.section === "stay" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Property / Stay Name *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={75}
                        value={editModal.data.name || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, name: e.target.value },
                          })
                        }
                        placeholder="e.g. Tea Bungalow Retreat"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                      <FieldLimitMeta value={editModal.data.name} max={75} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Stay Type *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={45}
                        value={editModal.data.category || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, category: e.target.value },
                          })
                        }
                        placeholder="e.g. Heritage Bungalow, Backwater Villa"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                      <FieldLimitMeta value={editModal.data.category} max={45} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Location * (e.g. Munnar, Kerala)
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={60}
                      value={editModal.data.location || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, location: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta value={editModal.data.location} max={60} />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Short Tagline * (1 line on stay cards)
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={105}
                      value={editModal.data.shortVibe || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, shortVibe: e.target.value },
                        })
                      }
                      placeholder="e.g. Quiet hilltop colonial house above mist-draped tea gardens"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta
                      value={editModal.data.shortVibe}
                      max={105}
                      hint="Best kept under 90 letters so all stay cards line up evenly"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Full Description *
                    </label>
                    <textarea
                      rows={3}
                      required
                      maxLength={1000}
                      value={editModal.data.description || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, description: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta
                      value={editModal.data.description}
                      max={1000}
                      hint="Cards show 3 lines with a 'View Stay Details' popup for longer text"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Stay Highlights (Optional — separate with commas)
                    </label>
                    <input
                      type="text"
                      value={
                        Array.isArray(editModal.data.highlights)
                          ? editModal.data.highlights.join(", ")
                          : editModal.data.highlights || ""
                      }
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: {
                            ...editModal.data,
                            highlights: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          },
                        })
                      }
                      placeholder="e.g. Veranda Breakfast, Private Estate Walks, Quiet Rooms"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                  </div>

                  <div>
                    <MediaUploaderWithPreview
                      label="Stay Photo *"
                      value={editModal.data.image || ""}
                      onChange={({ url }) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, image: url },
                        })
                      }
                      onClear={() =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, image: "" },
                        })
                      }
                    />
                  </div>
                </>
              )}

              {/* Service Form Fields */}
              {editModal.section === "service" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Service Title *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={editModal.data.title || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, title: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                      <FieldLimitMeta value={editModal.data.title} max={100} hint="Keep titles clear and scannable" />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Service Number (e.g. 01, 02)
                      </label>
                      <input
                        type="text"
                        value={editModal.data.number || "01"}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, number: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Short Tagline * (1 line)
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={editModal.data.shortVibe || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, shortVibe: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta value={editModal.data.shortVibe} max={100} />
                  </div>

                  <div>
                    <MediaUploaderWithPreview
                      label="Service Feature Photo *"
                      value={editModal.data.image || ""}
                      onChange={({ url }) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, image: url },
                        })
                      }
                      onClear={() =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, image: "" },
                        })
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Full Description *
                    </label>
                    <textarea
                      rows={3}
                      required
                      maxLength={700}
                      value={editModal.data.description || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, description: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta
                      value={editModal.data.description}
                      max={700}
                      hint="Long descriptions neatly show a 'View Full Details' button"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Key Highlights / Inclusions (One point per line)
                    </label>
                    <textarea
                      rows={4}
                      value={
                        Array.isArray(editModal.data.points)
                          ? editModal.data.points.join("\n")
                          : editModal.data.points || ""
                      }
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: {
                            ...editModal.data,
                            points: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean),
                          },
                        })
                      }
                      placeholder="Pristine AC fleet with seasoned chauffeurs&#10;Complimentary Wi-Fi and chilled water"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                  </div>
                </>
              )}

              {/* Review Form Fields */}
              {editModal.section === "review" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Guest Name *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={60}
                        value={editModal.data.author || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, author: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        City / Country * (e.g. Edinburgh, UK)
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={60}
                        value={editModal.data.location || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, location: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Star Rating
                      </label>
                      <select
                        value={editModal.data.rating || 5}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, rating: Number(e.target.value) },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none bg-white"
                      >
                        <option value={5}>5 Stars</option>
                        <option value={4}>4 Stars</option>
                        <option value={3}>3 Stars</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Date / Time Shown (e.g. October 2026)
                      </label>
                      <input
                        type="text"
                        maxLength={40}
                        value={editModal.data.relativeTime || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, relativeTime: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Guest Review Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      maxLength={1200}
                      value={editModal.data.text || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, text: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta
                      value={editModal.data.text}
                      max={1200}
                      hint="Long reviews neatly show a 'Read full reflection' popup so all cards match"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Your Reply (Optional)
                    </label>
                    <textarea
                      rows={2}
                      maxLength={500}
                      value={editModal.data.ownerResponse?.text || editModal.data.ownerResponseText || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, ownerResponseText: e.target.value },
                        })
                      }
                      placeholder="Thank you for sharing your journey..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#FFFCF5] border border-[#E9E0D2] space-y-3">
                    <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-[#183D2B]">
                      <input
                        type="checkbox"
                        checked={editModal.data.isVerifiedGenuine !== false}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, isVerifiedGenuine: e.target.checked },
                          })
                        }
                        className="w-4 h-4 rounded text-[#183D2B]"
                      />
                      <span>Show verified review badge on website</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Where it came from (e.g. Google Review)"
                        value={editModal.data.sourceLabel || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, sourceLabel: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2 rounded-xl border border-[#E9E0D2] text-xs outline-none bg-white"
                      />
                      <input
                        type="url"
                        placeholder="Direct link to review (optional)"
                        value={editModal.data.sourceUrl || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, sourceUrl: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2 rounded-xl border border-[#E9E0D2] text-xs outline-none bg-white"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Hero Slide Form Fields */}
              {editModal.section === "hero" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Main Word *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={24}
                        value={editModal.data.word || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, word: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                      <FieldLimitMeta value={editModal.data.word} max={24} />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Italic Sub-Word
                      </label>
                      <input
                        type="text"
                        maxLength={28}
                        value={editModal.data.subWord || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, subWord: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                      <FieldLimitMeta value={editModal.data.subWord} max={28} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Location Tag
                    </label>
                    <input
                      type="text"
                      maxLength={45}
                      value={editModal.data.location || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, location: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta value={editModal.data.location} max={45} />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Slide Description
                    </label>
                    <textarea
                      rows={2}
                      maxLength={160}
                      value={editModal.data.description || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, description: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta value={editModal.data.description} max={160} />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B]">
                        Slide Media (Photo or Video) *
                      </label>
                      <div className="flex items-center gap-1 p-0.5 rounded-lg bg-neutral-100 border border-[#E9E0D2]">
                        <button
                          type="button"
                          onClick={() =>
                            setEditModal({
                              ...editModal,
                              data: { ...editModal.data, type: "video" },
                            })
                          }
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                            editModal.data.type === "video" || (!editModal.data.type && editModal.data.src?.endsWith(".mp4"))
                              ? "bg-[#183D2B] text-white shadow-xs"
                              : "text-[#242424]/70 hover:text-[#183D2B]"
                          }`}
                        >
                          Video (16MB)
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setEditModal({
                              ...editModal,
                              data: { ...editModal.data, type: "image" },
                            })
                          }
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                            editModal.data.type === "image" || (editModal.data.type !== "video" && !editModal.data.src?.endsWith(".mp4"))
                              ? "bg-[#183D2B] text-white shadow-xs"
                              : "text-[#242424]/70 hover:text-[#183D2B]"
                          }`}
                        >
                          Photo (10MB)
                        </button>
                      </div>
                    </div>

                    <MediaUploaderWithPreview
                      label={
                        editModal.data.type === "video" || (!editModal.data.type && editModal.data.src?.endsWith(".mp4"))
                          ? "Cinematic MP4/WebM Video (up to 16MB) *"
                          : "High-Resolution Photograph (up to 10MB) *"
                      }
                      value={editModal.data.src || ""}
                      mediaType={
                        editModal.data.type === "video" || (!editModal.data.type && editModal.data.src?.endsWith(".mp4"))
                          ? "video"
                          : "image"
                      }
                      maxSizeMb={
                        editModal.data.type === "video" || (!editModal.data.type && editModal.data.src?.endsWith(".mp4"))
                          ? 16
                          : 10
                      }
                      onChange={({ url, type }) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, src: url, type: type || editModal.data.type },
                        })
                      }
                      onClear={() =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, src: "" },
                        })
                      }
                    />
                  </div>
                </>
              )}

              {/* Journal Article Form Fields */}
              {editModal.section === "journal" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Article Headline / Title *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={editModal.data.title || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, title: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                      <FieldLimitMeta value={editModal.data.title} max={100} hint="Keep titles clear and scannable" />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Editorial Subtitle
                      </label>
                      <input
                        type="text"
                        value={editModal.data.subtitle || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, subtitle: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Category
                      </label>
                      <select
                        value={editModal.data.category || "Destination Guides"}
                        onChange={(e) => {
                          const cat = e.target.value;
                          const keyMap: Record<string, string> = {
                            "Destination Guides": "guides",
                            "Travel Tips & Planning": "tips",
                            "Culture & Local Stories": "culture",
                            "Seasonal Travel Inspiration": "seasons",
                          };
                          setEditModal({
                            ...editModal,
                            data: {
                              ...editModal.data,
                              category: cat,
                              categoryKey: keyMap[cat] || "guides",
                            },
                          });
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none bg-white"
                      >
                        <option value="Destination Guides">Destination Guides</option>
                        <option value="Travel Tips & Planning">Travel Tips &amp; Planning</option>
                        <option value="Culture & Local Stories">Culture &amp; Local Stories</option>
                        <option value="Seasonal Travel Inspiration">Seasonal Travel Inspiration</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Issue / Dispatch Label
                      </label>
                      <input
                        type="text"
                        value={editModal.data.issueNumber || "Dispatch 01"}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, issueNumber: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Reading Time
                      </label>
                      <input
                        type="text"
                        value={editModal.data.readTime || "5 min read"}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, readTime: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Date / Region Tag
                      </label>
                      <input
                        type="text"
                        value={editModal.data.date || "Destination Guide • Highlands"}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, date: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#183D2B]">
                          Cover Media Type *
                        </span>
                        <div className="inline-flex rounded-full border border-[#E9E0D2] bg-neutral-50 p-1">
                          <button
                            type="button"
                            onClick={() =>
                              setEditModal({
                                ...editModal,
                                data: { ...editModal.data, mediaType: "image" },
                              })
                            }
                            className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-colors ${
                              editModal.data.mediaType !== "video"
                                ? "bg-[#183D2B] text-white"
                                : "text-[#242424]/70 hover:text-[#183D2B]"
                            }`}
                          >
                            Photo Cover
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setEditModal({
                                ...editModal,
                                data: { ...editModal.data, mediaType: "video" },
                              })
                            }
                            className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer transition-colors ${
                              editModal.data.mediaType === "video"
                                ? "bg-[#183D2B] text-white"
                                : "text-[#242424]/70 hover:text-[#183D2B]"
                            }`}
                          >
                            Video Cover
                          </button>
                        </div>
                      </div>
                      <MediaUploaderWithPreview
                        label={editModal.data.mediaType === "video" ? "Article Cover Video (MP4 / WebM) *" : "Article Cover Photo *"}
                        mediaType={editModal.data.mediaType === "video" ? "video" : "image"}
                        value={editModal.data.image || ""}
                        onChange={({ url, type }) =>
                          setEditModal({
                            ...editModal,
                            data: {
                              ...editModal.data,
                              image: url,
                              mediaType: type || (editModal.data.mediaType === "video" ? "video" : "image"),
                            },
                          })
                        }
                        onClear={() =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, image: "" },
                          })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Short Story Summary *
                    </label>
                    <textarea
                      rows={3}
                      required
                      maxLength={280}
                      value={editModal.data.summary || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, summary: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta value={editModal.data.summary} max={280} hint="Shown as preview text on story cards" />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Full Article Paragraphs (One paragraph per line)
                    </label>
                    <textarea
                      rows={6}
                      value={
                        Array.isArray(editModal.data.fullContent)
                          ? editModal.data.fullContent.join("\n\n")
                          : editModal.data.fullContent || ""
                      }
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: {
                            ...editModal.data,
                            fullContent: e.target.value
                              .split("\n")
                              .map((s: string) => s.trim())
                              .filter(Boolean),
                          },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none font-sans"
                      placeholder="Enter each article paragraph separated by blank lines..."
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Discerning Traveller Takeaways (One point per line)
                    </label>
                    <textarea
                      rows={3}
                      value={
                        Array.isArray(editModal.data.takeaways)
                          ? editModal.data.takeaways.join("\n")
                          : editModal.data.takeaways || ""
                      }
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: {
                            ...editModal.data,
                            takeaways: e.target.value
                              .split("\n")
                              .map((s: string) => s.trim())
                              .filter(Boolean),
                          },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      placeholder="e.g. Best Time: October through March&#10;Stay in authentic restored planters' bungalows"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Author
                      </label>
                      <input
                        type="text"
                        value={editModal.data.author || "Jibu Thomas"}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, author: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Published Date
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 2026-03-15"
                        value={editModal.data.publishedDate || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, publishedDate: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Updated Date
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 2026-10-01"
                        value={editModal.data.updatedDate || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, updatedDate: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* FAQ Form Fields */}
              {editModal.section === "faq" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Question *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={140}
                      value={editModal.data.question || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, question: e.target.value },
                        })
                      }
                      placeholder="e.g. How does private chauffeur-driven travel work?"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none font-medium text-[#183D2B]"
                    />
                    <FieldLimitMeta value={editModal.data.question} max={140} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Category Tag
                      </label>
                      <input
                        type="text"
                        maxLength={40}
                        value={editModal.data.category || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, category: e.target.value },
                          })
                        }
                        placeholder="e.g. Logistics & Transport, Planning & Pacing"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                      <FieldLimitMeta value={editModal.data.category} max={40} />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Display Order
                      </label>
                      <input
                        type="number"
                        value={editModal.data.order ?? 1}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, order: Number(e.target.value) },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Detailed Answer *
                    </label>
                    <textarea
                      rows={5}
                      required
                      maxLength={650}
                      value={editModal.data.answer || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, answer: e.target.value },
                        })
                      }
                      placeholder="Enter the complete, thoughtful answer for your guests..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none leading-relaxed"
                    />
                    <FieldLimitMeta value={editModal.data.answer} max={650} />
                  </div>
                </>
              )}

              {editModal.section === "social" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Platform Name *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={32}
                        placeholder="e.g. Instagram, Facebook, YouTube"
                        value={editModal.data.platform || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, platform: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                      <FieldLimitMeta value={editModal.data.platform} max={32} />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Icon Style
                      </label>
                      <select
                        value={editModal.data.iconKey || "globe"}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, iconKey: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none bg-white"
                      >
                        <option value="instagram">Instagram</option>
                        <option value="facebook">Facebook</option>
                        <option value="youtube">YouTube</option>
                        <option value="whatsapp">WhatsApp</option>
                        <option value="x">X (Twitter)</option>
                        <option value="threads">Threads</option>
                        <option value="globe">Website / Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Handle / Subtitle
                      </label>
                      <input
                        type="text"
                        maxLength={50}
                        placeholder="e.g. @journeysbyjibuthomas"
                        value={editModal.data.handle || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, handle: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                      <FieldLimitMeta value={editModal.data.handle} max={50} />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Button Label
                      </label>
                      <input
                        type="text"
                        maxLength={30}
                        placeholder="e.g. Follow Stories, Visit Page"
                        value={editModal.data.cta || ""}
                        onChange={(e) =>
                          setEditModal({
                            ...editModal,
                            data: { ...editModal.data, cta: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                      />
                      <FieldLimitMeta value={editModal.data.cta} max={30} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Profile Link (leave blank until profile is live)
                    </label>
                    <input
                      type="url"
                      placeholder="https://instagram.com/journeysbyjibuthomas"
                      value={editModal.data.url || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, url: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Card Description *
                    </label>
                    <textarea
                      rows={3}
                      required
                      maxLength={220}
                      placeholder="Describe what guests see on this channel..."
                      value={editModal.data.caption || ""}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, caption: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E0D2] text-xs focus:border-[#183D2B] outline-none"
                    />
                    <FieldLimitMeta
                      value={editModal.data.caption}
                      max={220}
                      hint="Long descriptions automatically show a Read more popup"
                    />
                  </div>

                  <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-medium text-[#183D2B]">
                    <input
                      type="checkbox"
                      checked={editModal.data.active !== false}
                      onChange={(e) =>
                        setEditModal({
                          ...editModal,
                          data: { ...editModal.data, active: e.target.checked },
                        })
                      }
                      className="w-4 h-4 rounded text-[#183D2B]"
                    />
                    <span>Show card on Homepage (&ldquo;Follow Our Journeys&rdquo;)</span>
                  </label>
                </>
              )}

              </div>

              {/* STICKY FOOTER - ALWAYS ACCESSIBLE */}
              <div className="flex items-center justify-end gap-3 p-4 sm:p-5 border-t border-[#E9E0D2] bg-neutral-50/80 shrink-0">
                <button
                  type="button"
                  disabled={savingAction === "modal"}
                  onClick={() => setEditModal(null)}
                  className="px-4 py-2 rounded-full border border-[#E9E0D2] bg-white text-xs font-semibold text-[#242424]/70 hover:bg-neutral-100 transition-colors cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUploadingPhoto || savingAction === "modal"}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#183D2B] hover:bg-[#8B5E35] disabled:opacity-60 text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  {savingAction === "modal" && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{savingAction === "modal" ? "Saving..." : "Save Changes"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E9E0D2] max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-4">
            <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
              <Trash2 className="w-5 h-5" />
            </div>

              <div>
                <h3 className="text-lg font-serif font-bold text-[#183D2B]">
                  Remove {MODAL_SECTION_LABELS[deleteModal.type] || deleteModal.type}?
                </h3>
                <p className="text-xs text-[#242424]/70 font-light mt-1 leading-relaxed">
                  Are you sure you want to remove &ldquo;{deleteModal.title}&rdquo;? It will be removed from your live website right away.
                </p>
              </div>

            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                disabled={savingAction === "delete"}
                onClick={() => setDeleteModal(null)}
                className="px-4 py-2 rounded-full border border-[#E9E0D2] text-xs font-semibold text-[#242424]/70 hover:bg-black/5 transition-colors cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingAction === "delete"}
                onClick={confirmDelete}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-xs uppercase tracking-wider font-semibold transition-all shadow-md active:scale-95 cursor-pointer"
              >
                {savingAction === "delete" && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{savingAction === "delete" ? "Deleting..." : "Confirm Delete"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

