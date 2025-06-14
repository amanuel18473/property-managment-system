"use client";

import React, { useState } from "react";
import {
  Star,
  Save,
  Loader2,
  ImageIcon,
  Plus,
  Edit,
  Trash2,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import { OurService } from "@/types/site-content/our-service.type";

type ServiceFormData = Omit<OurService, "_id">;

// Mock hooks
const useOurService = () => ({
  data: [
    {
      _id: "1",
      icon: { url: "https://via.placeholder.com/64", publicId: "service1" },
      name: "Quality Service",
      description:
        "We provide top-notch quality service to all our clients with exceptional attention to detail and customer satisfaction.",
    },
    {
      _id: "2",
      icon: { url: "https://via.placeholder.com/64", publicId: "service2" },
      name: "24/7 Support",
      description:
        "Round-the-clock customer support to ensure your business never stops running smoothly.",
    },
    {
      _id: "3",
      icon: { url: "https://via.placeholder.com/64", publicId: "service3" },
      name: "Fast Delivery",
      description:
        "Lightning-fast delivery times that exceed industry standards and customer expectations.",
    },
  ] as OurService[],
  isLoading: false,
  error: null,
});

const useCreateOurService = () => ({ mutate: () => {}, isPending: false });
const useUpdateOurService = () => ({ mutate: () => {}, isPending: false });
const useDeleteOurService = () => ({ mutate: () => {}, isPending: false });

export default function OurServicesPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingService, setEditingService] = useState<OurService | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const { data: services, isLoading } = useOurService();
  const createMutation = useCreateOurService();
  const updateMutation = useUpdateOurService();
  const deleteMutation = useDeleteOurService();

  const filteredServices =
    services?.filter(
      (service) =>
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  const handleSubmit = (formData: ServiceFormData) => {
    if (editingService) {
      updateMutation.mutate({
        id: editingService._id,
        data: formData,
      });
    } else {
      createMutation.mutate(formData);
    }
    handleCloseForm();
  };

  const handleEdit = (service: OurService) => {
    setEditingService(service);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingService(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <Star className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Our Services
                </h1>
                <p className="text-gray-600 mt-1">
                  Manage your service offerings
                </p>
              </div>
            </div>
            <Button
              onClick={() => setIsFormOpen(true)}
              className="gap-2"
              size="lg"
            >
              <Plus size={20} />
              <span>Add Service</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <Input
                type="text"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="animate-spin text-blue-600" size={32} />
          </div>
        ) : (
          <>
            {filteredServices.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredServices.map((service) => (
                  <ServiceCard
                    key={service._id}
                    service={service}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            ) : (
              <EmptyState />
            )}
          </>
        )}
      </div>

      {/* Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle>
              {editingService ? "Edit Service" : "Add New Service"}
            </DialogTitle>
          </DialogHeader>
          <ServiceForm
            service={editingService}
            onSubmit={handleSubmit}
            onCancel={handleCloseForm}
            isSubmitting={createMutation.isPending || updateMutation.isPending}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

const ServiceCard = ({
  service,
  onEdit,
  onDelete,
}: {
  service: OurService;
  onEdit: (service: OurService) => void;
  onDelete: (id: string) => void;
}) => (
  <Card className="group hover:shadow-md transition-all duration-200">
    <CardContent className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="relative w-16 h-16 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
            {service.icon?.url ? (
              <div className="absolute inset-0">
                <ImageWithFallback
                  src={service.icon.url}
                  alt={service.name}
                  fill
                  sizes="64px"
                  className="object-cover rounded-xl"
                />
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <ImageIcon className="text-blue-500" size={24} />
              </div>
            )}
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {service.name}
            </h3>
            <p className="text-sm text-gray-500 line-clamp-2">
              {service.description}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <Button
          variant="ghost"
          size="sm"
          className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
          onClick={() => onEdit(service)}
        >
          <Edit size={14} className="mr-1" />
          Edit
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="text-red-600 hover:text-red-700 hover:bg-red-50"
          onClick={() => onDelete(service._id!)}
        >
          <Trash2 size={14} className="mr-1" />
          Delete
        </Button>
      </div>
    </CardContent>
  </Card>
);

const EmptyState = () => (
  <div className="text-center py-12">
    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <Star className="text-gray-400" size={24} />
    </div>
    <h3 className="text-lg font-medium text-gray-900 mb-2">
      No services found
    </h3>
    <p className="text-gray-600">Get started by adding your first service.</p>
  </div>
);

const ServiceForm = ({
  service,
  onSubmit,
  onCancel,
  isSubmitting,
}: {
  service: OurService | null;
  onSubmit: (data: ServiceFormData) => void;
  onCancel: () => void;
  isSubmitting: boolean;
}) => {
  const [formData, setFormData] = useState<ServiceFormData>(
    service
      ? {
          icon: service.icon,
          name: service.name,
          description: service.description,
        }
      : {
          icon: { url: "", publicId: "" },
          name: "",
          description: "",
        }
  );

  const [imagePreview, setImagePreview] = useState(service?.icon.url || "");

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const url = reader.result as string;
        setImagePreview(url);
        setFormData({
          ...formData,
          icon: { url, publicId: file.name },
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Image Upload Section */}
      <div className="space-y-4">
        <Label>Service Icon</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="imageUpload">Upload Image</Label>
              <Input
                id="imageUpload"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="cursor-pointer"
              />
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="w-32 h-32 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border-2 border-dashed border-gray-300">
              {imagePreview ? (
                <div className="relative w-full h-full">
                  <ImageWithFallback
                    src={imagePreview}
                    alt="Preview"
                    fill
                    sizes="128px"
                    className="object-cover rounded-xl"
                  />
                </div>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <ImageIcon
                      className="text-gray-400 mx-auto mb-2"
                      size={32}
                    />
                    <p className="text-sm text-gray-500">Preview</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Service Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter service name"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            rows={4}
            placeholder="Describe your service..."
            required
          />
        </div>
      </div>

      {/* Form Actions */}
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting} className="gap-2">
          {isSubmitting && <Loader2 size={18} className="animate-spin" />}
          <Save size={18} />
          <span>{service ? "Update Service" : "Create Service"}</span>
        </Button>
      </DialogFooter>
    </form>
  );
};
