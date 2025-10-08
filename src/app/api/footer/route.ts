import { NextResponse } from "next/server";

export async function GET() {
  const data = {
    categories: [
      {
        title: "Apartments",
        links: ["The Tranquil", "Pearlside Marina", "The Serene", "Canalside"],
      },
      {
        title: "Villas",
        links: ["Sobha Reserve", "Palm Grove", "Sobha Estates"],
      },
      {
        title: "Villaments",
        links: ["Golf Ridges at Sobha One"],
      },
      {
        title: "Machineries",
        links: ["Excavators", "Cranes", "Loaders"],
      },
    ],
    socials: [
      { icon: "Facebook", href: "https://facebook.com" },
      { icon: "Instagram", href: "https://instagram.com" },
      { icon: "Linkedin", href: "https://linkedin.com" },
      { icon: "Youtube", href: "https://youtube.com" },
      { icon: "Twitter", href: "https://twitter.com" },
    ],
    partners: [
      {
        name: "Partner A",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
        href: "#",
      },
      {
        name: "Partner B",
        logo: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg",
      },
      {
        name: "Partner C",
        logo: "https://upload.wikimedia.org/wikipedia/commons/6/64/Expressjs.png",
      },
    ],
    faqs: [
      {
        q: "How can I contact Trust Business Group?",
        a: "You can reach us via our contact form or by visiting our offices listed on our contact page.",
      },
      {
        q: "What services do you offer?",
        a: "We provide real estate, construction, and technology services across the UAE and Africa.",
      },
      {
        q: "Do you have partner programs?",
        a: "Yes, we collaborate with top-tier firms in real estate and infrastructure development.",
      },
    ],
  };

  return NextResponse.json(data);
}
