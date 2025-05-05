import React from "react";
import ImageWithFallback from "../../../components/shared/image-with-fallback";

const aboutHomeData = {
  title: "Better building management, better living",
  description:
    "Experience the difference that thoughtful, efficient building management can make. From...",
  image: {
    url: "/images/about-us-hero.png",
    alt: "About Us Hero Image",
  },
};

export default function AboutUsHero() {
  return (
    <section
      id="hero"
      className="min-w-full h-[80vh] md:h-[90vh] relative flex-shrink-0"
    >
      <ImageWithFallback
        src={aboutHomeData.image.url}
        fallbackSrc="/placholder.svg"
        alt={aboutHomeData.image.alt || "About Us Hero Image"}
        fill
        placeholder="blur"
        blurDataURL="/placeholder.svg"
        className="object-cover"
        priority
      />

      {/* Text with overlay background on image */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/50 flex flex-col items-start justify-center">
        <div className="container mx-auto px-6">
          <div className="w-full md:w-3/5 lg:w-1/2 max-w-3xl">
            <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              {aboutHomeData.title}
            </h1>
            <p className="text-white/90 text-xl md:text-2xl leading-relaxed mb-8">
              {aboutHomeData.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
