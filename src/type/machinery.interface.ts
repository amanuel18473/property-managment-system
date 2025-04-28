export interface MachineryItem {
  id: string;
  title: string;
  description: string;
  category: "agriculture" | "construction" | "industrial" | string;
  brand: string;
  model: string;
  year: number;
  images: string[];
  price: number;
  rentPrice: number;
  negotiable: boolean;
  location: string;
  isFeatured: boolean;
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
    images: ["/images/excavator.png", "/images/crane.png"],
    price: 25000,
    rentPrice: 150,
    negotiable: true,
    location: "Bahir Dar",
    isFeatured: true,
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
    images: ["/images/excavator.png", "/images/crane.png"],
    price: 82000,
    rentPrice: 500,
    negotiable: false,
    location: "Addis Ababa",
    isFeatured: false,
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
    images: ["/images/excavator.png", "/images/crane.png"],
    price: 3500,
    rentPrice: 60,
    negotiable: true,
    location: "Hawassa",
    isFeatured: true,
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
    images: ["/images/harvester1.png", "/images/harvester2.png"],
    price: 18000,
    rentPrice: 200,
    negotiable: true,
    location: "Gondar",
    isFeatured: false,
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
    images: ["/images/loader1.png", "/images/loader2.png"],
    price: 60000,
    rentPrice: 450,
    negotiable: false,
    location: "Mekelle",
    isFeatured: true,
  },
  {
    id: "mach-006",
    title: "Bosch Industrial Drill",
    description: "High-performance industrial drill for heavy-duty operations.",
    category: "industrial",
    brand: "Bosch",
    model: "GBH 5-40 DCE",
    year: 2022,
    images: ["/images/drill1.png", "/images/drill2.png"],
    price: 1200,
    rentPrice: 25,
    negotiable: true,
    location: "Jimma",
    isFeatured: false,
  },
  {
    id: "mach-007",
    title: "New Holland Baler",
    description: "Efficient hay baler with high compaction and low fuel use.",
    category: "agriculture",
    brand: "New Holland",
    model: "Roll-Belt 450",
    year: 2020,
    images: ["/images/baler1.png", "/images/baler2.png"],
    price: 10000,
    rentPrice: 120,
    negotiable: true,
    location: "Debre Markos",
    isFeatured: true,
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
    images: ["/images/excavator.png", "/images/excavator2.png"],
    price: 45000,
    rentPrice: 300,
    negotiable: false,
    location: "Addis Ababa",
    isFeatured: false,
  },
];
