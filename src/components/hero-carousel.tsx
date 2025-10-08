"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

const heroImages = ["/part1.webp", "/part2.webp", "/part-3.webp"]; // your background images

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(Math.floor(Math.random() * heroImages.length));
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const maxScroll = 1100;
  const progress = Math.min(scrollY / maxScroll, 1);

  // 🔸 Scale the entire section slightly when scrolling down
  const scale = 1 - Math.min(progress * 0.05, 0.05);

  // 🔸 ClipPath Morph: Circle → Semi → Rectangle (bidirectional)
  let clipPath = "";
  if (progress < 0.12) {
    clipPath = `circle(${10 + progress * 150}% at 50% 90%)`;
  } else if (progress < 0.4) {
    const radius = 60 + (progress - 0.12) * 450;
    clipPath = `circle(${radius}% at 50% 80%)`;
  } else if (progress < 0.8) {
    const radius = 120 + (progress - 0.4) * 600;
    clipPath = `circle(${radius}% at 50% 70%)`;
  } else {
    clipPath = `inset(0% 0% 0% 0%)`;
  }

  // 🔸 Opacity fades in/out smoothly
  const opacity =
    progress < 0.1
      ? progress * 10
      : progress < 0.8
      ? 1
      : 1 - (progress - 0.8) * 0.9;

  // 🔸 Size & Position adjustments mirrored both ways
  const height =
    progress < 0.4 ? `${70 + progress * 80}%` : progress < 0.8 ? "96%" : "100%";
  const top = progress < 0.4 ? "24%" : progress < 0.8 ? "8%" : "0%";

  // 👇 The key full-width logic
  const width = progress < 0.8 ? "92%" : "100vw";
  const left = progress < 0.8 ? "50%" : "0";
  const translateX = progress < 0.8 ? "-50%" : "0";

  const borderRadius = progress > 0.8 ? "0" : "2.8rem";
  const transition = `all 1.8s cubic-bezier(0.25, 1, 0.5, 1)`;

  return (
    <section
      className="relative h-screen w-full overflow-hidden"
      style={{
        transform: `scale(${scale})`,
        transformOrigin: "center top",
        transition: "transform 0.6s ease-out",
      }}
    >
      {/* 🖼 Background */}
      <div className="absolute inset-0">
        <Image
          src={heroImages[currentIndex]}
          alt="Hero Background"
          fill
          priority
          className="object-cover transition-transform duration-[2200ms] ease-[cubic-bezier(0.25,1,0.5,1)]"
          style={{ transform: `scale(${1 + progress * 0.08})` }}
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/25 pointer-events-none" />

      {/* 🪄 Morphing White Card */}
      <div
        className="absolute z-20 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
        style={{
          clipPath,
          opacity,
          width,
          height,
          top,
          left,
          transform: `translateX(${translateX})`,
          borderRadius,
          transition,
        }}
      >
        <div className="h-full w-full flex flex-col justify-center">
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12 px-8 md:px-14 lg:px-24">
            {/* ✍️ Text Section */}
            <div className="text-left animate-fadeSlideUp">
              <h2 className="text-[2.8rem] md:text-[4rem] font-[Times_New_Roman] font-bold leading-[1.1] mb-8 text-black">
                Trust Business Group <br />
                <span className="italic font-normal">Property & Machinery</span>
              </h2>
              <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-10 max-w-xl font-[Times_New_Roman]">
                We deliver innovative property management & machinery solutions
                that blend technology, service, and strategy — creating lasting
                value and exceptional experiences across Ethiopia.
              </p>
              <button className="border border-black px-8 py-3 rounded-full text-base md:text-lg font-[Times_New_Roman] text-black font-semibold tracking-wider hover:bg-black hover:text-white transition-all duration-300">
                Explore More
              </button>
            </div>

            {/* 👤 Image Section */}
            <div className="relative w-full h-[400px] md:h-[500px] lg:h-[550px] flex items-center justify-center animate-fadeSlideUp delay-150">
              <Image
                src="/persons.png"
                alt="Team"
                fill
                className="object-contain object-center rounded-[1.5rem] transition-transform duration-[1600ms] ease-[cubic-bezier(0.25,1,0.5,1)] hover:scale-[1.04]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ⬇️ Explore Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-white animate-bounce z-30">
        <span className="uppercase text-sm tracking-widest mb-2 opacity-90 font-[Times_New_Roman]">
          Explore
        </span>
        <ChevronDown size={34} className="opacity-90" />
      </div>

      <style jsx>{`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeSlideUp {
          animation: fadeSlideUp 1.6s ease-out forwards;
        }
        .delay-150 {
          animation-delay: 0.4s;
        }
        @keyframes bounce {
          0%,
          100% {
            transform: translate(-50%, 0);
          }
          50% {
            transform: translate(-50%, -12px);
          }
        }
        .animate-bounce {
          animation: bounce 2.8s infinite;
        }
      `}</style>
    </section>
  );
}
