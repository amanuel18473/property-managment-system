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

const iconMap: Record<string, any> = {
  WIFI: LucideWifi,
  "Doctor on call": LucideUserPlus,
  "Free Parking Area": LucideParkingCircle,
  "Security Guard": LucideShieldCheck,
  "Emergency Exit": LucideDoorOpen,
  "Elevator Lift": LucideBuilding2,
  "Laundry Service": LucideShirt,
  Backyard: LucideHome,
  "24/7 Power Supply": LucideZap,
  "Air Conditioning": LucideSnowflake,
  Kitchen: LucidePanelTop,
  "Water Supply": LucideDroplet,
  Balcony: LucideDoorOpen,
  // Add more mappings as needed
};

export const FeatureTab = ({ features = [] }: { features?: string[] | null }) => {
  // Ensure features is always an array
  const safeFeatures = Array.isArray(features) ? features : [];
  
  return (
    <CardContent className="w-full">
      <div className="flex flex-wrap gap-3">
        {safeFeatures.length > 0 ? (
          safeFeatures.map((label, index) => {
            const Icon = iconMap[label] || LucidePanelTop;
            return (
              <Badge
                key={index}
                variant="outline"
                className="flex items-center gap-2 border-orange-400 text-orange-800 rounded-full px-4 py-2 text-sm font-medium whitespace-normal flex-shrink-0"
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="break-words line-clamp-3 sm:line-clamp-none sm:whitespace-nowrap text-xs sm:text-sm">{label}</span>
              </Badge>
            );
          })
        ) : (
          <span className="text-gray-500">No features listed.</span>
        )}
      </div>
    </CardContent>
  );
};
