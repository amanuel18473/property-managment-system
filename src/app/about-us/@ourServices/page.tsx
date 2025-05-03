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
import { Card, CardContent } from "../../../components/ui/card";

const whyChooseUs = [
  {
    icon: <UserCheck2Icon className="h-6 w-6" />,
    title: "Experienced Team",
    description:
      "Our seasoned professionals bring decades of collective experience in property management to deliver exceptional results.",
  },
  {
    icon: <Headphones className="h-6 w-6" />,
    title: "Personalized Service",
    description:
      "Experience service tailored just for you — because one size doesn't fit all. We listen, adapt, and deliver with a personal touch every step of the way.",
  },
  {
    icon: <CheckCircle className="h-6 w-6" />,
    title: "Proven Success",
    description:
      "Backed by results, driven by impact. Our track record speaks louder than promises. Our clients will be our testimonials to this.",
  },
  {
    icon: <HandHelping className="h-6 w-6" />,
    title: "Exceptional Customer Service",
    description:
      "Going above and beyond to ensure every customer feels valued and heard. At the heart of exceptional customer service.",
  },
  {
    icon: <Database className="h-6 w-6" />,
    title: "One-time Collection",
    description:
      "Ensuring timely rent collection fosters a hassle-free experience for both landlords and tenants. It promotes financial stability and strengthens relationships.",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Technology-driven Solutions",
    description:
      "Leveraging cutting-edge technology to streamline operations, enhance communication, and deliver superior property management services.",
  },
];
export default function OurServices() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary-yellow/10 text-primary-yellow hover:bg-primary-yellow/20 font-medium px-4 py-1.5">
            Our services
          </Badge>
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Why Choose Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We combine industry expertise with personalized service to deliver
            exceptional property management solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChooseUs.map((item, index) => (
            <Card
              key={index}
              className="border-none rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <CardContent className="p-8">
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
