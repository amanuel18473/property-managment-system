"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { ProductDialog } from "@/components/admin/product-dialog";
import { Pencil, Search } from "lucide-react";

interface Property {
  id: string;
  name: string;
  categoryType: string;
  location: string;
  price: number;
  status: string;
}

export default function PropertiesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [properties, setProperties] = useState<Property[]>([
    {
      id: "1",
      name: "Luxury Villa",
      categoryType: "residential",
      location: "Downtown",
      price: 500000,
      status: "for_sale",
    },
    {
      id: "2",
      name: "Office Space",
      categoryType: "commercial",
      location: "Business District",
      price: 750000,
      status: "for_rent",
    },
  ]);

  const handleSaveProperty = (data: any) => {
    const newProperty = {
      id: Math.random().toString(36).substr(2, 9),
      ...data,
    };
    setProperties([...properties, newProperty]);
  };

  const filteredProperties = properties.filter(
    (property) =>
      property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.categoryType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Properties</h1>
        <ProductDialog type="property" onSave={handleSaveProperty} />
      </div>

      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search properties..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8"
          />
        </div>
      </div>

      <div className="border rounded-lg">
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
            {filteredProperties.map((property) => (
              <TableRow key={property.id}>
                <TableCell>{property.name}</TableCell>
                <TableCell className="capitalize">
                  {property.categoryType}
                </TableCell>
                <TableCell>{property.location}</TableCell>
                <TableCell>${property.price.toLocaleString()}</TableCell>
                <TableCell className="capitalize">
                  {property.status.replace("_", " ")}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon">
                    <Pencil className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
