'use client';

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductDialog } from "@/components/admin/product-dialog";

interface Machinery {
  id: string;
  name: string;
  categoryType: string;
  description: string;
  location: string;
  imageUrl: string;
  address: string;
  mapUrl: string;
  videoUrl: string;
  price: number;
  discountPrice?: number;
  status: "for_rent" | "for_sale" | "sold" | "rented";
}

export default function MachineriesPage() {
  const [machineries, setMachineries] = useState<Machinery[]>([
    {
      id: "1",
      name: "Excavator CAT-320",
      categoryType: "heavy_equipment",
      description: "High-performance excavator for heavy construction work",
      location: "Addis Ababa",
      imageUrl: "https://example.com/excavator.jpg",
      address: "123 Construction Site, Addis Ababa",
      mapUrl: "https://maps.google.com/...",
      videoUrl: "https://example.com/video.mp4",
      price: 250000,
      status: "for_sale",
    },
    {
      id: "2",
      name: "Bulldozer Komatsu",
      categoryType: "heavy_equipment",
      description: "Powerful bulldozer for earthmoving operations",
      location: "Addis Ababa",
      imageUrl: "https://example.com/bulldozer.jpg",
      address: "456 Industrial Zone, Addis Ababa",
      mapUrl: "https://maps.google.com/...",
      videoUrl: "",
      price: 180000,
      discountPrice: 160000,
      status: "for_rent",
    },
  ]);

  const handleSaveMachinery = (data: Machinery) => {
    const newMachinery = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
    };
    setMachineries([...machineries, newMachinery]);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "for_sale":
        return "bg-blue-500";
      case "for_rent":
        return "bg-green-500";
      case "sold":
        return "bg-red-500";
      case "rented":
        return "bg-yellow-500";
      default:
        return "bg-gray-500";
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Machineries</h2>
        <ProductDialog type="machinery" onSave={handleSaveMachinery} />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Machinery List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {machineries.map((machinery) => (
                <TableRow key={machinery.id}>
                  <TableCell className="font-medium">{machinery.name}</TableCell>
                  <TableCell className="capitalize">
                    {machinery.categoryType.replace('_', ' ')}
                  </TableCell>
                  <TableCell>{machinery.location}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span>{formatPrice(machinery.price)}</span>
                      {machinery.discountPrice && (
                        <span className="text-sm text-red-500">
                          {formatPrice(machinery.discountPrice)}
                        </span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(machinery.status)}>
                      {machinery.status.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
} 