"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { INITIAL_FAQS, FAQItem } from "@/lib/seedData";
import { buildWhatsAppUrl, isPubliclyPublished, resolveContactInfo } from "@/lib/businessConfig";
import { HeadingReveal, TextReveal, StaggerItem } from "./motion/EditorialReveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

export default function FAQ() {
  const content = useWebsiteContent();
  const contact = resolveContactInfo(content?.contactInfo);
  const whatsAppHref = buildWhatsAppUrl(
    contact,
    "Hello Jibu, I have a question regarding planning a Kerala journey."
  );

  const faqs: FAQItem[] = useMemo(() => {
    const raw =
      content?.faqs && content.faqs.length > 0 ? content.faqs : INITIAL_FAQS;
    return raw.filter((item: any) => isPubliclyPublished(item)).slice(0, 5);
  }, [content?.faqs]);

  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  if (faqs.length === 0) return null;

  return (
    <section
      id="faq"
      className="pt-12 sm:pt-16 md:pt-20 pb-20 sm:pb-24 md:pb-28 bg-[#FFFCF5] relative overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 sm:pb-6 border-b border-[#E9E0D2]">
            <div className="space-y-2.5">
              <TextReveal>
                <span className="text-[11px] font-sans tracking-[0.22em] uppercase text-[#8B5E35] font-medium block">
                  Common Questions
                </span>
              </TextReveal>
              <HeadingReveal delay={0.08}>
                <h2 className="editorial-heading text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl">
                  Common Questions Before <span className="editorial-accent">You Travel</span>
                </h2>
              </HeadingReveal>
            </div>
            <TextReveal delay={0.14} className="self-start md:self-end">
              <p className="text-xs sm:text-sm font-light text-[#242424]/75 max-w-sm leading-relaxed">
                Helpful clarity on pacing, private drivers, stays, and how journeys are arranged.
              </p>
            </TextReveal>
          </div>
        </div>

        {/* Plain Editorial Accordion */}
        <div className="divide-y divide-[#E9E0D2] border-y border-[#E9E0D2]">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id;
            const itemNumber = (index + 1).toString().padStart(2, "0");

            return (
              <StaggerItem key={faq.id} index={index}>
                <div className="py-5 sm:py-6">
                  <button
                    type="button"
                    suppressHydrationWarning
                    aria-expanded={isOpen}
                    onClick={() => toggleFAQ(faq.id)}
                    className="relative w-full text-left flex items-start justify-between gap-4 cursor-pointer group pl-0 hover:pl-3 transition-[padding] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <span
                      className={`absolute left-0 top-1 bottom-1 w-[2px] bg-[#8B5E35] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] origin-top ${
                        isOpen ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
                      }`}
                    />
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-serif italic text-sm text-[#8B5E35] shrink-0">
                        {itemNumber}
                      </span>
                      <h3 className="font-serif text-lg sm:text-2xl font-normal text-[#183D2B] group-hover:text-[#8B5E35] transition-colors leading-snug">
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`mt-1 w-7 h-7 rounded-full border border-[#E9E0D2] flex items-center justify-center shrink-0 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen
                          ? "rotate-180 bg-[#183D2B] border-[#183D2B] text-white"
                          : "text-[#183D2B] group-hover:border-[#8B5E35] group-hover:text-[#8B5E35]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 pb-1 pl-8 sm:pl-11 text-[#242424]/80 text-xs sm:text-sm md:text-[15px] font-light leading-relaxed max-w-3xl">
                          <p>{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </div>

        {/* Quiet Editorial Assistance Row */}
        <TextReveal delay={0.12}>
          <div className="mt-10 sm:mt-12 p-6 sm:p-8 rounded-xl bg-[#F4EDE2]/75 border border-[#E9E0D2] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#8B5E35] font-medium block">
                Have a specific question?
              </span>
              <h4 className="font-serif text-xl sm:text-2xl font-normal text-[#183D2B]">
                Speak directly with Jibu Thomas
              </h4>
              <p className="text-xs sm:text-sm text-[#242424]/75 font-light max-w-xl">
                Personal answers matched to your travel window, group needs, and South India route.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
              <Link
                href="/plan-your-journey"
                className="btn-kinetic group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#183D2B] text-[#FFFCF5] text-xs font-semibold uppercase tracking-[0.18em]"
              >
                <span>Plan Your Journey</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#183D2B]/25 hover:bg-[#183D2B]/5 text-[#183D2B] text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-4 h-4 fill-[#25D366]" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        </TextReveal>
      </div>
    </section>
  );
}
