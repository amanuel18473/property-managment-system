export type SubItem = {
  title: string;
  desc: string;
  img: string;
};

export type MegaNavItem = {
  title: string;
  href: string;
  img: string;
  location: string;
  subItems: SubItem[];
};

export type NavLinkType =
  | {
      type: "mega";
      name: string;
      items: MegaNavItem[];
    }
  | {
      type: "link";
      name: string;
      href: string;
    };

export const navLinks: NavLinkType[] = [
  { type: "link", name: "About", href: "about" },
  {
    type: "mega",
    name: "Property",
    items: [
      {
        title: "Luxury Apartments",
        href: "/properties/apartments",
        img: "/images/property/apartments-main.jpg",
        location: "Bole, Addis Ababa",
        subItems: [
          {
            title: "Skyview Tower",
            desc: "Elegant apartments with skyline views and rooftop lounges.",
            img: "/images/property/apartment-1.jpg",
          },
          {
            title: "Pearl Residence",
            desc: "Modern living spaces designed for comfort and elegance.",
            img: "/images/property/apartment-2.jpg",
          },
        ],
      },
      {
        title: "Villas",
        href: "/properties/villas",
        img: "/images/property/villas-main.jpg",
        location: "Summit, Addis Ababa",
        subItems: [
          {
            title: "Palm Grove Villas",
            desc: "Private villas surrounded by gardens.",
            img: "/images/property/villa-1.jpg",
          },
          {
            title: "Elite Heights",
            desc: "Modern villas with premium amenities.",
            img: "/images/property/villa-2.jpg",
          },
        ],
      },
    ],
  },
  {
    type: "mega",
    name: "Machinery",
    items: [
      {
        title: "Heavy Equipment",
        href: "/machinery/heavy",
        img: "/images/machinery/machinery-1.png",
        location: "Warehouse Zone A",
        subItems: [
          {
            title: "Cranes",
            desc: "High-performance cranes for heavy lifting.",
            img: "/images/machinery/crane.jpg",
          },
          {
            title: "Excavators",
            desc: "Durable excavators for large-scale projects.",
            img: "/images/machinery/excavator.jpg",
          },
        ],
      },
    ],
  },
  { type: "link", name: "Services", href: "services" },
  { type: "link", name: "Contact", href: "contact" },
];
