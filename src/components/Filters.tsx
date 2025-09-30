"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { FeatureTab } from "./details/tabs/FeatureTab";
import {
  LucideWifi,
  LucideUserPlus,
  LucideParkingCircle,
  LucideShieldCheck,
  LucideDoorOpen,
  LucideBuilding2,
  LucideShirt,
  LucideHome,
  LucideZap,
  LucideSnowflake,
  LucideDroplet,
  LucidePanelTop
} from "lucide-react";
import { Badge } from "./ui/badge";
import { useCities } from "@/hooks/properties/useProperties";

const features = [
  { icon: LucideWifi, label: "WIFI" },
  { icon: LucideParkingCircle, label: "Parking" },
  { icon: LucideShieldCheck, label: "Security Guard" },
  { icon: LucideDoorOpen, label: "Emergency Exit" },
  { icon: LucideBuilding2, label: "Elevator Lift" },
  { icon: LucideShirt, label: "Laundry Service" },
  { icon: LucideHome, label: "Backyard" },
  { icon: LucideZap, label: "24/7 Power Supply" },
  { icon: LucideSnowflake, label: "Air Conditioning" },
  { icon: LucideDroplet, label: "Water Supply" },
  { icon: LucideDoorOpen, label: "Balcony" },
];

type FiltersProps = {
  selectedAction: "Sell" | "Rent" | "";
  setSelectedAction: (action: "Sell" | "Rent" | "") => void;
  onSearch?: (params: { city: string; bedrooms: number; bathrooms: number }) => void;
};

// type Feature = {
//   value: string;
//   label: string;
// };

