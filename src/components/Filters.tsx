"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

type FiltersProps = {
  selectedAction: "buy" | "rent";
  setSelectedAction: (action: "buy" | "rent") => void;
};

export default function Filters({
  selectedAction,
  setSelectedAction,
}: FiltersProps) {
  return (
    <Card>
      <CardContent className="pt-6 space-y-4">
        <div className="flex gap-2">
          <Button
            onClick={() => setSelectedAction("buy")}
            className={`w-30 ${
              selectedAction === "buy"
                ? "bg-orange-500 text-white"
                : "border-orange-500 text-orange-500 hover:bg-orange-100"
            }`}
            variant={selectedAction === "buy" ? "default" : "outline"}
          >
            Buy
          </Button>
          <Button
            onClick={() => setSelectedAction("rent")}
            className={`w-30 ${
              selectedAction === "rent"
                ? "bg-orange-500 text-white"
                : "border-orange-500 text-orange-500 hover:bg-orange-100"
            }`}
            variant={selectedAction === "rent" ? "default" : "outline"}
          >
            Rent
          </Button>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Location</label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select City" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="goffa">Goffa</SelectItem>
              <SelectItem value="bolie">Bolie</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Area</label>
          <div className="flex gap-2">
            <Input placeholder="Min" type="number" />
            <Input placeholder="Max" type="number" />
          </div>
        </div>

        {[
          { label: "Min Rooms", id: "minRooms" },
          { label: "Max Rooms", id: "maxRooms" },
          { label: "Bed Rooms", id: "bedRooms" },
          { label: "Showers", id: "showers" },
        ].map((field) => (
          <div key={field.id}>
            <label className="block text-sm font-medium mb-1">
              {field.label}
            </label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="3">3</SelectItem>
              </SelectContent>
            </Select>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
