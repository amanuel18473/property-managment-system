"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus, Minus } from "lucide-react";
import React from "react";

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "We provide comprehensive property management services including tenant screening, rent collection, maintenance coordination, financial reporting, and more.",
  },
  {
    question:
      "Are there any restrictions on the types of properties foreigners can buy in the UAE?",
    answer: `Foreign nationals are permitted to purchase property in the United Arab Emirates under specific conditions. Property acquisition with complete ownership rights is permissible in designated freehold zones, while in other areas within the UAE, tenancy rights over the physical structure are the norm.

In the freehold zones, foreign property owners may become eligible for the highly sought-after UAE Golden Visa. Notably, there are various freehold zones in Dubai where these regulations apply. Please seek independent advice from legal and tax professionals and relevant local authorities before making any decision.`,
  },
  {
    question: "How do you screen potential tenants?",
    answer:
      "Our rigorous screening process includes background checks, credit history, employment verification, previous rental history, and personal references.",
  },
  {
    question: "What are your management fees?",
    answer:
      "Our management fees typically range from 8–10% of the monthly rent, depending on the property type and services required. We offer customized packages to suit your needs.",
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
          Everything you need to know about our property management services —
          all in one place.
        </p>
      </div>

      {/* FAQ List */}
      <div className="mt-16 max-w-3xl mx-auto space-y-6">
        <Accordion.Root type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <Accordion.Item key={index} value={`item-${index}`} className="space-y-3">
              {/* Question Card */}
              <Accordion.Header>
                <Accordion.Trigger
                  className="group flex w-full items-center justify-between text-left px-6 py-5 bg-white
                    border border-[#e5e5e5] rounded-xl font-medium text-[#1a1a1a] text-[17px] leading-snug
                    hover:text-[#b28b67] hover:shadow-md focus:outline-none transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-[#d5c1aa] text-white text-sm font-semibold rounded-md px-2.5 py-1.5">
                      Q{index + 1}
                    </div>
                    <span>{faq.question}</span>
                  </div>
                  <div className="transition-transform duration-300">
                    <Plus className="w-5 h-5 text-gray-500 group-data-[state=open]:hidden" />
                    <Minus className="w-5 h-5 text-gray-500 hidden group-data-[state=open]:block" />
                  </div>
                </Accordion.Trigger>
              </Accordion.Header>

              {/* Answer Card (Separate below with gap) */}
              <Accordion.Content
                className="bg-white border border-[#e5e5e5] rounded-xl px-8 py-6 text-[#4b4b4b] leading-relaxed text-[16px]
                  shadow-sm data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp overflow-hidden whitespace-pre-line"
              >
                {faq.answer}
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}

/* Add this to your globals.css or tailwind.css
--------------------------------------------------
@keyframes slideDown {
  from { height: 0; opacity: 0; transform: translateY(-5px); }
  to { height: var(--radix-accordion-content-height); opacity: 1; transform: translateY(0); }
}
@keyframes slideUp {
  from { height: var(--radix-accordion-content-height); opacity: 1; transform: translateY(0); }
  to { height: 0; opacity: 0; transform: translateY(-5px); }
}
[data-state="open"].animate-slideDown {
  animation: slideDown 250ms ease-out forwards;
}
[data-state="closed"].animate-slideUp {
  animation: slideUp 250ms ease-in forwards;
}
--------------------------------------------------
*/
