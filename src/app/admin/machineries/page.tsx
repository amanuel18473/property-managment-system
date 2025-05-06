'use client';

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

interface Machinery {
  id: string;
  name: string;
  categoryType: string;
  location: string;
  price: number;
  status: "for_sale" | "for_rent" | "sold" | "rented";
}

export default function MachineriesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [machineries, setMachineries] = useState<Machinery[]>([
    {
      id: "1",
      name: "Excavator CAT-320",
      categoryType: "construction",
      location: "Addis Ababa",
      price: 250000,
      status: "for_sale",
    },
    {
      id: "2",
      name: "Bulldozer Komatsu",
      categoryType: "construction",
      location: "Addis Ababa",
      price: 180000,
      status: "for_rent",
    },
  ]);
  const [editingMachinery, setEditingMachinery] = useState<Machinery | null>(null);
  const [deleteMachineryId, setDeleteMachineryId] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSaveMachinery = (data: any) => {
    if (editingMachinery) {
      // Update existing machinery
      setMachineries(machineries.map(mach => 
        mach.id === editingMachinery.id ? { ...mach, ...data } : mach
      ));
      setEditingMachinery(null);
    } else {
      // Add new machinery
      const newMachinery = {
        id: Math.random().toString(36).substr(2, 9),
        ...data,
      };
      setMachineries([...machineries, newMachinery]);
    }
    setIsDialogOpen(false);
  };

  const handleEditMachinery = (machinery: Machinery) => {
    setEditingMachinery(machinery);
    setIsDialogOpen(true);
  };

  const handleDeleteMachinery = (machineryId: string) => {
    setMachineries(machineries.filter(mach => mach.id !== machineryId));
    setDeleteMachineryId(null);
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

  const filteredMachineries = machineries.filter((machinery) =>
    machinery.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    machinery.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    machinery.categoryType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Machineries</h1>
        <Button onClick={() => {
          setEditingMachinery(null);
          setIsDialogOpen(true);
        }}>
          Add Machinery
        </Button>
      </div>

      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search machineries..."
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
            {filteredMachineries.map((machinery) => (
              <TableRow key={machinery.id}>
                <TableCell>{machinery.name}</TableCell>
                <TableCell className="capitalize">{machinery.categoryType}</TableCell>
                <TableCell>{machinery.location}</TableCell>
                <TableCell>{formatPrice(machinery.price)}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(machinery.status)}>
                    {machinery.status.replace('_', ' ')}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEditMachinery(machinery)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDeleteMachineryId(machinery.id)}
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
        type="machinery" 
        onSave={handleSaveMachinery} 
        initialData={editingMachinery}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />

      <AlertDialog open={!!deleteMachineryId} onOpenChange={() => setDeleteMachineryId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the machinery.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteMachineryId && handleDeleteMachinery(deleteMachineryId)}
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