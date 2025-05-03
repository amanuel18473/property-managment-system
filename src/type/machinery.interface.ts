type LocationMap = {
  latitude: string;
  longitude: string;
};
type Agent = {
  name: string;
  phone: string;
  email: string;
  company: string;
};

export interface MachineryItem {
  id: string;
  title: string;
  description: string;
  category: "agriculture" | "construction" | "industrial" | string;
  brand: string;
  model: string;
  year: number;
  imagesUrl: string[];
  videoUrl?: string;
  locatedAt: string;
  price: number;
  rentPrice: number;
  locationMap?: LocationMap;
  isFeatured: boolean;
  agent: Agent;
}
export const demoMachineryData: MachineryItem[] = [
  {
    id: "mach-001",
    title: "John Deere 5055E Tractor",
    description:
      "Reliable and efficient tractor suitable for medium-scale farming.",
    category: "agriculture",
    brand: "John Deere",
    model: "5055E",
    year: 2020,
    imagesUrl: [
      "/images/excavator.png",
      "/images/crane.png",
      "/images/crane.png",
    ],
    price: 25000,
    rentPrice: 150,

    locatedAt: "Bahir Dar",
    isFeatured: true,
    agent: {
      name: "Zelalem Yitbarek",
      phone: "+251-911-234-567",
      email: "zelalem@propertyhub.et",
      company: "ExploreX Realtors",
    },
  },
  {
    id: "mach-002",
    title: "CAT 320D Excavator",
    description:
      "Powerful excavator designed for heavy construction operations.",
    category: "construction",
    brand: "Caterpillar",
    model: "320D",
    year: 2018,
    imagesUrl: [
      "/images/excavator.png",
      "/images/crane.png",
      "/images/crane.png",
    ],
    price: 82000,
    rentPrice: 500,
    locatedAt: "Addis Ababa",
    isFeatured: false,
    agent: {
      name: "Zelalem Yitbarek",
      phone: "+251-911-234-567",
      email: "zelalem@propertyhub.et",
      company: "ExploreX Realtors",
    },
  },
  {
    id: "mach-003",
    title: "Miller Welding Machine",
    description:
      "Industrial-grade welding machine ideal for manufacturing use.",
    category: "industrial",
    brand: "Miller",
    model: "Maxstar 161",
    year: 2022,
    imagesUrl: [
      "/images/excavator.png",
      "/images/crane.png",
      "/images/crane.png",
    ],
    price: 3500,
    rentPrice: 60,
    locatedAt: "Hawassa",
    isFeatured: true,
    agent: {
      name: "Zelalem Yitbarek",
      phone: "+251-911-234-567",
      email: "zelalem@propertyhub.et",
      company: "ExploreX Realtors",
    },
  },
  {
    id: "mach-004",
    title: "Kubota Rice Combine Harvester",
    description:
      "Efficient rice harvesting with minimal labor and high output.",
    category: "agriculture",
    brand: "Kubota",
    model: "DC-70",
    year: 2021,
    imagesUrl: ["/images/harvester1.png", "/images/harvester2.png"],
    price: 18000,
    rentPrice: 200,

    locatedAt: "Gondar",
    isFeatured: false,
    agent: {
      name: "Zelalem Yitbarek",
      phone: "+251-911-234-567",
      email: "zelalem@propertyhub.et",
      company: "ExploreX Realtors",
    },
  },
  {
    id: "mach-005",
    title: "Volvo Wheel Loader",
    description:
      "Heavy-duty loader designed for rugged terrain and efficiency.",
    category: "construction",
    brand: "Volvo",
    model: "L90H",
    year: 2023,
    imagesUrl: ["/images/loader1.png", "/images/loader2.png"],
    price: 60000,
    rentPrice: 450,
    locatedAt: "Mekelle",
    isFeatured: true,
    agent: {
      name: "Zelalem Yitbarek",
      phone: "+251-911-234-567",
      email: "zelalem@propertyhub.et",
      company: "ExploreX Realtors",
    },
  },
  {
    id: "mach-006",
    title: "Bosch Industrial Drill",
    description: "High-performance industrial drill for heavy-duty operations.",
    category: "industrial",
    brand: "Bosch",
    model: "GBH 5-40 DCE",
    year: 2022,
    imagesUrl: ["/images/drill1.png", "/images/drill2.png"],
    price: 1200,
    rentPrice: 25,

    locatedAt: "Jimma",
    isFeatured: false,
    agent: {
      name: "Zelalem Yitbarek",
      phone: "+251-911-234-567",
      email: "zelalem@propertyhub.et",
      company: "ExploreX Realtors",
    },
  },
  {
    id: "mach-007",
    title: "New Holland Baler",
    description: "Efficient hay baler with high compaction and low fuel use.",
    category: "agriculture",
    brand: "New Holland",
    model: "Roll-Belt 450",
    year: 2020,
    imagesUrl: ["/images/baler1.png", "/images/baler2.png"],
    price: 10000,
    rentPrice: 120,

    locatedAt: "Debre Markos",
    isFeatured: true,
    agent: {
      name: "Zelalem Yitbarek",
      phone: "+251-911-234-567",
      email: "zelalem@propertyhub.et",
      company: "ExploreX Realtors",
    },
  },
  {
    id: "mach-012",
    title: "Caterpillar Hydraulic Excavator",
    description:
      "Powerful excavator perfect for construction and heavy lifting.",
    category: "construction",
    brand: "Caterpillar",
    model: "CAT 320D",
    year: 2019,
    imagesUrl: ["/images/excavator.png", "/images/excavator2.png"],
    price: 45000,
    rentPrice: 300,
    locatedAt: "Addis Ababa",
    isFeatured: false,
    agent: {
      name: "Zelalem Yitbarek",
      phone: "+251-911-234-567",
      email: "zelalem@propertyhub.et",
      company: "ExploreX Realtors",
    },
  },
];
