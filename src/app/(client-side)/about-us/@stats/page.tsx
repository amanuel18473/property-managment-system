import { Card, CardContent } from "@/components/ui/card";
import { Building, DollarSign, Home, Users } from "lucide-react";
import React from "react";

const stats = [
  {
    icon: <Users className="h-10 w-10 text-primary-yellow" />,
    count: "2,500+",
    label: "Satisfied Clients",
    description: "Happy property owners who trust us with their investments",
  },
  {
    icon: <Building className="h-10 w-10 text-primary-yellow" />,
    count: "150+",
    label: "Corporate Partners",
    description: "Businesses that collaborate with us for property solutions",
  },
  {
    icon: <Home className="h-10 w-10 text-primary-yellow" />,
    count: "5,000+",
    label: "Properties Managed",
    description: "Residential and commercial properties under our care",
  },
  {
    icon: <DollarSign className="h-10 w-10 text-primary-yellow" />,
    count: "$500M+",
    label: "Total Sales",
    description: "Property transactions facilitated by our team",
  },
];

export default function AboutUsStats() {
  return (
    <section id="stats" className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card
            key={index}
            className="border-none rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <CardContent className="p-8 flex flex-col items-center text-center">
              <div className="mb-4 bg-primary-yellow/10 p-4 rounded-full">
                {stat.icon}
              </div>
              <h3 className="text-4xl font-bold mb-2">{stat.count}</h3>
              <p className="text-lg font-semibold text-primary-yellow mb-3">
                {stat.label}
              </p>
              <p className="text-gray-600">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
