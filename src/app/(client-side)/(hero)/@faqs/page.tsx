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
      className=" py-20 px-6  md:px-16 lg:px-20 hd:px-28 wxga:px-32 xl:px-40"
    >
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-gray-900">
          Frequently Asked Questions
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Everything you need to know about our property management services,
          all in one place.
        </p>
      </div>

      <div className="mt-16 max-w-3xl mx-auto space-y-6">
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-white border border-gray-200 rounded-2xl shadow-sm transition hover:shadow-md"
            >
              <AccordionTrigger
                className={`
                  flex items-center justify-between w-full text-left
                  px-6 py-5 rounded-2xl
                  font-medium text-gray-900
                  hover:text-primary-yellow focus:outline-none
                  transition duration-200
                `}
              >
                <span className="text-lg">{faq.question}</span>
                <ChevronDownIcon className="w-5 h-5 text-gray-400 transition-transform duration-300 group-data-[state=open]:rotate-180" />
              </AccordionTrigger>

              <AccordionContent className="px-6 pb-6 pt-2 text-gray-700 leading-relaxed border-t border-gray-100">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
