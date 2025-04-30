// types/property.ts

import { ReactNode } from "react";

export type PropertyItem = {
    status: string;
    category: ReactNode;
    id: number;
    title: string;
    imageUrl: string[];
    price: string;
    location: string;
    area: number;
    beds: number;
    rooms: number;
    showers: number;
    type: string;
  };
  export const propertyItems: PropertyItem[]= [

    {
      id: 1,
      title: "Modern Apartment",
      imageUrl: ["/images/poop.png", "/images/standard.png"],
      price: "1,200,000 ETB",
      location: "Addis Ababa, Bole",
      area: 120,
      beds: 3,
      rooms: 5,
      showers: 2,
      type: "Apartment",
      status: "Buy",
      category: undefined
    },
      {
        id: 2,
        title: "Luxury Villa",
        imageUrl: ["/images/standard.png", "/images/poop.png"],
        price: "3,500,000 ETB",
        location: "Addis Ababa, CMC",
        area: 350,
        beds: 5,
        rooms: 8,
        showers: 4,
        type: "Villa",
        status: "Rent",
        category: undefined
      },
      {
        id: 3,
        title: "Modern Apartment",
        imageUrl: ["/images/poop.png", "/images/standard.png"],
        price: "1,200,000 ETB",
        location: "Addis Ababa, Bole",
        area: 120,
        beds: 3,
        rooms: 5,
        showers: 2,
        type: "Apartment",
        status: "Buy",
        category: undefined
      },
      {
        id: 4,
        title: "City Office Space",
        imageUrl: ["/images/standard.png", "/images/poop.png"],
        price: "500,000 ETB",
        location: "Addis Ababa, Kazanchis",
        area: 85,
        beds: 0,
        rooms: 3,
        showers: 1,
        type: "Office",
        status: "Rent",
        category: undefined
      },
      {
        id: 5,
        title: "Modern Apartment",
        imageUrl: ["/images/poop.png", "/images/standard.png"],
        price: "1,200,000 ETB",
        location: "Addis Ababa, Bole",
        area: 120,
        beds: 3,
        rooms: 5,
        showers: 2,
        type: "Apartment",
        status: "Rent",
        category: undefined
      },
      {
        id: 6,
        title: "Modern Apartment",
        imageUrl: ["/images/standard.png", "/images/poop.png"],
        price: "1,200,000 ETB",
        location: "Addis Ababa, Bole",
        area: 120,
        beds: 3,
        rooms: 5,
        showers: 2,
        type: "Apartment",
        status: "Buy",
        category: undefined
      },
      {
        id: 7,
        title: "Modern Apartment",
        imageUrl: ["/images/poop.png", "/images/standard.png"],
        price: "1,200,000 ETB",
        location: "Addis Ababa, Bole",
        area: 120,
        beds: 3,
        rooms: 5,
        showers: 2,
        type: "Apartment",
        status: "Buy",
        category: undefined
      },
        {
          id: 8,
          title: "Luxury Villa",
          imageUrl: ["/images/standard.png", "/images/poop.png"],
          price: "3,500,000 ETB",
          location: "Addis Ababa, CMC",
          area: 350,
          beds: 5,
          rooms: 8,
          showers: 4,
          type: "Villa",
          status: "Rent",
          category: undefined
        },
        {
          id: 9,
          title: "Modern Apartment",
          imageUrl: ["/images/poop.png", "/images/standard.png"],
          price: "1,200,000 ETB",
          location: "Addis Ababa, Bole",
          area: 120,
          beds: 3,
          rooms: 5,
          showers: 2,
          type: "Apartment",
          status: "Buy",
          category: undefined
        },
        {
          id: 10,
          title: "City Office Space",
          imageUrl: ["/images/standard.png", "/images/poop.png"],
          price: "500,000 ETB",
          location: "Addis Ababa, Kazanchis",
          area: 85,
          beds: 0,
          rooms: 3,
          showers: 1,
          type: "Office",
          status: "Rent",
          category: undefined
        },
    ];  
    export interface PropertyItemss {
      id: string;
      title: string;
      price: string;
      address: string;
      city: string;
      agent: Agent;
      images: string[];
      description: string;
      features: string[];
      rating: number;
      views: number;
      area: string | number;
      status: "Buy" | "Rent";
    }
    
    export interface Agent {
      name: string;
      phone: string;
      email: string;
      company: string;
      profilePicture?: string;
    }
    
    