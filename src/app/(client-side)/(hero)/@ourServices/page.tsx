import { Card, CardContent } from "@/components/ui/card";
import {
  Badge,
  CheckCircle,
  Database,
  HandHelping,
  Headphones,
  UserCheck2Icon,
  Zap,
  Megaphone,
  Users,
  Wrench,
  MessageSquare,
} from "lucide-react";
import React from "react";

const ourServices = [
  {
    icon: <UserCheck2Icon className="size-12" />,
    title: "Experienced Team",
    description:
      "At Trust Property Management, we bridge the gap between property owners and quality tenants through a streamlined, technology-driven process.",
  },
  {
    icon: <Headphones className="size-12" />,
    title: "24/7 Support",
    description:
      "Our commitment to a professional, data-driven approach ensures that every property under our management is positioned for success in today's competitive market.",
  },
  {
    icon: <CheckCircle className="size-12" />,
    title: "Proven Success",
    description:
      "Ensure Quality Tenants: Implement a thorough screening process to select tenants who are reliable and financially stable.",
  },
  {
    icon: <Megaphone className="size-12" />,
    title: "Market Properties Effectively",
    description:
      "Utilize digital marketing, SEO, and targeted advertising to ensure maximum exposure.",
  },
  {
    icon: <Users className="size-12" />,
    title: "Personalized Service",
    description:
      "Personalize Service: Experience service tailored just for you — because one size doesn't fit all. We listen, adapt, and deliver with a personal touch every step of the way.",
  },
  {
    icon: <Wrench className="size-12" />,
    title: "Maintain Property Value",
    description:
      "Schedule regular inspections and maintenance routines to keep properties in top condition.",
  },
  {
    icon: <MessageSquare className="size-12" />,
    title: "Provide Transparent Communication",
    description:
      "Keep property owners informed with regular performance updates and detailed financial reports.",
  },
];
export default function OurServices() {
  return (
    <section
      id="services"
      className="relative  pb-5 px-6  md:px-16 lg:px-20 hd:px-28 wxga:px-32 xl:px-40 min-h-screen overflow-hidden "
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary-yellow/10 text-primary-yellow hover:bg-primary-yellow/20 font-medium px-4 py-1.5">
            Our Services
          </Badge>
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Why Choose Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            At Trust Property Management, we bridge the gap between property
            owners and quality tenants through a streamlined, technology-driven
            process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ourServices.map((item, index) => (
            <Card
              key={index}
              className="border-none rounded-xl overflow-hidden shadow-sm hover:shadow-sm transition-all duration-300 transform hover:-translate-y-1"
            >
              <CardContent className="p-4">
                <div className="bg-primary-yellow/10 text-primary-yellow p-3 rounded-full w-fit mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-justify">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
