"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";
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

  const contactInfo = {
    address: "Bole St. Wollo Sfr, Semay Tower 7th floor, Addis Ababa, Ethiopia",
    phone: "+251 912 345 678",
    email: "info@trustbusinessgroup.com",
  };

  const expertiseList = [
    "Market Research & Analysis",
    "Investment Advisory",
    "Portfolio Management",
    "Strategic Property Marketing",
    "Financial Risk Assessment",
    "Tenant Relations & Retention",
    "Legal & Policy Consulting",
    "Sustainability Solutions",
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

      {/* Main Links – shifted right */}
      <div className="max-w-7xl mx-auto px-8 pb-24 flex justify-end">
        <div className="hidden md:grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-8 gap-x-12 gap-y-16">
          
          {/* Property Categories */}
          {propertyCategories.map((cat) => (
            <div key={cat._id}>
              <h4 className="text-[13px] font-semibold mb-3 tracking-widest text-black uppercase">
                <Link
                  href={`/property/${cat._id}`}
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

          {/* Machinery Categories */}
          {machineryCategories.map((cat) => (
            <div key={cat._id}>
              <h4 className="text-[13px] font-semibold mb-3 tracking-widest text-black uppercase">
                <Link
                  href={`/machinery/${cat._id}`}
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

          {/* Company Links */}
          <div>
            <h4 className="text-[13px] font-semibold mb-3 tracking-widest text-black uppercase">
              Company
            </h4>
            <ul className="space-y-1.5 text-xs leading-relaxed">
              <li><Link href="/about" className="hover:text-[#cfa574]">About Us</Link></li>
              <li><Link href="/team" className="hover:text-[#cfa574]">Our Team</Link></li>
              <li><Link href="/careers" className="hover:text-[#cfa574]">Careers</Link></li>
              <li><Link href="/blog" className="hover:text-[#cfa574]">Blog</Link></li>
            </ul>
          </div>

      

          {/* Expertise Section – plain text, uniform style */}
          <div>
            <h4 className="text-[13px] font-semibold mb-3 tracking-widest text-black uppercase">
              Expertise
            </h4>
            <ul className="space-y-1.5 text-xs leading-relaxed">
              {expertiseList.map((item, idx) => (
                <li key={idx}>
                  <span className="hover:text-[#cfa574] transition-colors">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#e4e4e4] bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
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
              <Link href="/faqs" className="hover:text-[#cfa574]">FAQs</Link>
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
