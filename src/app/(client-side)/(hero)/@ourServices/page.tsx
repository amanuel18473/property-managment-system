import { Card, CardContent } from "@/components/ui/card";
import {
  Badge,
  CheckCircle,
  Database,
  HandHelping,
  Headphones,
  UserCheck2Icon,
  Zap,
} from "lucide-react";
import React from "react";

const ourServices = [
  {
    icon: <UserCheck2Icon className="size-12" />,
    title: "Experienced Team",
    description:
      "Our seasoned professionals bring decades of collective experience in property management to deliver exceptional results.",
  },
  {
    icon: <Headphones className="size-12" />,
    title: "Personalized Service",
    description:
      "Experience service tailored just for you — because one size doesn't fit all. We listen, adapt, and deliver with a personal touch every step of the way.",
  },
  {
    icon: <CheckCircle className="size-12" />,
    title: "Proven Success",
    description:
      "Backed by results, driven by impact. Our track record speaks louder than promises. Our clients will be our testimonials to this.",
  },
  {
    icon: <HandHelping className="size-12" />,
    title: "Exceptional Customer Service",
    description:
      "Going above and beyond to ensure every customer feels valued and heard. At the heart of exceptional customer service.",
  },
  {
    icon: <Database className="size-12" />,
    title: "One-time Collection",
    description:
      "Ensuring timely rent collection fosters a hassle-free experience for both landlords and tenants. It promotes financial stability and strengthens relationships.",
  },
  {
    icon: <Zap className="size-12" />,
    title: "Technology-driven Solutions",
    description:
      "Leveraging cutting-edge technology to streamline operations, enhance communication, and deliver superior property management services.",
  },
];
export default function OurServices() {
  return (
    <section
      id="services"
      className="relative pt-20 pb-5 px-6  md:px-16 lg:px-20 hd:px-28 wxga:px-32 xl:px-40 min-h-screen overflow-hidden "
    >
      <div className="container mx-auto px-4">
        <div className="text-left mb-16">
          <h1 className="text-5xl md:text-7xl font-black    mb-8">
            Our services
          </h1>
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
                <p className="text-gray-600">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
