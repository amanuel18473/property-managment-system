"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import HeroNavbar from "../@header/page";
import Footer from "@/components/layout/hero-footer";

/* -----------------------------
   🔢 CountUp Hook (unchanged)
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
   🌆 Animated Hero (Expands Fully on Scroll)
----------------------------- */
function AnimatedHero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Two-stage scroll progress
  const progress1 = Math.min(scrollY / 200, 1); // stage 1
  const progress2 = Math.min(Math.max((scrollY - 200) / 400, 0), 1); // stage 2

  // 🔧 Image starts narrow (60%) and grows to full width (100%)
  const widthPercent = 60 + progress1 * 25 + progress2 * 15; // 60 → 85 → 100
  const clipInset = 15 - (progress1 * 10 + progress2 * 5);
  const translateY = 100 - (progress1 * 50 + progress2 * 30);
  const scale = 1 + progress1 * 0.05 + progress2 * 0.05;
  const textOpacity = Math.max(1 - (progress1 * 0.8 + progress2 * 0.8), 0);
  const overlayOpacity = 0.4 + progress1 * 0.2 + progress2 * 0.2;

  return (
    <section className="relative w-full h-[95vh] md:h-screen overflow-hidden flex items-center justify-center bg-white pt-[60px]">
      {/* --- Split Text Left & Right --- */}
      <div
        className="absolute inset-0 flex items-center justify-between px-6 md:px-16 z-10 pointer-events-none"
        style={{ opacity: textOpacity }}
      >
        <div className="max-w-sm">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#a38b69] mb-4">
            Empowering tomorrow’s growth
          </h2>
          <p className="text-lg md:text-xl text-gray-800">
            Transforming property, machinery & innovation across Ethiopia.
          </p>
        </div>
        <div className="max-w-sm text-right">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#a38b69] mb-4">
            Built on trust
          </h2>
          <p className="text-lg md:text-xl text-gray-800">
            Legacy, excellence, and sustainable value for our communities.
          </p>
        </div>
      </div>

      {/* --- Expanding Image (Full Cover on Scroll) --- */}
      <div
        className="relative transition-all duration-[800ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] will-change-transform rounded-3xl overflow-hidden shadow-lg"
        style={{
          width: `${widthPercent}%`,
          height: "75vh",
          transform: `scale(${scale}) translateY(${translateY}px)`,
          clipPath: `inset(0% ${clipInset}% 0% ${clipInset}%)`,
        }}
      >
        <Image
          src="/about.jpg"
          alt="Trust Business Group"
          fill
          priority
          className="object-cover object-center rounded-3xl"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/80"
          style={{ opacity: overlayOpacity }}
        />
      </div>

      {/* --- Center Title (Appears as Image Expands) --- */}
      <div
        className="absolute bottom-[22%] md:bottom-[18%] w-full text-center z-20 px-4 md:px-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: `translateY(${-(progress1 + progress2) * 40}px)`,
          opacity: 1 - textOpacity,
        }}
      >
        <h1
          className="text-5xl md:text-7xl font-bold mb-4 tracking-wide leading-tight bg-clip-text text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #bfa77a 0%, #a38b69 50%, #d6c49f 100%)",
          }}
        >
          Trust Business Group
        </h1>
        <p className="text-lg md:text-xl text-[#333] max-w-2xl mx-auto leading-relaxed">
          Building a legacy of excellence in property, machinery, and innovation
          across Ethiopia.
        </p>
      </div>
    </section>
  );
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

      <AnimatedHero />

      {/* --- About Content --- */}
      <section
        id="about"
        ref={sectionRef}
        className="relative pt-[100px] pb-20 px-4 md:px-10 bg-gray-50 flex flex-col items-center min-h-screen"
        style={{ fontFamily: "Times New Roman, serif" }}
      >
        <div className="w-full max-w-6xl">
          <div className="pt-12 px-6 md:px-8 max-w-5xl mx-auto text-gray-800">
            <h1 className="text-4xl font-bold mb-4 text-[#a38b69] text-center md:text-left leading-snug">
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
              <em className="text-[#a38b69]/90">
                to simplify complexity and create long-term value for our
                clients.
              </em>
            </p>
          </div>

          {/* Vision & Mission */}
          <div className="bg-white rounded-2xl shadow-md p-8 md:p-12 mt-16">
            <h2 className="text-3xl font-semibold text-center mb-10 text-[#bfa77a]">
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

          {/* Property & Machinery */}
          <div className="mt-24 bg-[#f9f9f9] rounded-2xl shadow-inner p-8 md:p-12 border border-gray-100">
            <h2 className="text-3xl md:text-4xl font-bold text-[#a38b69] text-center mb-10">
              Property & Machinery Management Division
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed text-center max-w-3xl mx-auto mb-12">
              Our Property & Machinery Division is the operational backbone of
              Trust Business Group. We manage real estate portfolios with
              precision, supply modern construction and industrial equipment,
              and provide turnkey support for sustainable growth.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                {
                  src: "/pexels-cristian-rojas-7617028.jpg",
                  alt: "Luxury residential property",
                },
                {
                  src: "/pexels-erick-frias-cruceta-1919781444-34206834.jpg",
                  alt: "Heavy machinery for distribution",
                },
                {
                  src: "/pexels-heyho-7534561.jpg",
                  alt: "Commercial building",
                },
              ].map((img, idx) => (
                <div key={idx} className="relative h-56 rounded-xl overflow-hidden">
                  <ImageWithFallback
                    src={img.src}
                    fallbackSrc="/placeholder.jpg"
                    alt={img.alt}
                    fill
                    className="object-cover object-center"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full border-t border-gray-200 mt-24">
          <Footer />
        </div>
      </section>
    </>
  );
}
