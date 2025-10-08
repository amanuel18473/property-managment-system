"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Building2,
  Wrench,
  ClipboardCheck,
  Users,
  FileText,
  ShieldCheck,
  MapPin,
  DollarSign,
  Bell,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import React from "react";

const ourServices = [
  {
    icon: <Building2 className="size-12" />,
    title: "Property Administration",
    description:
      "We handle the day-to-day operations of residential, commercial, and mixed-use properties with structured systems — ensuring smooth tenant relations, timely rent collection, and professional oversight.",
  },
  {
    icon: <Users className="size-12" />,
    title: "Tenant & Lease Management",
    description:
      "Our system tracks lease agreements, renewals, deposits, and tenant records — making the leasing process transparent, organized, and legally compliant.",
  },
  {
    icon: <Wrench className="size-12" />,
    title: "Maintenance & Facility Services",
    description:
      "We manage routine maintenance, repairs, and service requests through an organized work-order system — ensuring properties stay in top condition year-round.",
  },
  {
    icon: <DollarSign className="size-12" />,
    title: "Financial & Billing Management",
    description:
      "Our platform automates invoicing, utility billing, expense tracking, and financial reporting — giving owners and managers real-time visibility into property performance.",
  },
  {
    icon: <ClipboardCheck className="size-12" />,
    title: "Inspection & Compliance",
    description:
      "We conduct scheduled inspections, safety checks, and compliance reporting to maintain regulatory standards and ensure asset value protection.",
  },
  {
    icon: <MapPin className="size-12" />,
    title: "Property Marketing & Listing",
    description:
      "Vacancies are listed with professional visuals and details across digital platforms, helping properties attract quality tenants quickly and efficiently.",
  },
  {
    icon: <ShieldCheck className="size-12" />,
    title: "Security & Access Control",
    description:
      "We integrate access control, visitor management, and security protocols to create a safe, controlled environment for residents and businesses.",
  },
  {
    icon: <FileText className="size-12" />,
    title: "Document & Data Management",
    description:
      "All property documents — leases, utility agreements, maintenance reports, and more — are stored securely and accessed instantly through a centralized digital system.",
  },
  {
    icon: <Bell className="size-12" />,
    title: "Notifications & Alerts",
    description:
      "Owners, managers, and tenants receive automated reminders and real-time notifications for rent dues, maintenance schedules, lease expirations, and more.",
  },
];

export default function OurServices() {
  return (
    <section
      id="services"
      className="relative pb-24 pt-20 px-6 md:px-16 lg:px-20 hd:px-28 wxga:px-32 xl:px-40 bg-[#faf9f8]"
    >
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#e0d3c2]/40 text-[#b28b67] font-semibold px-4 py-1.5 uppercase tracking-wider">
            Our Services
          </Badge>
          <h2 className="text-4xl font-bold mb-4 text-gray-900 tracking-tight leading-snug">
            Comprehensive Property Management System <br /> Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4 text-lg leading-relaxed">
            At <span className="font-semibold text-gray-900">Trust Business Group</span>, 
            we deliver fully integrated property management solutions that
            combine operational excellence, digital systems, and reliable service — 
            ensuring your assets are managed smartly and sustainably.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {ourServices.map((item, index) => (
            <Card
              key={index}
              className="border-none rounded-2xl bg-white shadow-sm hover:shadow-md transition-all duration-400 hover:-translate-y-1 hover:bg-[#faf7f3]"
            >
              <CardContent className="p-6">
                <div className="bg-[#b28b67]/10 text-[#b28b67] p-3 rounded-full w-fit mb-6 shadow-inner">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 leading-snug">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-[15.5px]">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