export default function Filters({ 
  selectedAction, 
  setSelectedAction,
  onSearch
}: FiltersProps) {
  const [bedrooms, setBedrooms] = useState(0);
  const [bathrooms, setBathrooms] = useState(0);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [selectedAdvancedFeatures, setSelectedAdvancedFeatures] = useState<string[]>([]);
  const [selectedSafetyFeatures, setSelectedSafetyFeatures] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedCity, setSelectedCity] = useState<string>("");

  const { data: cities, isLoading: isLoadingCities } = useCities();

  const toggleFeature = (featureLabel: string) => {
    setSelectedFeatures(prev => 
      prev.includes(featureLabel)
        ? prev.filter(f => f !== featureLabel)
        : [...prev, featureLabel]
    );
  };

  const toggleAdvancedFeature = (featureValue: string) => {
    setSelectedAdvancedFeatures(prev => 
      prev.includes(featureValue)
        ? prev.filter(f => f !== featureValue)
        : [...prev, featureValue]
    );
  };

  const toggleSafetyFeature = (featureValue: string) => {
    setSelectedSafetyFeatures(prev => 
      prev.includes(featureValue)
        ? prev.filter(f => f !== featureValue)
        : [...prev, featureValue]
    );
  };

  const advancedFeatures = [
    { value: "free", label: "Step Free Entrance" },
    { value: "disabled", label: "Disabled Parking" },
    { value: "gust", label: "Guest entrance wider than 3 inches" },
  ];

  const safetyFeatures = [
    { value: "storm", label: "Storm Protector" },
    { value: "fire", label: "Fire Extinguisher" },
    { value: "emergency", label: "Emergency Exit" },
    { value: "security", label: "Security Guard" },
  ]

  const handleSearch = () => {
    const params = {
      city: selectedCity,
      bedrooms,
      bathrooms,
    };
    console.log('[Filters] Search params:', params);
    if (onSearch) {
      onSearch(params);
    }
  };

  const handleClear = () => {
    setSelectedCity("");
    setBedrooms(0);
    setBathrooms(0);
    if (onSearch) {
      onSearch({
        city: "",
        bedrooms: 0,
        bathrooms: 0,
      });
    }
  };

  return (
      <div className="flex flex-wrap pt-0 sm:ml-4 w-auto gap-y-4">
        {/* Buy / Rent Toggle */}
        
        <div className="flex h-9 bg-gray-100  rounded-md">
          {["", "Sell", "Rent"].map((action) => (
            <Button
              key={action || "all"}
              onClick={() => setSelectedAction(action as "Sell" | "Rent" | "")}
              className={`w-1/3 px-3  text-xs rounded-md h-full ${
                selectedAction === action
                  ? "bg-primary-yellow text-white hover:bg-primary-yellow"
                  : "bg-transparent text-black"
              }`}
              variant="ghost"
            >
              {action === "Sell" ? "Sell" : action === "Rent" ? "Rent" : "All"}
            </Button>
          ))}
        </div>
        
        {/* City Dropdown */}
        <div className="ml-4">
          
          {/* <label className="block text-sm font-light mb-1">City</label> */}
          <Select value={selectedCity} onValueChange={(city) => setSelectedCity(city)}>
            <SelectTrigger className="w-full border border-orange-300 rounded-md">
              <SelectValue placeholder="Select City" />
            </SelectTrigger>
            <SelectContent>
              {isLoadingCities ? (
                <SelectItem value="loading" disabled>Loading cities...</SelectItem>
              ) : Array.isArray(cities) && cities.length > 0 ? (
                cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))
              ) : (
                <SelectItem value="no-cities" disabled>No cities available</SelectItem>
              )}
            </SelectContent>
          </Select>
        </div>

        {/* Area Dropdown */}
        {/* <div>
          <label className="block text-sm font-light mb-1">Area Sq. M</label>
          <Select>
            <SelectTrigger className="w-full border border-orange-300 rounded-md">
              <SelectValue placeholder="Choose your Area" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="small">Small</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="large">Large</SelectItem>
            </SelectContent>
          </Select>
        </div> */}

        {/* Price Range Inputs */}
        {/* <div>
          <label className="block text-sm font-medium mb-2">Price Range</label>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-light mb-1">Min Price</label>
              <div className="relative">
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Min"
                  className="w-full px-3 py-2 border border-orange-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">ETB</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-light mb-1">Max Price</label>
              <div className="relative">
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max"
                  className="w-full px-3 py-2 border border-orange-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">ETB</span>
              </div>
            </div>
          </div>
        </div> */}

        {/* Rooms - Bedrooms & Bathrooms */}
        <div className="flex flex-row sm:ml-4 ">
          {[
            { label: "Bedrooms", value: bedrooms, setValue: setBedrooms },
            { label: "Bathrooms", value: bathrooms, setValue: setBathrooms },
          ].map(({ label, value, setValue }) => (
            <div className="sm:ml-4" key={label}>
              <label className="block text-xs font-medium mb-1 justify-center">{label}</label>
              <div className="flex items-center gap-4">
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  onClick={() => setValue(Math.max(1, value - 1))}
                  className={"h-6 w-9 rounded-sm"+(value===bathrooms?" ml-4 sm:ml-0 ":"")}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-sm font-medium">{value}</span>
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  onClick={() => setValue(value + 1)}
                  className="h-6 w-9 rounded-sm"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Furnished Type Checkboxes */}
        {/* {selectedAction === "rent" && ( <div>
          <label className="block text-sm font-medium mb-2">Furnished Type</label>
          <div className="space-y-2 text-sm text-black">
            {["Furnished", "Semi Furnished", "Not Furnished"].map((type) => (
              <div className="flex items-center space-x-2" key={type}>
          <Checkbox id={type} className="border-primary-yellow" />
          <label htmlFor={type} className="text-sm font-normal">
            {type}
          </label>
              </div>
            ))}
          </div> */}
        {/* </div>)} */}
        {/* <div>
          <label className="block text-sm font-medium mb-2">Features</label>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 gap-1.5">
            {features.map((feature, index) => (
              <Badge
                key={index}
                variant="outline"
                onClick={() => toggleFeature(feature.label)}
                className={`flex items-center gap-1 cursor-pointer transition-colors ${
                  selectedFeatures.includes(feature.label)
                    ? 'bg-primary-yellow text-white border-primary-yellow'
                    : 'border-orange-400 text-orange-800'
                } rounded-full px-2 py-1 text-xs font-medium`}
              >
                <feature.icon className="w-3 h-3" />
                <span className="truncate">{feature.label}</span>
              </Badge>
            ))}
          </div>
        </div> */}

        {/* Advanced Features Section */}
        {/* <div>
          <label className="block text-sm font-medium mb-2">Advanced Features</label>
          <label className="block text-sm mb-2">Accessibility Features</label>
          <div className="grid grid-cols-1 gap-2">
            {advancedFeatures.map((feature) => (
              <div key={feature.value} className="flex items-center space-x-2">
                <Checkbox
                  id={feature.value}
                  checked={selectedAdvancedFeatures.includes(feature.value)}
                  onCheckedChange={() => toggleAdvancedFeature(feature.value)}
                  className="border-orange-400 data-[state=checked]:bg-primary-yellow data-[state=checked]:border-primary-yellow"
                />
                <label
                  htmlFor={feature.value}
                  className="text-sm font-normal cursor-pointer"
                >
                  {feature.label}
                </label>
              </div>
            ))}
          </div>
        </div> */}

        {/* Safety Features Section */}
        {/* <div>
          <label className="block text-sm mb-2">Safety Features</label>
          <div className="grid grid-cols-1 gap-2">
            {safetyFeatures.map(({ value, label }) => (
              <div key={value} className="flex items-center space-x-2">
                <Checkbox
                  id={value}
                  checked={selectedSafetyFeatures.includes(value)}
                  onCheckedChange={() => toggleSafetyFeature(value)}
                  className="border-orange-400 data-[state=checked]:bg-primary-yellow data-[state=checked]:border-primary-yellow"
                />
                <label htmlFor={value} className="text-sm font-normal cursor-pointer">{label}</label>
              </div>
            ))}
          </div>
        </div> */}
      {(selectedCity !== "" || bedrooms > 0 || bathrooms > 0) && (
        <div className="flex gap-2 justify-end pt-2 ml-5">
          <Button
            type="button"
            className="bg-primary-yellow text-white text-xs px-4 py-1"
            onClick={handleSearch}
          >
            Search
          </Button>
          <Button
            type="button"
            className="text-xs px-4"
            variant="outline"
            onClick={handleClear}
          >
            Clear
          </Button>
        </div>
      )}
      </div>
  );
}
