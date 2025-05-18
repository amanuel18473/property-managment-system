"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ArrowRight,
  ChevronRight,
  HelpCircle,
  Mail,
  Phone,
} from "lucide-react";

export default function HelpPanel() {
  return (
    <Card className="w-full px-3 pt-0 h-screen overflow-y-scroll md:w-3/4 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl shadow-lg border border-gray-100">
      <div className="space-y-6 p-4 md:p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-blue-600" aria-hidden="true" />
            <span>Help & Support</span>
          </h2>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* FAQ Card */}
          <Card className="p-5 border border-gray-100 hover:border-blue-300 hover:shadow-lg transition-all duration-300 flex flex-col transform hover:-translate-y-1">
            <div className="bg-blue-50 rounded-full p-3 w-fit mb-4">
              <HelpCircle
                className="h-6 w-6 text-blue-600"
                aria-hidden="true"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">FAQs</h3>
            <p className="text-gray-600 text-sm flex-grow">
              Find answers to commonly asked questions about our services.
            </p>
            <Button
              variant="ghost"
              className="mt-4 flex items-center gap-1 justify-start text-blue-600 p-0 hover:bg-transparent hover:text-blue-700 group"
              aria-label="View FAQs"
            >
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                View FAQs
              </span>
              <ArrowRight className="h-4 w-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </Card>

          {/* Contact Support Card */}
          <Card className="p-5 border border-gray-100 hover:border-blue-300 hover:shadow-lg transition-all duration-300 flex flex-col transform hover:-translate-y-1">
            <div className="bg-blue-50 rounded-full p-3 w-fit mb-4">
              <Mail className="h-6 w-6 text-blue-600" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Contact Support
            </h3>
            <p className="text-gray-600 text-sm flex-grow">
              Get help from our customer support team via email.
            </p>
            <Button
              variant="ghost"
              className="mt-4 flex items-center gap-1 justify-start text-blue-600 p-0 hover:bg-transparent hover:text-blue-700 group"
              aria-label="Email Support"
            >
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                Email Support
              </span>
              <ArrowRight className="h-4 w-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </Card>

          {/* Call Center Card */}
          <Card className="p-5 border border-gray-100 hover:border-blue-300 hover:shadow-lg transition-all duration-300 flex flex-col transform hover:-translate-y-1">
            <div className="bg-blue-50 rounded-full p-3 w-fit mb-4">
              <Phone className="h-6 w-6 text-blue-600" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Call Center
            </h3>
            <p className="text-gray-600 text-sm flex-grow">
              Speak directly with our support team for urgent matters.
            </p>
            <Button
              variant="ghost"
              className="mt-4 flex items-center gap-1 justify-start text-blue-600 p-0 hover:bg-transparent hover:text-blue-700 group"
              aria-label="Call +251 11 234 5678"
            >
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                +251 11 234 5678
              </span>
              <ArrowRight className="h-4 w-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </Card>
        </div>

        {/* Popular Questions */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Popular Questions
          </h3>
          <div className="space-y-3">
            {[
              "How do I reset my password?",
              "What payment methods are accepted?",
              "How can I track my orders?",
              "What is your return policy?",
              "How do I cancel a subscription?",
            ].map((question, index) => (
              <div
                key={index}
                className="p-3 border border-gray-100 rounded-lg hover:border-blue-200 hover:bg-blue-50 transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">{question}</span>
                  <ChevronRight
                    className="h-5 w-5 text-gray-400 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
