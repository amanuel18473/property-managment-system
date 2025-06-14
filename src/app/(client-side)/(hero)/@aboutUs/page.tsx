"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { Building, DollarSign, Home, Users } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useCountUp } from "../../../../hooks/useCountUp";

const stats = [
  {
    icon: <Users className="h-10 w-10 text-primary-yellow" />,
    count: 2500,
    suffix: "+",
    label: "Satisfied Clients",
    description: "Happy property owners who trust us with their investments",
  },
  {
    icon: <Building className="h-10 w-10 text-primary-yellow" />,
    count: 150,
    suffix: "+",
    label: "Corporate Partners",
    description: "Businesses that collaborate with us for property solutions",
  },
  {
    icon: <Home className="h-10 w-10 text-primary-yellow" />,
    count: 5000,
    suffix: "+",
    label: "Properties Managed",
    description: "Residential and commercial properties under our care",
  },
  {
    icon: <DollarSign className="h-10 w-10 text-primary-yellow" />,
    count: 500,
    prefix: "$",
    suffix: "M+",
    label: "Total Sales",
    description: "Property transactions facilitated by our team",
  },
];

export default function AboutUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const currentRef = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [hasAnimated]);

  return (
    <section
      id="about-us"
      className="relative container mx-auto px-4 py-32 bg-gradient-to-b from-white via-gray-50/50 to-white"
      ref={sectionRef}
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-primary-yellow/3 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-primary-yellow/3 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-yellow/2 rounded-full blur-3xl opacity-50" />
      </div>

      {/* About Text Section */}
      <Card className="relative border border-gray-100 shadow-lg rounded-3xl bg-white/98 backdrop-blur-sm p-10 md:p-16 transition-all duration-500 hover:shadow-xl mb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary-yellow/3 via-transparent to-transparent opacity-30" />
        <div className="relative space-y-10">
          <div className="relative mb-8">
            <span className="block w-16 h-1 bg-primary-yellow rounded-full mb-4" />
            <CardTitle className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
              About Us
            </CardTitle>
          </div>
          <CardDescription className="text-base md:text-lg text-gray-700 leading-relaxed space-y-8">
            <p className="mb-8">
              Greetings from{" "}
              <strong className="text-primary-yellow font-semibold">
                TRUST PROPERTY MANAGEMENT
              </strong>
              ! Our goal is to make maintaining assets less stressful. As an
              administrator, we are aware of the amount of labor involved in
              managing everything—from locating trustworthy renters to
              coordinating upkeep.
            </p>
            <p className="mb-8">
              Our specialty is simplifying and streamlining that procedure.
              Consider us your amiable, supportive partner in safeguarding and
              increasing the value of what&apos;s invested in your trust.
            </p>
            <p className="text-gray-800">
              We&apos;re dedicated to honest, dependable service and transparent
              communication. Let us take care of the minutiae so you can
              concentrate on what really counts.
            </p>
          </CardDescription>
        </div>
      </Card>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <StatCard key={index} stat={stat} hasAnimated={hasAnimated} />
        ))}
      </div>
    </section>
  );
}

function StatCard({
  stat,
  hasAnimated,
}: {
  stat: (typeof stats)[0];
  hasAnimated: boolean;
}) {
  const animatedCount = useCountUp(stat.count, hasAnimated);
  return (
    <Card className="group border border-gray-100 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 bg-white/95 backdrop-blur-sm">
      <CardContent className="p-10 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-yellow/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative mb-8 bg-primary-yellow/5 p-6 rounded-2xl transform group-hover:scale-105 transition-transform duration-500">
          {stat.icon}
        </div>
        <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent tracking-tight">
          {`${stat.prefix || ""}${animatedCount.toLocaleString()}${
            stat.suffix || ""
          }`}
        </h3>
        <p className="text-lg font-semibold text-primary-yellow mb-4">
          {stat.label}
        </p>
        <p className="text-gray-600 leading-relaxed">{stat.description}</p>
      </CardContent>
    </Card>
  );
}
