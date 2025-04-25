"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";

type FiltersProps = {
  selectedAction: "buy" | "rent";
  setSelectedAction: (action: "buy" | "rent") => void;
};

export default function Filters({ selectedAction, setSelectedAction }: FiltersProps) {
  const [bedrooms, setBedrooms] = useState(1);
  const [bathrooms, setBathrooms] = useState(1);

  return (
    <Card className="rounded-xl shadow-sm">
      <CardContent className="pt-6 space-y-5">
        {/* Buy / Rent Toggle */}
        <div className="flex bg-gray-100 p-1 rounded-md">
          {["buy", "rent"].map((action) => (
            <Button
              key={action}
              onClick={() => setSelectedAction(action as "buy" | "rent")}
              className={`w-1/2 px-6 py-1 text-sm rounded-md ${
          selectedAction === action
            ? "bg-primary-yellow text-white hover:bg-primary-yellow"
            : "bg-transparent text-black"
              }`}
              variant="ghost"
            >
              {action.charAt(0).toUpperCase() + action.slice(1)}
            </Button>
          ))}
        </div>

        {/* City Dropdown */}
        <div>
          <label className="block text-sm font-medium mb-1">Location</label>
          <label className="block text-sm font-light mb-1">City</label>
          <Select>
            <SelectTrigger className="w-full border border-orange-300 rounded-md">
              <SelectValue placeholder="Select City" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="goffa">Goffa</SelectItem>
              <SelectItem value="bolie">Bolie</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Area Dropdown */}
        <div>
          <label className="block text-sm font-light mb-1">Area Sq. M</label>
          <Select>
            <SelectTrigger className="w-full border border-orange-300 rounded-md">
              <SelectValue placeholder="Choose your Area" />
            </SelectTrigger>
            <SelectContent>
              {/* Area options here */}
              <SelectItem value="small">Small</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="large">Large</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Rooms - Bedrooms & Bathrooms */}
        <div className="space-y-4">
          {[
            { label: "Bedrooms", value: bedrooms, setValue: setBedrooms },
            { label: "Bathrooms", value: bathrooms, setValue: setBathrooms },
          ].map(({ label, value, setValue }) => (
            <div key={label}>
              <label className="block text-sm font-medium mb-1">{label}</label>
              <div className="flex items-center gap-4">
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  onClick={() => setValue(Math.max(1, value - 1))}
                  className="h-8 w-8 rounded-full"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-sm font-medium">{value}</span>
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  onClick={() => setValue(value + 1)}
                  className="h-8 w-8 rounded-full"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Furnished Type Checkboxes */}
        <div>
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
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
