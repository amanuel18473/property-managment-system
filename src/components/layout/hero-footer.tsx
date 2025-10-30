"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Facebook, Linkedin, Mail, Phone, MapPin, Globe } from "lucide-react";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import { getAllProperties } from "@/services/property-service";
import { getAllMachinery } from "@/services/machinery-service";

interface CategoryItem {
  _id: string;
  name: string;
  properties: {
    _id: string;
    name: string;
  }[];
}

export default function Footer() {
  const [propertyCategories, setPropertyCategories] = useState<CategoryItem[]>([]);
  const [machineryCategories, setMachineryCategories] = useState<CategoryItem[]>([]);

  const servicesInfo = [
    "Advisory and Consultancy",
    "Insurance",
    "Management",
    "Property Listing and Marketing",
    "Tenant Screening and Leasing",
    "Rent Collection & Financial Management",
    "Maintenance & Repairs Coordination",
    "Legal & Compliance Support",
  ];

  const contactInfo = {
    address: "Bole St. Wollo Sfr, Semay Tower 7th floor, Addis Ababa, Ethiopia",
    phone: "+251 912 345 678",
    email: "info@trustbusinessgroup.com",
    website: "www.ethiotrustasset.com",
  };

  const resourcesInfo = [
    { name: "Blog", link: "/blog" },
    { name: "Guides", link: "/guides" },
    { name: "FAQ", link: "/pages/faqs" },
    { name: "Tips & Advice", link: "/tips" },
    { name: "Maintenance Checklist", link: "/maintenance-checklist" },
    { name: "Tenant Retention Strategies", link: "/tenant-strategies" },
    { name: "Maximizing Rental Income", link: "/rental-income" },
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        const propRes = await getAllProperties({ limit: 10, page: 1 });
        const properties =
          propRes?.data
            ?.filter(
              (cat: any) =>
                cat?.name &&
                cat?.properties?.length > 0 &&
                Array.isArray(cat.properties)
            )
            .map((cat: any) => ({
              _id: cat._id,
              name: cat.name,
              properties: cat.properties.map((p: any) => ({
                _id: p._id,
                name: p.name,
              })),
            })) ?? [];

        const machRes = await getAllMachinery({ limit: 10, page: 1 });
        const machineries =
          machRes?.data
            ?.filter(
              (cat: any) =>
                cat?.name &&
                cat?.machineries?.length > 0 &&
                Array.isArray(cat.machineries)
            )
            .map((cat: any) => ({
              _id: cat._id,
              name: cat.name,
              properties: cat.machineries.map((m: any) => ({
                _id: m._id,
                name: m.name,
              })),
            })) ?? [];

        setPropertyCategories(properties);
        setMachineryCategories(machineries);
      } catch (error) {
        console.error("Error loading footer categories:", error);
      }
    };
    loadData();
  }, []);

  return (
    <footer className="bg-[#fbfbfb] text-[#444] text-sm font-sans">
      {/* Centered Logo */}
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

      {/* Main Links – Property & Machinery left, Services & Contact right */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pb-24 flex justify-between gap-10 flex-wrap">
        
        {/* Left: Property & Machinery */}
        <div className="flex flex-wrap gap-x-12 gap-y-16">
          {propertyCategories.map((cat) => (
            <div key={cat._id}>
              <h4 className="text-[13px] font-semibold mb-3 tracking-widest text-black uppercase">
                <Link
                  href={`/property/category/${cat._id}`}
                  className="hover:text-[#cfa574] transition-colors"
                >
                  {cat.name}
                </Link>
              </h4>
              <ul className="space-y-1.5 text-xs leading-relaxed">
                {cat.properties.slice(0, 4).map((p) => (
                  <li key={p._id}>
                    <Link
                      href={`/property/${p._id}`}
                      className="hover:text-[#cfa574] transition-colors"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {machineryCategories.map((cat) => (
            <div key={cat._id}>
              <h4 className="text-[13px] font-semibold mb-3 tracking-widest text-black uppercase">
                <Link
                  href={`/machinery/category/${cat._id}`}
                  className="hover:text-[#cfa574] transition-colors"
                >
                  {cat.name}
                </Link>
              </h4>
              <ul className="space-y-1.5 text-xs leading-relaxed">
                {cat.properties.slice(0, 4).map((m) => (
                  <li key={m._id}>
                    <Link
                      href={`/machinery/${m._id}`}
                      className="hover:text-[#cfa574] transition-colors"
                    >
                      {m.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Right: Services & Contact & Resources */}
        <div className="flex flex-wrap gap-x-12 gap-y-16 justify-end">
          {/* Services */}
          <div>
            <h4 className="text-[13px] font-semibold mb-3 tracking-widest text-black uppercase">
              Services
            </h4>
            <ul className="space-y-1.5 text-xs leading-relaxed">
              {servicesInfo.map((s, i) => (
                <li key={i}>
                  <span className="hover:text-[#cfa574] cursor-default">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[13px] font-semibold mb-3 tracking-widest text-black uppercase">
              Contact
            </h4>
            <ul className="space-y-2 text-xs leading-relaxed">
              <li className="flex items-start gap-1">
                <MapPin className="w-4 h-4 mt-1" /> {contactInfo.address}
              </li>
              <li className="flex items-center gap-1">
                <Phone className="w-4 h-4" /> {contactInfo.phone}
              </li>
              <li className="flex items-center gap-1">
                <Mail className="w-4 h-4" /> {contactInfo.email}
              </li>
              <li className="flex items-center gap-1">
                <Globe className="w-4 h-4" /> {contactInfo.website}
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-[13px] font-semibold mb-3 tracking-widest text-black uppercase">
              Resources
            </h4>
            <ul className="space-y-1.5 text-xs leading-relaxed">
              {resourcesInfo.map((r, i) => (
                <li key={i}>
                  <Link
                    href={r.link}
                    className="hover:text-[#cfa574] transition-colors"
                  >
                    {r.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#e4e4e4] bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[12px] uppercase text-[#777] text-center md:text-left tracking-widest">
            © {new Date().getFullYear()}{" "}
            <span className="font-medium text-black">Trust Business Group</span>. All Rights Reserved.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center w-full md:w-auto gap-4">
            <div className="flex justify-center gap-5">
              <Link
                href="https://www.facebook.com/p/Trust-Tech-100093508400783/"
                target="_blank"
                className="text-[#222] hover:text-[#cfa574]"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link
                href="https://et.linkedin.com/company/trust-techeth"
                target="_blank"
                className="text-[#222] hover:text-[#cfa574]"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>

            <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest">
              <Link href="/terms" className="hover:text-[#cfa574]">Terms of Service</Link>
              <span>|</span>
              <Link href="/privacy" className="hover:text-[#cfa574]">Privacy Policy</Link>
              <span>|</span>
              <Link href="/help" className="hover:text-[#cfa574]">Help Center</Link>
              <span>|</span>
              <Link href="/pages/faqs" className="hover:text-[#cfa574]">FAQs</Link>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center p-3 font-sans">
          <p className="text-sm text-gray-600">
            Powered By: <span className="text-black font-semibold">Trust Technologies</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
