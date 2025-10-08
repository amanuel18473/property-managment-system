"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Example data (replace with your public folder images)
const properties = [
  {
    title: "Sobha Hartland II",
    location: "Addis Ababa, Ethiopia",
    image: "/Homepage New Launch desk Banner_1.jpg.webp",
    link: "/property/hartland-ii",
  },
  {
    title: "Crest Grande",
    location: "Addis Ababa, Ethiopia",
    image: "/Homepage-New-Launch-Banner-2.jpg.webp",
    
    
    link: "/property/crest-grande",
  },
  {
    title: "One Park Avenue",
    location: "Addis Ababa, Ethiopia",
    image: "/New Launch Banner 1440x618 – 16.jpg.webp",
    link: "/property/one-park-avenue",
  },
  {
    title: "Forest Villas",
    location: "Addis Ababa, Ethiopia",
    image: "/Homepage New Launch Banner Desk.jpg (1).webp",
    link: "/property/forest-villas",
  },
];

export default function ExploreLuxuryProperties() {
  return (
    <section className="relative py-16 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Explore Our Luxury Properties in the Trust Business Group
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Discover a curated selection of exclusive residences designed for
            modern living.
          </p>
        </div>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          loop={true}
          className="pb-12"
        >
          {properties.map((property, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (index ?? 0) * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={property.link}>
                  <Card className="overflow-hidden rounded-2xl shadow-lg group hover:shadow-2xl transition-all duration-500">
                    {/* Increased height for larger hero-like images */}
                    <div className="relative w-full h-[500px] md:h-[600px] lg:h-[700px]">
                      <Image
                        src={property.image}
                        alt={property.title}
                        fill
                        priority
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-yellow transition-colors">
                        {property.title}
                      </h3>
                      <p className="text-sm text-gray-600">{property.location}</p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
