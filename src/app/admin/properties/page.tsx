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
import { Pencil, Search, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Property {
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
  status: "for_sale" | "for_rent" | "sold" | "rented";
}

export default function PropertiesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const mockProperties: Property[] = [
    {
      id: "1",
      name: "Luxury Villa",
      categoryType: "residential",
      description: "A beautiful luxury villa with modern amenities",
      location: "Addis Ababa",
      imageUrl: "/images/property1.jpg",
      address: "Bole, Addis Ababa",
      mapUrl: "https://maps.google.com",
      videoUrl: "https://youtube.com",
      price: 5000000,
      discountPrice: 4500000,
      status: "for_sale",
    },
    {
      id: "2",
      name: "Commercial Space",
      categoryType: "commercial",
      description: "Prime commercial space in city center",
      location: "Addis Ababa",
      imageUrl: "/images/property2.jpg",
      address: "Sarbet, Addis Ababa",
      mapUrl: "https://maps.google.com",
      videoUrl: "https://youtube.com",
      price: 15000,
      status: "for_rent",
    },
  ];
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [deletePropertyId, setDeletePropertyId] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSaveProperty = (data: any) => {
    if (editingProperty) {
      // Update existing property
      setProperties(properties.map(prop => 
        prop.id === editingProperty.id ? { ...prop, ...data } : prop
      ));
      setEditingProperty(null);
    } else {
      // Add new property
      const newProperty = {
        id: Math.random().toString(36).substr(2, 9),
        ...data,
      };
      setProperties([...properties, newProperty]);
    }
    setIsDialogOpen(false);
  };

  const handleEditProperty = (property: Property) => {
    setEditingProperty(property);
    setIsDialogOpen(true);
  };

  const handleDeleteProperty = (propertyId: string) => {
    setProperties(properties.filter(prop => prop.id !== propertyId));
    setDeletePropertyId(null);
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
        <Button onClick={() => {
          setEditingProperty(null);
          setIsDialogOpen(true);
        }}>
          Add Property
        </Button>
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
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEditProperty(property)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeletePropertyId(property.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ProductDialog 
        type="property" 
        onSave={handleSaveProperty} 
        initialData={editingProperty}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />

      <AlertDialog open={!!deletePropertyId} onOpenChange={() => setDeletePropertyId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the property.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletePropertyId && handleDeleteProperty(deletePropertyId)}
              className="bg-red-500 hover:bg-red-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
