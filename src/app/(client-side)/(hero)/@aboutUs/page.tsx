"use client";

import React, { useEffect, useRef, useState } from "react";
import { Building, DollarSign, Home, Users } from "lucide-react";

function useCountUp(target: number, shouldStart: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target, shouldStart]);

  return count;
}

const stats = [
  {
    icon: <Users className="h-10 w-10 text-primary-yellow mx-auto" />,
    count: "10+",
    label: "Satisfied Clients",
    description: "Happy property owners who trust us with their investments",
  },
  {
    icon: <Building className="h-10 w-10 text-primary-yellow mx-auto" />,
    count: "20+",
    label: "Corporate Partners",
    description: "Businesses that collaborate with us for property solutions",
  },
  {
    icon: <Home className="h-10 w-10 text-primary-yellow mx-auto" />,
    count: "9+",
    label: "Properties Managed",
    description: "Residential and commercial properties under our care",
  },
  {
    icon: <DollarSign className="h-10 w-10 text-primary-yellow mx-auto" />,
    count: "$30M+",
    label: "Total Sales",
    description: "Property transactions facilitated by our team",
  },
];

export default function AboutUs() {
  const sectionRef = useRef(null);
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
      className="relative pt-10 px-4 md:px-10  bg-gray-50 flex flex-col items-center"
    >
      <div className="w-full max-w-5xl">
        <div className="mb-6">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-yellow mb-2">
           Who we are?
          </h2>
          <div className="bg-gray-100 rounded-xl p-4 md:p-6 text-justify">
          <p className="font-medium mb-2 text-gray-800">
              Greetings from TRUST PROPERTY MANAGEMENT! Our goal is to make
              maintaining assets less stressful. As an administrator, we are
              aware of the amount of labor involved in managing everything, from
              locating trustworthy renters to maintaining upkeep. Our specialty
              is simplifying and streamlining that procedure. Consider us your
              amiable, supportive partner in safeguarding and increasing the
              value of what's invested in your trust. We're dedicated to honest,
              dependable service and transparent communication. Let us take care
              of the minutiae so you can concentrate on what really counts.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-8">
          {stats.map((stat, idx) => (
            <StatCard key={idx} stat={stat} delay={idx * 0.2} hasAnimated />
          ))}
        </div>
      </div>
    </section>
  );
}
function StatCard({
  stat,
  hasAnimated,
  delay,
}: {
  stat: (typeof stats)[0];
  hasAnimated: boolean;
  delay: number;
}) {
  // Extract numeric part from the count string using RegExp
  const numericMatch = stat.count.match(/\d+/g); // e.g., from "$30M+" → ["30"]
  const numericValue = numericMatch ? parseInt(numericMatch[0]) : 0;

  const animatedCount = useCountUp(numericValue, hasAnimated);

  return (
    <div className="flex flex-col items-center justify-center bg-white rounded-xl p-6 border border-gray-200">
      {stat.icon}
      <div className="text-3xl font-extrabold text-primary-yellow mt-4 mb-1">
        {stat.count.startsWith("$")
          ? `$${animatedCount.toLocaleString()}M+`
          : `${animatedCount.toLocaleString()}+`}
      </div>
      <div className="text-base font-semibold text-gray-800">{stat.label}</div>
    </div>
  );
}
