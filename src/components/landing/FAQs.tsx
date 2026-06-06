"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import FadeInUp from "./FadeInUp";
import {
  TRANSITION,
  TRANSITION_FAST,
  accordionVariants,
} from "@/lib/animations";

const faqs = [
  {
    q: "What is Momentality?",
    a: "Momentality is an AI-powered family command center that brings your calendars, tasks, caregiver schedules, and an intelligent AI assistant into one place — so you can stop juggling apps and start enjoying your family.",
  },
  {
    q: "How does the AI Morning Brief work?",
    a: "Every morning, Elle scans all your family's calendars, pending tasks, and recent emails to generate a personalised daily briefing. It highlights conflicts, suggests optimisations, and surfaces what matters most — delivered before your day begins.",
  },
  {
    q: "Can I share access with my nanny or caregiver?",
    a: "Yes. The Family plan includes up to 2 caregivers, and Family Pro supports unlimited caregivers. Each caregiver gets their own view with their schedule, care notes, and the ability to confirm or request shift changes.",
  },
  {
    q: "Is my family's data secure?",
    a: "Absolutely. All data is encrypted in transit and at rest. We never sell your data to third parties. You can export or delete your data at any time from your account settings.",
  },
  {
    q: "What calendars does Momentality sync with?",
    a: "Momentality syncs with Google Calendar and Microsoft Outlook. Apple Calendar support is coming soon. You can connect multiple accounts per family member.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes, no strings attached. Cancel from your account settings at any time. You'll keep access until the end of your billing period with no hidden fees or penalties.",
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(i: number) {
    setOpenIndex((prev) => (prev === i ? null : i));
  }

  return (
    <section id="faq" className="bg-momentality-bg px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <FadeInUp>
          <h2 className="text-3xl font-bold tracking-tight text-momentality-navy sm:text-4xl">
            Got questions?
          </h2>
          <p className="mt-2 mb-8 text-sm text-momentality-navy/60">
            Everything you need to know.
          </p>
        </FadeInUp>

        <FadeInUp delay={0.15}>
          <div className="flex flex-col gap-2 text-left">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;

              return (
                <motion.div
                  key={i}
                  initial={false}
                  animate={{
                    borderColor: isOpen ? "#0d9488" : "#e2e8f0",
                    boxShadow: isOpen
                      ? "0 4px 16px rgba(13,148,136,0.08)"
                      : "0 0px 0px rgba(0,0,0,0)",
                  }}
                  transition={{ ...TRANSITION_FAST, duration: 0.24 }}
                  className="overflow-hidden rounded-2xl border bg-white"
                >
                  {/* Trigger */}
                  <button
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between px-5 py-4 text-left"
                  >
                    <motion.span
                      animate={{ color: isOpen ? "#0d9488" : "#1e293b" }}
                      transition={{ ...TRANSITION_FAST, duration: 0.24 }}
                      className="text-sm font-semibold"
                    >
                      {faq.q}
                    </motion.span>

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ ...TRANSITION_FAST, duration: 0.24 }}
                      className="ml-4 shrink-0"
                    >
                      <ChevronDown
                        className="h-4 w-4"
                        style={{ color: isOpen ? "#0d9488" : "#94a3b8" }}
                      />
                    </motion.span>
                  </button>

                  {/* Content — uses same TRANSITION as FadeInUp */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        variants={accordionVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        transition={{ ...TRANSITION_FAST, duration: 0.24 }}
                        style={{ overflow: "hidden" }}
                      >
                        <p className="px-5 pb-5 text-[13px] leading-7 text-momentality-navy/60">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
