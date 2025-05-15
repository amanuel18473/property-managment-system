export type Property = {
  id: string;
  name: string;
  type: string;
  status: string;
  price: number;
  currency: string;
  area: string;
  rooms?: {
    total: number;
    bedrooms: number;
    bathrooms: number;
    bedRooms?: number;
    bathRooms?: number;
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
  additionalFeatures: string[];
  location: {
    latitude: number;
    longitude: number;
  };
  category?: {
    id: string;
    name: string;
    slug?: string;
  };
  images?: string[];
  furnished?: string;
  floor?: number;
  duration?: {
    startDate: string;
    endDate: string;
  };
};
