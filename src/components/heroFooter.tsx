import React from "react";
import {
  LucideIcon,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Building2,
  Truck,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { SocialIcons } from "@/type/socialIcons.interface";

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

// --- Configuration Data ---

const footerLinks: { [key: string]: FooterLink[] } = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/team" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
  ],
  property: [
    { label: "Browse Properties", href: "/property" },
    { label: "Property Sales", href: "/property/sales" },
    { label: "Property Rentals", href: "/property/rentals" },
  ],
  machinery: [
    { label: "Browse Machinery", href: "/machinery" },
    { label: "Machinery Sales", href: "/machinery/sales" },
    { label: "Machinery Rentals", href: "/machinery/rentals" },
  ],
  support: [
    { label: "Help Center", href: "/help" },
    { label: "FAQs", href: "/faqs" },
  ],
};

const socialLinks: SocialIcons[] = [
  {
    icon: Facebook,
    href: "https://facebook.com/trustbusinessgroup",
    label: "Facebook",
  },
  {
    icon: Twitter,
    href: "https://twitter.com/trustbusinessgroup",
    label: "Twitter",
  },
  {
    icon: Instagram,
    href: "https://instagram.com/trustbusinessgroup",
    label: "Instagram",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com/company/trustbusinessgroup",
    label: "LinkedIn",
  },
];

const contactInfo = {
  address: "Bole St. Wollo Sfr, Semay Tower 7th floor, Addis Ababa, Ethiopia",
  phone: "+251 912 345 678",
  email: "info@trustbusinessgroup.com",
};

// --- Helper Components ---

const FooterLinkColumn: React.FC<FooterLinkColumnProps> = ({
  title,
  links,
  icon: Icon,
}) => (
  <div>
    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
      {Icon && <Icon size={20} className="text-primary-yellow" />}
      {title}
    </h3>
    <ul className="space-y-2.5">
      {links.map((link: FooterLink) => (
        <li key={link.label}>
          <Link
            href={link.href}
            className="text-sm text-gray-400 hover:text-primary-yellow transition"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

// --- Main Footer Component ---

export default function HeroFooter() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Top Section */}
      <div className="max-w-screen-xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-12">
          {/* Brand & Socials */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/trust-property-logo.png"
                alt="Trust Business Group Logo"
                width={40}
                height={40}
                className="rounded-full bg-white p-0.5"
              />
              <h2 className="text-xl font-bold text-primary-yellow uppercase tracking-wider">
                Trust Business Group
              </h2>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-xs">
              Your trusted partner in property and machinery solutions.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="text-gray-400 hover:text-primary-yellow transition"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </Link>
              ))}
            </div>
          </div>

          {/* Footer Links Columns */}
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
          <FooterLinkColumn title="Company" links={footerLinks.company} />

          {/* Contact Info */}
          <div className="lg:col-span-1 md:col-span-2 sm:col-span-1">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin
                  className="text-primary-yellow mt-0.5 shrink-0"
                  size={18}
                />
                <span className="leading-snug">{contactInfo.address}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 hover:text-primary-yellow transition">
                <Phone className="text-primary-yellow shrink-0" size={18} />
                <a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 hover:text-primary-yellow transition">
                <Mail className="text-primary-yellow shrink-0" size={18} />
                <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-900 bg-gray-950">
        <div className="max-w-screen-xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Trust Business Group. All Rights
            Reserved.
          </p>
          <div className="flex gap-x-6 gap-y-2 text-xs flex-wrap justify-center">
            <Link
              href="/terms"
              className="text-gray-500 hover:text-primary-yellow transition"
            >
              Terms of Service
            </Link>
            <Link
              href="/privacy"
              className="text-gray-500 hover:text-primary-yellow transition"
            >
              Privacy Policy
            </Link>
            <Link
              href="/help"
              className="text-gray-500 hover:text-primary-yellow transition"
            >
              Help Center
            </Link>
            <Link
              href="/faqs"
              className="text-gray-500 hover:text-primary-yellow transition"
            >
              FAQs
            </Link>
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
