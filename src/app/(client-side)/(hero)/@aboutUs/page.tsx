"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Building,
  DollarSign,
  Home,
  Users,
  Wrench,
  Truck,
  Layers,
  ClipboardCheck,
  Factory,
} from "lucide-react";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import { Card } from "@/components/ui/card";
import HeroNavbar from "../@header/page";
import Footer from "@/components/layout/hero-footer";

/* -----------------------------
   🔢 CountUp Hook
----------------------------- */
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
      } else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target, shouldStart]);
  return count;
}

/* -----------------------------
   🌍 About Page
----------------------------- */
export default function AboutPage() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const currentRef = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) setHasAnimated(true);
      },
      { threshold: 0.3 }
    );
    if (currentRef) observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [hasAnimated]);

  return (
    <>
      <div className="relative z-[999]">
        <HeroNavbar forceVisibleBackground />
      </div>

      {/* ✅ About Section */}
      <section
        id="about"
        ref={sectionRef}
        className="relative pt-[120px] pb-20 px-4 md:px-10 bg-gray-50 flex flex-col items-center min-h-screen"
        style={{ fontFamily: "Times New Roman, serif" }}
      >
        {/* --- Header --- */}
        <div className="w-full max-w-6xl">
          <div className="pt-12 px-6 md:px-8 max-w-5xl mx-auto text-gray-800">
            <h1 className="text-4xl font-bold mb-4 text-[#268246] text-center md:text-left leading-snug">
              About Trust Business Group
            </h1>
            <p className="text-lg leading-relaxed text-justify text-[#333]">
              Welcome to <strong>Trust Business Group</strong> — a dynamic,
              diversified organization headquartered in Addis Ababa, Ethiopia.
              We specialize in <strong>Property Management</strong>,{" "}
              <strong>Machinery Distribution</strong>, and{" "}
              <strong>Strategic Business Solutions</strong> that empower
              individuals, companies, and communities to grow sustainably.
            </p>

            <p className="text-lg leading-relaxed text-justify mt-6 text-[#4b4b4b]">
              Over the years, we’ve built a reputation for excellence and
              reliability through our deep commitment to quality, innovation,
              and customer satisfaction. Whether it’s managing luxury real
              estate, supplying state-of-the-art construction machinery, or
              providing strategic operational solutions — our mission remains
              the same:{" "}
              <em className="text-[#268246]/90">
                to simplify complexity and create long-term value for our
                clients.
              </em>
            </p>
          </div>

          {/* --- Vision & Mission --- */}
          <div className="bg-white rounded-2xl shadow-md p-8 md:p-12 mt-16">
            <h2 className="text-3xl font-semibold text-center mb-10 text-[#b28b67]">
              Our Vision & Mission
            </h2>
            <div className="grid md:grid-cols-2 gap-10 text-gray-700">
              <div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  Our Vision
                </h3>
                <p className="leading-relaxed text-justify">
                  To become Ethiopia’s most trusted name in property management
                  and industrial solutions — setting new standards of excellence
                  and innovation across the country.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  Our Mission
                </h3>
                <p className="leading-relaxed text-justify">
                  To deliver end-to-end property and machinery management
                  services that simplify operations, boost productivity, and
                  create lasting value for businesses and communities.
                </p>
              </div>
            </div>
          </div>

          {/* --- Property & Machinery Division --- */}
          <div className="mt-24 bg-[#f9f9f9] rounded-2xl shadow-inner p-8 md:p-12 border border-gray-100">
            <h2 className="text-3xl md:text-4xl font-bold text-[#268246] text-center mb-10">
              Property & Machinery Management Division
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed text-center max-w-3xl mx-auto mb-12">
              Our Property & Machinery Division is the operational backbone of
              Trust Business Group. We manage real estate portfolios with
              precision, supply modern construction and industrial equipment,
              and provide turnkey support for sustainable growth.
            </p>

            {/* Images */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="relative h-56 rounded-xl overflow-hidden">
                <ImageWithFallback
                  src="/pexels-cristian-rojas-7617028.jpg"
                  fallbackSrc="/placeholder.jpg"
                  alt="Luxury residential property"
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div className="relative h-56 rounded-xl overflow-hidden">
                <ImageWithFallback
                  src="/pexels-erick-frias-cruceta-1919781444-34206834.jpg"
                  fallbackSrc="/placeholder.jpg"
                  alt="Heavy machinery for distribution"
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div className="relative h-56 rounded-xl overflow-hidden">
                <ImageWithFallback
                  src="/pexels-heyho-7534561.jpg"
                  fallbackSrc="/placeholder.jpg"
                  alt="Commercial building"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
              {propertyFeatures.map((f, idx) => (
                <Card
                  key={idx}
                  className="rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-white text-center"
                >
                  <div className="flex justify-center mb-4 text-[#b28b67]">
                    {f.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {f.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {f.desc}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          {/* --- Stats --- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-20">
            {stats.map((stat, idx) => (
              <StatCard
                key={idx}
                stat={stat}
                delay={idx * 0.2}
                hasAnimated={hasAnimated}
              />
            ))}
          </div>
        </div>

        {/* --- Agents --- */}
        <div className="w-full max-w-6xl mt-24">
          <Agents />
        </div>
      </section>

      <div className="w-full  border-t border-gray-200">
        <Footer />
      </div>
    </>
  );
}

/* -----------------------------
   📊 Stats
----------------------------- */
const stats = [
  {
    icon: <Users className="h-10 w-10 text-[#b28b67] mx-auto" />,
    count: "10+",
    label: "Satisfied Clients",
  },
  {
    icon: <Building className="h-10 w-10 text-[#b28b67] mx-auto" />,
    count: "20+",
    label: "Corporate Partners",
  },
  {
    icon: <Home className="h-10 w-10 text-[#b28b67] mx-auto" />,
    count: "9+",
    label: "Properties Managed",
  },
  {
    icon: <DollarSign className="h-10 w-10 text-[#b28b67] mx-auto" />,
    count: "$30M+",
    label: "Total Sales",
  },
];

function StatCard({ stat, hasAnimated, delay }: { stat: (typeof stats)[0]; hasAnimated: boolean; delay: number }) {
  const numericMatch = stat.count.match(/\d+/g);
  const numericValue = numericMatch ? parseInt(numericMatch[0]) : 0;
  const animatedCount = useCountUp(numericValue, hasAnimated);

  return (
    <div
      className="flex flex-col items-center justify-center bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300"
      style={{ animationDelay: `${delay}s`, fontFamily: "Times New Roman, serif" }}
    >
      {stat.icon}
      <div className="text-3xl font-extrabold text-[#b28b67] mt-4 mb-1">
        {stat.count.startsWith("$")
          ? `$${animatedCount.toLocaleString()}M+`
          : `${animatedCount.toLocaleString()}+`}
      </div>
      <div className="text-base font-semibold text-gray-800">
        {stat.label}
      </div>
    </div>
  );
}

/* -----------------------------
   🏗 Property & Machinery Features
----------------------------- */
const propertyFeatures = [
  {
    icon: <Layers className="h-10 w-10" />,
    title: "Comprehensive Property Mgmt",
    desc: "We manage residential, commercial, and mixed-use properties with precision and care.",
  },
  {
    icon: <Truck className="h-10 w-10" />,
    title: "Machinery Distribution",
    desc: "We supply top-grade construction and industrial machinery from trusted global brands.",
  },
  {
    icon: <Wrench className="h-10 w-10" />,
    title: "Maintenance & Support",
    desc: "Our dedicated team provides reliable after-sales service and on-site support.",
  },
  {
    icon: <ClipboardCheck className="h-10 w-10" />,
    title: "Operational Excellence",
    desc: "We integrate structured management systems for efficiency, safety, and long-term value.",
  },
  {
    icon: <Factory className="h-10 w-10" />,
    title: "Industrial Solutions",
    desc: "From supply to installation, we offer complete solutions for factories and construction sites.",
  },
];

/* -----------------------------
   👥 Agents
----------------------------- */
function Agents() {
  return (
    <section id="agents" className="py-12 md:py-20" style={{ fontFamily: "Times New Roman, serif" }}>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#b28b67] mb-3">
          Meet Our Agents
        </h2>
        <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto">
          Our leadership team combines expertise across real estate, machinery,
          and strategic operations — driving growth, innovation, and trust.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6">
        {agents.map((agent, index) => (
          <Card
            key={index}
            className="rounded-2xl shadow-md bg-white border border-gray-200 hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
          >
            <div className="flex flex-col items-center pt-8 pb-6 px-4 text-center">
              <div className="relative h-40 w-40 rounded-full overflow-hidden shadow-lg border-4 border-white bg-gray-100 -mt-6">
                <ImageWithFallback
                  fallbackSrc="/placeholder-agent.svg"
                  src={agent.image}
                  alt={agent.name}
                  className="object-cover object-top"
                  fill
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mt-4">
                {agent.name}
              </h3>
              <p className="text-sm text-gray-500 font-medium mb-3">
                {agent.role}
              </p>
              <p className="text-gray-600 text-sm leading-relaxed text-justify max-w-xs mx-auto">
                {agent.bio}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

/* -----------------------------
   👤 Agents Data
----------------------------- */
const agents = [
  {
    name: "Lidiya Getu",
    role: "General Manager",
    image: "/images/agent/Lidiya.jpg",
    bio: `Lidiya brings over 5 years of leadership and property management experience. She has built strong partnerships and focuses on delivering high-quality service and innovation.`,
  },
  {
    name: "Helina Admasu",
    role: "Marketing Manager",
    image: "/images/agent/Helina.jpg",
    bio: `Helina’s creative vision and marketing strategies drive brand growth and visibility. Her expertise ensures every property reaches its ideal audience effectively.`,
  },
  {
    name: "Yohannes Zemedu",
    role: "Operational Manager",
    image: "/images/agent/yohans.JPG",
    bio: `Yohannes ensures smooth operational workflows and high service standards. His leadership brings precision and efficiency to every client interaction.`,
  },
];
