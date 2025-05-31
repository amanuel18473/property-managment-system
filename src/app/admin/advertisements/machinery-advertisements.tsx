"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { X, Upload, Trash2 } from "lucide-react";
import Image from "next/image";
import {
  Advertisement,
  getAdvertisements,
  createAdvertisement,
  deleteAdvertisement,
} from "@/services/advertisement.service";
import { toast } from "sonner";

export function MachineryAdvertisements() {
  const [advertisements, setAdvertisements] = useState<Advertisement[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchAdvertisements();
  }, []);

  const fetchAdvertisements = async () => {
    try {
      const response = await getAdvertisements("Machinery");
      if (response.success && response.data) {
        setAdvertisements([response.data]);
      }
    } catch (error) {
      console.error("Error fetching advertisements:", error);
      toast.error("Failed to fetch advertisements");
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setSelectedFiles(files);
  };

  const handleSubmit = async () => {
    if (selectedFiles.length === 0) return;

    setIsUploading(true);
    try {
      const currentImageUrls = advertisements[0]?.imageUrls || [];
      await createAdvertisement(selectedFiles, "Machinery", currentImageUrls);
      await fetchAdvertisements(); // Refresh the list
      setSelectedFiles([]);
      toast.success("Images uploaded successfully");
    } catch (error) {
      console.error("Error uploading images:", error);
      toast.error("Failed to upload images");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (imageUrlToDelete: string) => {
    if (isDeleting) return;

    setIsDeleting(true);
    try {
      const currentImageUrls = advertisements[0]?.imageUrls || [];
      const remainingImageUrls = currentImageUrls.filter(
        (url) => url !== imageUrlToDelete
      );

      await deleteAdvertisement(
        "Machinery",
        imageUrlToDelete,
        remainingImageUrls
      );
      await fetchAdvertisements(); // Refresh the list
      toast.success("Image deleted successfully");
    } catch (error) {
      console.error("Error deleting image:", error);
      toast.error("Failed to delete image");
    } finally {
      setIsDeleting(false);
    }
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
            multiple
            onChange={handleImageUpload}
            disabled={isUploading}
            className="mt-1"
          />
        </div>
        <Button
          onClick={handleSubmit}
          disabled={isUploading || selectedFiles.length === 0}
        >
          <Upload className="w-4 h-4 mr-2" />
          {isUploading ? "Uploading..." : "Upload"}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {advertisements[0]?.imageUrls.map((imageUrl, index) => (
          <Card key={index} className="relative group">
            <div className="aspect-video relative">
              <Image
                src={imageUrl}
                alt={`Machinery advertisement ${index + 1}`}
                fill
                className="object-cover rounded-t-lg"
              />
            </div>
            <div className="p-2 flex justify-end">
              <Button
                variant="destructive"
                size="icon"
                onClick={() => handleDelete(imageUrl)}
                disabled={isDeleting}
                className="h-8 w-8"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
