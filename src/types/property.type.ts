export type Property = {
  // id: string;
  _id: string;
  name: string;
  type?: string;
  status: string;
  price: number;
  currency: string;
  area: string;
  rooms: {
    bedRooms: number;
    bathRooms: number;
  };
  agency: {
    id: string;
    name: string;
    contact: {
      phone: string;
      email: string;
    };
  };
  description: string;
  address: {
    street: string;
    city: string;
    country: string;
  };
  features: string[];
 location: string; // Changed to Google Maps URL string
 videoURL: string;
  // additionalFeatures: string;
  category: {
    id: string;
    name?: string;
  };
  images: string[];
  furnished: string;
  floor?: number;
  
};
