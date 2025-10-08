"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "lucide-react";
import React from "react";

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "We provide comprehensive property management services including tenant screening, rent collection, maintenance coordination, financial reporting, and more.",
  },
  {
    question: "How do you screen potential tenants?",
    answer:
      "Our rigorous screening process includes background checks, credit history, employment verification, previous rental history, and personal references.",
  },
  {
    question: "What are your management fees?",
    answer:
      "Our management fees typically range from 8-10% of the monthly rent, depending on the property type and services required. We offer customized packages to suit your needs.",
  },
  {
    question: "How quickly do you respond to maintenance requests?",
    answer:
      "Emergency maintenance issues are addressed within 24 hours. Non-emergency requests are typically handled within 48-72 hours.",
  },
  {
    question: "Do you handle evictions?",
    answer:
      "Yes, while we work hard to avoid evictions through careful tenant screening, we have a thorough protocol for handling evictions when necessary.",
  },
];

export default function Faqs() {
  return (
    <section
      id="faqs"
      className="py-20 px-6 md:px-16 lg:px-20 bg-[#faf9f8] font-sans"
    >
      {/* Header */}
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-[#1b1b1b] tracking-tight">
          Frequently Asked Questions
        </h2>
        <p className="mt-4 text-lg text-[#6b6b6b] max-w-2xl mx-auto leading-relaxed">
          Everything you need to know about our property management services,
          all in one place.
        </p>
      </div>

      {/* FAQ List */}
      <div className="mt-16 max-w-3xl mx-auto space-y-4">
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-white border border-[#e5e5e5] rounded-xl shadow-[0_2px_6px_rgba(0,0,0,0.04)] hover:shadow-[0_3px_10px_rgba(0,0,0,0.08)] transition-all duration-300"
            >
              <AccordionTrigger
                className={`
                  group flex items-center justify-between w-full text-left px-6 py-5 rounded-xl
                  font-medium text-[#1a1a1a] text-[17px] leading-snug tracking-normal
                  hover:text-[#b28b67] focus:outline-none transition-all duration-300
                `}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-[#d5c1aa] text-white text-sm font-semibold rounded-md px-2.5 py-1.5">
                    Q{index + 1}
                  </div>
                  <span>{faq.question}</span>
                </div>
                <ChevronDownIcon className="w-5 h-5 text-gray-400 transition-transform duration-300 group-data-[state=open]:rotate-180" />
              </AccordionTrigger>

              <AccordionContent className="px-14 pb-6 pt-2 text-[#4b4b4b] leading-relaxed border-t border-[#f0f0f0] text-[16px]">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
