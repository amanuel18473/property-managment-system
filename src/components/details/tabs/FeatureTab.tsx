import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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

const features = [
  { icon: LucideWifi, label: "WIFI" },
  { icon: LucideUserPlus, label: "Doctor on call" },
  { icon: LucideParkingCircle, label: "Free Parking Area" },
  { icon: LucideShieldCheck, label: "Security Guard" },
  { icon: LucideDoorOpen, label: "Emergency Exit" },
  { icon: LucideBuilding2, label: "Elevator Lift" },
  { icon: LucideShirt, label: "Laundry Service" },
  { icon: LucideHome, label: "Backyard" },
  { icon: LucideZap, label: "24/7 Power Supply" },
  { icon: LucideSnowflake, label: "Air Conditioning" },
  { icon: LucidePanelTop, label: "Kitchen" },
  { icon: LucideDroplet, label: "Water Supply" },
  { icon: LucideDoorOpen, label: "Balcony" },
];

export const FeatureTab = () => {
  return (
      <CardContent className="w-full p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <Badge
              key={index}
              variant="outline"
              className="flex items-center gap-2 border-orange-400 text-orange-800 rounded-full px-4 py-2 text-sm font-medium"
            >
              <feature.icon className="w-4 h-4" />
              <span>{feature.label}</span>
            </Badge>
          ))}
        </div>
      </CardContent>
  );
};
