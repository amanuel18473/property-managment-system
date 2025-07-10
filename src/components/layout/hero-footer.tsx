"use client";

import React, { useState } from "react";
import {
  LucideIcon,
  Mail,
  Phone,
  MapPin,
  Building2,
  Truck,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// --- Type Definitions ---
interface FooterLink {
  label: string;
  href: string;
}

interface FooterLinkColumnProps {
  title: string;
  links: FooterLink[];
  icon?: LucideIcon;
}

const footerLinks = {
  company: [
    { label: "About Us", href: "/#about" },
    { label: "Our Team", href: "/#agents" },
    { label: "Careers", href: "/#careers" },
    { label: "Blog", href: "/#blog" },
  ],
  property: [
    { label: "Browse Properties", href: "/property" },
    { label: "Property Sales", href: "/property?type=buy" },
    { label: "Property Rentals", href: "/property?type=rent" },
  ],
  machinery: [
    { label: "Browse Machinery", href: "/machinery" },
    { label: "Machinery Sales", href: "/machinery/type=buy" },
    { label: "Machinery Rentals", href: "/machinery/type=rent" },
  ],
  support: [
    { label: "Help Center", href: "/contact-us" },
    { label: "FAQs", href: "/#faqs" },
  ],
};

const contactInfo = {
  address: "Bole St. Wollo Sefer, Semay Tower 7th floor, Addis Ababa, Ethiopia",
  phone: "+251 983 323 373",
  email: "contact@ethiotrustasset.com",
};

// ✅ Footer Link Column With Accordion
const FooterLinkColumn: React.FC<FooterLinkColumnProps> = ({
  title,
  links,
  icon: Icon,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => setIsOpen(!isOpen);

  return (
    <div className="transition-all duration-300 hover:translate-y-[-2px]">
      <button
        className="flex justify-between items-center w-full md:cursor-default"
        onClick={toggleAccordion}
      >
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-white md:mb-4">
          {Icon && (
            <Icon
              size={20}
              className="text-yellow-400 transition-transform duration-300 group-hover:scale-110"
            />
          )}
          {title}
        </h3>
        <ChevronDown
          className={`md:hidden transition-transform ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
          size={20}
        />
      </button>

      <ul
        className={`space-y-2.5 overflow-hidden transition-all duration-300 md:block ${
          isOpen ? "max-h-96 mb-4" : "max-h-0"
        } md:max-h-full`}
      >
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-gray-400 hover:text-yellow-400 transition-all duration-300 relative group"
              aria-label={`Navigate to ${link.label}`}
            >
              <span className="relative z-10  line-clamp-3 break-words">
                {link.label}
              </span>
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

// ✅ Main Footer Component
export default function HeroFooter() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-950 text-white">
      {/* Top Section */}
      <div className="max-w-screen-xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-12">
          {/* Brand & Socials */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-4 group">
              <div className="relative group-hover:rotate-6 transition-transform duration-300">
                <Image
                  src="/images/trust-property-logo1.png"
                  alt="Trust Business Group Logo"
                  width={60}
                  height={60}
                  className="rounded-full bg-white p-0.5 shadow-md transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <h2 className="text-xl font-bold text-yellow-400 uppercase tracking-wider">
                Trust Business Group
              </h2>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-xs">
              Your trusted partner in property and machinery solutions.
            </p>
          </div>

          {/* Footer Links */}
          <FooterLinkColumn
            title="Property"
            links={footerLinks.property}
            icon={Building2}
          />
          <FooterLinkColumn
            title="Machinery"
            links={footerLinks.machinery}
            icon={Truck}
          />
          <FooterLinkColumn
            title="Company"
            links={footerLinks.company}
            icon={Building2}
          />

          {/* Contact Info */}
          <div className="lg:col-span-1 md:col-span-2 sm:col-span-1">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3 text-gray-400 group">
                <div className="bg-gray-800 p-2 rounded-full group-hover:bg-yellow-400 group-hover:text-gray-900 transition-colors duration-300">
                  <MapPin
                    className="text-yellow-400 group-hover:text-gray-900 transition-colors duration-300"
                    size={18}
                  />
                </div>
                <span className="leading-snug group-hover:text-yellow-400 transition-colors duration-300">
                  {contactInfo.address}
                </span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 group">
                <div className="bg-gray-800 p-2 rounded-full group-hover:bg-yellow-400 group-hover:text-gray-900 transition-colors duration-300">
                  <Phone
                    className="text-yellow-400 group-hover:text-gray-900 transition-colors duration-300"
                    size={18}
                  />
                </div>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="group-hover:text-yellow-400 transition-colors duration-300"
                >
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 group  line-clamp-3 break-words">
                <div className="bg-gray-800 p-2 rounded-full group-hover:bg-yellow-400 group-hover:text-gray-900 transition-colors duration-300">
                  <Mail
                    className="text-yellow-400 group-hover:text-gray-900 transition-colors duration-300"
                    size={18}
                  />
                </div>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="group-hover:text-yellow-400 transition-colors duration-300 text-wrap line-clamp-2 max-w-fit"
                >
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 bg-gray-950">
        <div className="max-w-screen-xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Trust Business Group. All Rights
            Reserved.
          </p>
          <div className="flex gap-x-6 gap-y-2 text-xs flex-wrap justify-center">
            {[
              { label: "Terms of Service", href: "/terms" },
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Help Center", href: "/help" },
              { label: "FAQs", href: "/faqs" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-500 hover:text-yellow-400 transition-all duration-300 relative group"
                aria-label={item.label}
              >
                <span className="relative z-10">{item.label}</span>
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>
        </div>
        <div className="flex justify-center items-center p-3 font-sans">
          <p className="text-xl text-gray-500">
            Powered By: Trust Technologies
          </p>
        </div>
      </div>
    </footer>
  );
}
