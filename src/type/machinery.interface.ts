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
];
