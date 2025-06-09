"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Upload, Trash2 } from "lucide-react";
import Image from "next/image";
import {
  Advertisement,
  getAdvertisements,
  createAdvertisement,
  deleteAdvertisement,
} from "@/services/advertisement.service";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function MachineryAdvertisements() {
  const [advertisements, setAdvertisements] = useState<Advertisement[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [imageToDelete, setImageToDelete] = useState<string | null>(null);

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
      const currentImageUrls = advertisements[0]?.imageUrls?.map(img => img.url) || [];
      const response = await createAdvertisement(
        selectedFiles,
        "Machinery",
        currentImageUrls
      );

      if (response.success) {
        await fetchAdvertisements(); // Refresh the list
        setSelectedFiles([]);
        toast.success("Images uploaded successfully");
      } else {
        toast.error("Failed to upload images", {
          description: response.message || "An error occurred while uploading images",
        });
      }
    } catch (error) {
      console.error("Error uploading images:", error);
      toast.error("Failed to upload images", {
        description: error instanceof Error ? error.message : "An unexpected error occurred",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteClick = (imageUrl: string) => {
    setImageToDelete(imageUrl);
    setDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!imageToDelete || isDeleting) return;

    setIsDeleting(true);
    try {
      const currentImageUrls = advertisements[0]?.imageUrls?.map(img => img.url) || [];
      const remainingImageUrls = currentImageUrls.filter(
        (url) => url !== imageToDelete
      );

      await deleteAdvertisement("Machinery", imageToDelete, remainingImageUrls);
      await fetchAdvertisements(); // Refresh the list
      toast.success("Image deleted successfully");
    } catch (error) {
      console.error("Error deleting image:", error);
      toast.error("Failed to delete image");
    } finally {
      setIsDeleting(false);
      setDeleteDialogOpen(false);
      setImageToDelete(null);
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
        {advertisements[0]?.imageUrls?.map((image, index) => (
          image?.url && (
            <Card key={index} className="relative group">
              <div className="aspect-[10/4] relative">
                <Image
                  src={image.url}
                  alt={`Machinery advertisement ${index + 1}`}
                  fill
                  className="object-cover rounded-t-lg"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-t-lg flex items-center justify-center">
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => handleDeleteClick(image.url)}
                    disabled={isDeleting}
                    className="h-8 w-8"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          )
        ))}
      </div>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Advertisement</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this advertisement image? This
              action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setDeleteDialogOpen(false);
                setImageToDelete(null);
              }}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
