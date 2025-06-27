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
    icon: <Users className="size-6" />,
    count: 2500,
    suffix: "+",
    label: "Satisfied Clients",
    description: "Property owners who trust our services and expertise.",
    color: "from-blue-400 to-blue-600",
    bgGradient: "from-blue-50 to-blue-100",
  },
  {
    icon: <Building className="size-6" />,
    count: 150,
    suffix: "+",
    label: "Corporate Partners",
    description: "Organizations collaborating for property solutions.",
    color: "from-purple-400 to-purple-600",
    bgGradient: "from-purple-50 to-purple-100",
  },
  {
    icon: <Home className="size-6" />,
    count: 5000,
    suffix: "+",
    label: "Properties Managed",
    description: "Residential & commercial properties under our care.",
    color: "from-green-400 to-green-600",
    bgGradient: "from-green-50 to-green-100",
  },
  {
    icon: <DollarSign className="size-6" />,
    count: 500,
    prefix: "$",
    suffix: "M+",
    label: "Total Sales",
    description: "Successful property transactions facilitated.",
    color: "from-amber-400 to-amber-600",
    bgGradient: "from-amber-50 to-amber-100",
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
      className="relative pt-20  px-6  md:px-16 lg:px-20 hd:px-28 wxga:px-32 xl:px-40 min-h-screen overflow-hidden "
      ref={sectionRef}
    >
      <div className="relative container mx-auto ">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
          <div
            className={`transition-all duration-1000 col-span-2 ${
              hasAnimated
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <h1 className="text-5xl md:text-7xl font-black    mb-8">
              About Us
            </h1>

            <div className="text-slate-700 leading-relaxed space-y-5 text-lg">
              <p>
                Welcome to{" "}
                <span className="font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                  TRUST PROPERTY MANAGEMENT
                </span>
                , where we simplify property management. We understand the
                challenges of handling assets, finding tenants, and maintaining
                properties.
              </p>
              <p>
                Our mission is to make this process seamless for you. We’re your
                trusted partner in maximizing your property value while reducing
                stress.
              </p>
            </div>
          </div>

          <div
            className={`col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6 transition-all duration-1000 ${
              hasAnimated
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                stat={stat}
                hasAnimated={hasAnimated}
                delay={index * 100}
              />
            ))}
          </div>
        </div>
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
  delay: number;
}) {
  const animatedCount = useCountUp(stat.count, hasAnimated);

  return (
    <div
      className={`relative bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-sm border border-white/30 transition-all`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-10 rounded-2xl`}
      />

      <div className="relative flex flex-col items-center text-center space-y-4">
        <div
          className={`p-3 rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-md`}
        >
          {stat.icon}
        </div>

        <div className="space-y-2">
          <h3
            className={`text-3xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
          >
            {`${stat.prefix || ""}${animatedCount.toLocaleString()}${
              stat.suffix || ""
            }`}
          </h3>
          <p className="text-lg font-bold text-slate-800">{stat.label}</p>
          <p className="text-sm text-slate-600 leading-relaxed">
            {stat.description}
          </p>
        </div>
      </div>
    </div>
  );
}
