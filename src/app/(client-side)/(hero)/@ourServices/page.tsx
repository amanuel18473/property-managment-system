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
  MessagesSquare,
  Briefcase,
  UserCheck,
  Wallet,
  Scale,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import React from "react";
import FaqManagement from "@/app/admin/(site-content)/faqs/page";

const ourServices = [
  {
    icon: <MessagesSquare className="size-12" />,
    title: "Advisory and Consultancy",
    description:
      `Providing our clients with
      data, calculated reports
      for the best results for
      our clients.`,
  },
  {
    icon: <ShieldCheck className="size-12" />,
    title: "Insurance",
    description:
      `Providing our clients with
      the best insurance to
      protect thier properties
      from damage and ThermometerSnowflake.`,
  },
  {
    icon: <Briefcase className="size-12" />,
    title: "Management",
    description:
     `Helping our customers 
      with property
      management such as
      advertising
      
      We offer a comprehensive
      range of property management
      services designed to cater to
      the unique needs of each
      property owner`,
  },
  {
    icon: <Building2 className="size-12" />,
    title: "Property Listing and Marketing",
    description:
     `High-quality property listing with detailed
      descriptions, professional photography, and 
      virtual tours, distributed across multiple digital
      channels`,
  },
  {
    icon: <UserCheck className="size-12" />,
    title: "Tenant Screening and Leasing",
    description:
     `Rigorous tenant selection processes, including
      background checks and income verfication,
      paired
      with clear, legally compliant lease agreements`,
  },
  {
    icon: <Wallet className="size-12" />,
    title: `Rent Collection and 
    Financial FaqManagement`,
    description:
      `Secure, automated rent
       collection systems
        combined with
      transparent financial
      reporting and timely
      follow-up on overdue
         payments
       Rent Collection &
       Financial Management`,
  },
  {
    icon: <Wrench className="size-12" />,
    title: `Maintenance & Repairs
               Coordination`,
    description:
      `Proactive Management
          of property
        maintenance,
        with established
        partnerships with
         trusted service
        providers to ensure
      prompt and effective 
        repairs.`,
  },
  {
    icon: <Scale className="size-12" />,
    title: "Legal & Compliance Support",
    description:
      `Assistance with documentation, regulatory
      compliance, and property-related legal
      matters to safeguard both property owners
      and tenants.`,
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