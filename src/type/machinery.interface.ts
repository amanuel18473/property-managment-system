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
  status: "for_sale" | "for_rent" | "sold" | "rented";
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
    id: "mach-002",
    title: "CAT 320D Excavator",
    description:
      "Powerful and versatile excavator designed for heavy construction operations. Features advanced hydraulic system, spacious operator cabin with excellent visibility, and fuel-efficient engine. Ideal for earthmoving, trenching, and demolition work.",
    category: "construction",
    brand: "Caterpillar",
    status: "for_sale",
    model: "320D",
    year: 2018,
    imagesUrl: [
      "/images/machinery/machinery-1.png",
      "/images/machinery/machinery-2.png",
      "/images/machinery/machinery-3.png",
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
      "Industrial-grade welding machine ideal for manufacturing use. Equipped with advanced inverter technology, multi-process capabilities, and precise control settings. Perfect for professional welding shops and industrial applications requiring high-quality welds.",
    category: "industrial",
    brand: "Miller",
    status: "for_sale",
    model: "Maxstar 161",
    year: 2022,
    imagesUrl: [
      "/images/machinery/machinery-2.png",
      "/images/machinery/machinery-1.png",
      "/images/machinery/machinery-3.png",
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
    id: "mach-001",
    title: "John Deere 5055E Tractor",
    description:
      "Reliable and efficient tractor suitable for medium-scale farming operations. Features a powerful engine, comfortable operator station, and versatile hydraulic system. Perfect for plowing, planting, harvesting, and various agricultural applications.",
    category: "agriculture",
    brand: "John Deere",
    model: "5055E",
    status: "for_sale",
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
    id: "mach-004",
    title: "Kubota Rice Combine Harvester",
    description:
      "Efficient rice harvesting machine with minimal labor requirements and high output capacity. Features advanced grain separation technology, adjustable cutting height, and spacious grain tank. Designed for maximum productivity in rice harvesting operations.",
    category: "agriculture",
    status: "for_rent",
    brand: "Kubota",
    model: "DC-70",
    year: 2021,
    imagesUrl: [
      "/images/machinery/machinery-3.png",
      "/images/machinery/machinery-1.png",
      "/images/machinery/machinery-2.png",
    ],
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
      "Heavy-duty loader designed for rugged terrain and maximum efficiency. Features advanced hydraulic system, ergonomic cabin design, and superior fuel economy. Ideal for construction sites, quarries, and material handling applications with its robust build and reliable performance.",
    category: "construction",
    status: "for_sale",
    brand: "Volvo",
    model: "L90H",
    year: 2023,
    imagesUrl: [
      "/images/machinery/machinery-1.png",
      "/images/machinery/machinery-2.png",
      "/images/machinery/machinery-3.png",
    ],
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
    description:
      "High-performance industrial drill designed for heavy-duty operations. Features variable speed control, vibration dampening technology, and ergonomic design for extended use. Perfect for concrete drilling, demolition work, and professional construction applications.",
    category: "industrial",
    status: "for_sale",
    brand: "Bosch",
    model: "GBH 5-40 DCE",
    year: 2022,
    imagesUrl: [
      "/images/property/img2.png",
      "/images/property/img1.png",
      "/images/property/img3.png",
    ],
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
    description:
      "Efficient hay baler featuring high compaction capabilities and low fuel consumption. Equipped with automatic tension control, easy-to-use monitor system, and durable pickup mechanism. Perfect for professional farmers looking to maximize their hay and straw baling operations.",
    category: "agriculture",
    status: "for_rent",
    brand: "New Holland",
    model: "Roll-Belt 450",
    year: 2020,
    imagesUrl: [
      "/images/property/img2.png",
      "/images/property/img1.png",
      "/images/property/img3.png",
    ],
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
      "Powerful excavator engineered for construction and heavy lifting operations. Features advanced hydraulic system, fuel-efficient engine, and state-of-the-art operator cabin with enhanced visibility and comfort. Ideal for large-scale construction projects, mining operations, and infrastructure development.",
    category: "construction",
    status: "for_rent",
    brand: "Caterpillar",
    model: "CAT 320D",
    year: 2019,
    imagesUrl: [
      "/images/property/img2.png",
      "/images/property/img1.png",
      "/images/property/img3.png",
    ],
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
