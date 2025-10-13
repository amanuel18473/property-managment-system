"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  PhoneCall,
  MessageCircle,
  Rotate3D,
} from "lucide-react";
import ImageWithFallback from "@/components/shared/image-with-fallback";

const icons: Record<string, any> = {
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Twitter,
};

interface FooterCategory {
  title: string;
  links: string[];
}

interface SocialLink {
  icon: keyof typeof icons;
  href: string;
}

export default function Footer() {
  const [categories, setCategories] = useState<FooterCategory[]>([]);
  const [socials, setSocials] = useState<SocialLink[]>([]);

  useEffect(() => {
    fetch("/api/footer")
      .then((res) => res.json())
      .then((data) => {
        if (data?.categories) setCategories(data.categories);
        if (data?.socials) setSocials(data.socials);
      })
      .catch((err) => console.error("Footer data error:", err));
  }, []);

  return (
    <footer className="bg-[#fbfbfb] text-[#444] text-sm font-sans">
      {/* ---- Centered Logo + Divider ---- */}
      <div className="relative flex justify-center items-center py-20">
        <div className="absolute inset-x-0 top-1/2 border-t border-[#cfa574]/50"></div>
        <div className="bg-[#fbfbfb] px-10 relative z-10">
          <ImageWithFallback
            src="/trust-bussiness-group-logo.svg"
            alt="Trust Business Group"
            width={180}
            height={180}
            className="object-contain mx-auto max-h-20"
          />
        </div>
      </div>

      {/* ---- Main Links Area ---- */}
      <div className="max-w-7xl mx-auto px-8 pb-24 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-12 gap-y-16 text-left">
        {/* Dynamic categories from backend */}
        {categories.map((category, idx) => (
          <div key={idx}>
            <h4 className="text-[13px] font-semibold mb-3 tracking-widest text-black uppercase">
              {category.title}
            </h4>
            <ul className="space-y-1.5 text-xs leading-relaxed">
              {category.links.map((item, linkIdx) => (
                <li key={linkIdx}>
                  <Link
                    href="#"
                    className="hover:text-[#cfa574] transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* ---- ABOUT US column ---- */}
        <div>
          <h4 className="text-[13px] font-semibold mb-3 tracking-widest text-black uppercase">
            About Us
          </h4>
          <ul className="space-y-1.5 text-xs leading-relaxed">
            {[
              { label: "Overview", href: "/about#overview" },
              { label: "Legacy", href: "/about#legacy" },
              { label: "Leadership Team", href: "/about#team" },
              { label: "Craftsmanship", href: "/about#craftsmanship" },
              { label: "Thoughtful Design", href: "/about#design" },
              { label: "Signature Quality", href: "/about#quality" },
              { label: "Sustainability", href: "/about#sustainability" },
              { label: "Philanthropy", href: "/about#philanthropy" },
            ].map((item, idx) => (
              <li key={idx}>
                <Link
                  href={item.href}
                  className="hover:text-[#cfa574] transition-colors duration-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ---- CONTACT US column ---- */}
        <div>
          <h4 className="text-[13px] font-semibold mb-3 tracking-widest text-black uppercase">
            Contact Us
          </h4>
          <ul className="space-y-1.5 text-xs leading-relaxed">
            {[
              { label: "Channel Partner", href: "/channel-partner" },
              { label: "Careers", href: "/careers" },
              { label: "Our Presence", href: "/our-presence" },
              { label: "FAQ", href: "/faqs" },
              { label: "Digital Walkthrough", href: "/digital-walkthrough" },
            ].map((item, idx) => (
              <li key={idx}>
                <Link
                  href={item.href}
                  className="hover:text-[#cfa574] transition-colors duration-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ---- Bottom Bar ---- */}
      <div className="border-t border-[#e4e4e4] bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Side: Copyright */}
          <p className="text-[12px] uppercase text-[#777] text-center md:text-left tracking-widest">
            © {new Date().getFullYear()}{" "}
            <span className="font-medium text-black">
              Trust Business Group
            </span>
            , All Rights Reserved.
          </p>

          {/* Center: Social Icons */}
          <div className="flex justify-center items-center gap-5">
            {socials.length > 0
              ? socials.map((social, idx) => {
                  const Icon = icons[social.icon];
                  return (
                    <Link
                      key={idx}
                      href={social.href}
                      target="_blank"
                      className="text-[#222] hover:text-[#cfa574] transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                    </Link>
                  );
                })
              : [Instagram, Facebook, Linkedin, Youtube, Twitter].map(
                  (Icon, idx) => (
                    <Icon
                      key={idx}
                      className="w-5 h-5 text-[#222] hover:text-[#cfa574] cursor-pointer"
                    />
                  )
                )}
          </div>

          {/* Right Side: Buttons */}
          <div className="flex flex-wrap justify-center md:justify-end gap-3">
            <Link
              href="/walkthrough"
              className="flex items-center gap-2 bg-[#4c4c4c] text-white text-xs font-semibold px-5 py-3 rounded-full hover:bg-[#333] transition-all"
            >
              <span>WALKTHROUGH</span>
              <Rotate3D size={16} />
            </Link>

            <Link
              href="/callback"
              className="flex items-center gap-2 bg-[#4c4c4c] text-white text-xs font-semibold px-5 py-3 rounded-full hover:bg-[#333] transition-all"
            >
              <span>CALL BACK</span>
              <PhoneCall size={16} />
            </Link>

            <Link
              href="https://wa.me/"
              target="_blank"
              className="flex items-center gap-2 bg-[#4c4c4c] text-white text-xs font-semibold px-5 py-3 rounded-full hover:bg-[#333] transition-all"
            >
              <span>WHATSAPP</span>
              <MessageCircle size={16} />
            </Link>
          </div>
        </div>

        {/* Privacy & Sitemap */}
        <div className="border-t border-[#e4e4e4] py-3 flex flex-col md:flex-row items-center justify-center gap-4 text-[11px] uppercase text-[#333] tracking-widest">
          <Link
            href="/privacy"
            className="hover:text-[#cfa574] transition-colors"
          >
            Privacy Policy
          </Link>
          <span className="hidden md:inline">|</span>
          <Link
            href="/sitemap"
            className="hover:text-[#cfa574] transition-colors"
          >
            Sitemap
          </Link>
        </div>
      </div>
    </footer>
  );
}
