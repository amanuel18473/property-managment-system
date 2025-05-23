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
  imagUrls: string[];
  furnished: string;
  floor?: number;
};

export type CreatePropertyPayload = {
  name: string;
  status: "rent" | "sell";
  furnished: string;
  price: number;
  floor: number;
  rooms: {
    bedRooms: number;
    bathRooms: number;
  };
  area: string;
  category: string | { id: string; name?: string };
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
  images: (File | string)[];
  features: string[];
  location: string;
  videoURL: string;
};

export type PropertyFormData = Omit<Property, '_id'> & {
  images: (File | string)[];
};
