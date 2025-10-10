import { NextResponse } from "next/server";

export async function GET() {
  const navData = [
    // ----------------------------
    // Left side links
    // ----------------------------
    { name: "About", href: "about" },

    {
      name: "Property",
      mega: true,
      items: [
        {
          title: "Luxury Apartments",//category item
          href: "/properties/apartments",
          img: "/images/property/apartments-main.jpg",
          location: "Bole, Addis Ababa",
          subItems: [
            {
              title: "Skyview Residence",
              desc: "Modern apartments with panoramic skyline views.",
              img: "/images/property/apartment-1.jpg",
            },
            {
              title: "Pearl Towers",
              desc: "Premium high-rise living with top-tier amenities.",
              img: "/images/property/apartment-2.jpg",
            },
            {
              title: "Riverside Homes",
              desc: "Luxury family apartments near riverside parks.",
              img: "/images/property/apartment-3.jpg",
            },
          ],
        },
        {
          title: "Exclusive Villas",
          href: "/properties/villas",
          img: "/images/property/villas-main.jpg",
          location: "Summit, Addis Ababa",
          subItems: [
            {
              title: "Palm Grove Villas",
              desc: "Private villas surrounded by gardens and nature.",
              img: "/images/property/villa-1.jpg",
            },
            {
              title: "Coral Beach Villas",
              desc: "Luxury coastal-style living in Addis’ greenbelt zone.",
              img: "/images/property/villa-2.jpg",
            },
            {
              title: "Sobha Reserve Estates",
              desc: "High-end gated villas with complete privacy.",
              img: "/images/property/villa-3.jpg",
            },
          ],
        },
        {
          title: "Villaments",
          href: "/properties/villaments",
          img: "/images/property/villaments-main.jpg",
          location: "Old Airport, Addis Ababa",
          subItems: [
            {
              title: "Garden View Villaments",
              desc: "Hybrid villa-apartment living overlooking lush greenery.",
              img: "/images/property/villament-1.jpg",
            },
            {
              title: "Elite Town Residences",
              desc: "Sophisticated villaments for urban professionals.",
              img: "/images/property/villament-2.jpg",
            },
          ],
        },
      ],
    },

    {
      name: "Machinery",
      mega: true,
      items: [
        {
          title: "Heavy Equipment",
          href: "/machinery/heavy",
          img: "/images/machinery/machinery-1.png",
          location: "Warehouse Zone A",
          subItems: [
            {
              title: "Cranes",
              desc: "High-capacity cranes for industrial lifting operations.",
              img: "/images/machinery/crane.jpg",
            },
            {
              title: "Excavators",
              desc: "Reliable excavators for construction and mining work.",
              img: "/images/machinery/excavator.jpg",
            },
            {
              title: "Bulldozers",
              desc: "Heavy-duty bulldozers for rough terrain projects.",
              img: "/images/machinery/bulldozer.jpg",
            },
          ],
        },
        {
          title: "Light Tools",
          href: "/machinery/tools",
          img: "/images/machinery/machinery-2.png",
          location: "Warehouse Zone B",
          subItems: [
            {
              title: "Loaders",
              desc: "Versatile loaders for construction and landscaping.",
              img: "/images/machinery/loader.jpg",
            },
            {
              title: "Power Generators",
              desc: "Industrial-grade power supply for any worksite.",
              img: "/images/machinery/generator.jpg",
            },
          ],
        },
      ],
    },

    // ----------------------------
    // Right side links
    // ----------------------------
    { name: "Services", href: "services" },
    { name: "Contact", href: "contact" },
  ];

  return NextResponse.json(navData);
}
