"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { X, Upload } from "lucide-react";
import Image from "next/image";

interface Advertisement {
  id: string;
  imageUrl: string;
  title: string;
  machineryId: string;
}

export function MachineryAdvertisements() {
  const [advertisements, setAdvertisements] = useState<Advertisement[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      // TODO: Implement actual image upload to your backend/storage
      // This is a placeholder for the upload logic
      const formData = new FormData();
      formData.append("image", file);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newAdvertisement: Advertisement = {
        id: Math.random().toString(36).substr(2, 9),
        imageUrl: URL.createObjectURL(file),
        title: file.name,
        machineryId: "machinery-1", // This should come from a machinery selector
      };

      setAdvertisements(prev => [...prev, newAdvertisement]);
    } catch (error) {
      console.error("Error uploading image:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = (id: string) => {
    setAdvertisements(prev => prev.filter(ad => ad.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <Label htmlFor="image-upload">Upload Machinery Advertisement</Label>
          <Input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            disabled={isUploading}
            className="mt-1"
          />
        </div>
        <Button disabled={isUploading}>
          <Upload className="w-4 h-4 mr-2" />
          {isUploading ? "Uploading..." : "Upload"}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {advertisements.map((ad) => (
          <Card key={ad.id} className="relative group">
            <div className="aspect-video relative">
              <Image
                src={ad.imageUrl}
                alt={ad.title}
                fill
                className="object-cover rounded-t-lg"
              />
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => handleDelete(ad.id)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="p-4">
              <h3 className="font-medium">{ad.title}</h3>
              <p className="text-sm text-muted-foreground">Machinery ID: {ad.machineryId}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
} 