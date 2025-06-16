"use client";

import React, { useState, useRef } from "react";
import {
  Users,
  Save,
  Loader2,
  Building2,
  Search,
  Plus,
  Pencil,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import ImageWithFallback from "@/components/shared/image-with-fallback";

// ImageUploader component
const ImageUploader = ({
  previewUrl,
  onFileSelect,
  onRemove,
}: {
  previewUrl: string | null;
  onFileSelect: (file: File) => void;
  onRemove: () => void;
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  if (previewUrl) {
    return (
      <div className="flex flex-col items-center space-y-3 p-4 border rounded-lg bg-muted/10">
        <div className="relative">
          <div className="w-32 h-32 rounded-lg overflow-hidden flex items-center justify-center bg-white shadow-sm">
            <ImageWithFallback
              src={previewUrl}
              alt="Logo preview"
              width={128}
              height={128}
              className="object-contain max-h-full"
            />
          </div>
          <Button
            type="button"
            onClick={onRemove}
            variant="destructive"
            size="icon"
            className="absolute -top-2 -right-2 h-7 w-7 rounded-full"
          >
            <X size={14} />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center cursor-pointer transition-colors",
        isDragging
          ? "border-primary bg-primary/5"
          : "border-input hover:border-muted-foreground/50 hover:bg-muted/10"
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      <Upload
        size={32}
        className={isDragging ? "text-primary" : "text-muted-foreground"}
      />
      <p className="mt-2 text-sm font-medium text-center">
        {isDragging
          ? "Drop your file here"
          : "Drag & drop your logo or click to browse"}
      </p>
      <p className="mt-1 text-xs text-muted-foreground text-center">
        PNG, JPG or SVG (max 2MB)
      </p>
    </div>
  );
};

const PartnerCard = ({
  partner,
  onEdit,
  onDelete,
}: {
  partner: Partner;
  onEdit: (partner: Partner) => void;
  onDelete: (id: string) => void;
}) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    hover: { y: -4, transition: { duration: 0.2 } },
    tap: { scale: 0.98 },
  };

  const imageVariants = {
    hover: { scale: 1.05, transition: { duration: 0.2 } },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      whileHover="hover"
      whileTap="tap"
      variants={cardVariants}
      className="group"
    >
      <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
        <div className="p-6 flex flex-col items-center space-y-6">
          <motion.div
            variants={imageVariants}
            className="relative w-32 h-32 bg-gray-50 rounded-2xl overflow-hidden flex items-center justify-center p-4 border border-gray-100 group-hover:border-gray-200 transition-colors duration-300"
          >
            {partner.logo?.url ? (
              <ImageWithFallback
                src={partner.logo.url}
                alt={partner.name}
                fill
                className="object-contain max-h-full max-w-full"
              />
            ) : (
              <Building2 className="text-gray-400 w-16 h-16" />
            )}
          </motion.div>

          <div className="text-center space-y-2">
            <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
              {partner.name}
            </h3>
          </div>
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center gap-3">
          <button
            onClick={() => onEdit(partner)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors duration-200"
          >
            <Pencil className="w-4 h-4" />
            Edit
          </button>
          <div className="h-8 w-px bg-gray-200" />
          <button
            onClick={() => onDelete(partner._id)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors duration-200"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// EmptyState component
const EmptyState = ({
  searchTerm,
  onAddPartner,
}: {
  searchTerm: string;
  onAddPartner: () => void;
}) => {
  return (
    <Card className="flex flex-col items-center justify-center p-12">
      <div className="bg-muted p-4 rounded-full mb-4">
        <Building2 className="text-muted-foreground" size={32} />
      </div>
      <h3 className="text-lg font-medium text-foreground">No partners found</h3>
      <p className="text-muted-foreground text-center mt-1 max-w-md">
        {searchTerm
          ? `No partners match "${searchTerm}". Try a different search term.`
          : "You haven't added any partners yet. Add your first partner to get started."}
      </p>
      <Button onClick={onAddPartner} className="mt-6">
        <Plus size={18} className="mr-2" />
        Add New Partner
      </Button>
    </Card>
  );
};

// Interfaces
interface Partner {
  _id: string;
  name: string;
  logo: {
    url: string;
    publicId: string;
  };
}

interface PartnerFormData {
  name: string;
  logo: {
    url: string;
    publicId: string;
  };
}

// Mock hooks (replace with actual hooks)
const usePartners = () => ({
  data: [
    {
      _id: "1",
      name: "Partner One",
      logo: { url: "https://via.placeholder.com/100", publicId: "partner1" },
    },
    {
      _id: "2",
      name: "Acme Corporation",
      logo: { url: "https://via.placeholder.com/100", publicId: "acme-corp" },
    },
    {
      _id: "3",
      name: "Tech Innovations",
      logo: { url: "https://via.placeholder.com/100", publicId: "tech-innov" },
    },
    {
      _id: "4",
      name: "Global Solutions",
      logo: { url: "https://via.placeholder.com/100", publicId: "global-sol" },
    },
    {
      _id: "5",
      name: "Future Systems",
      logo: { url: "https://via.placeholder.com/100", publicId: "future-sys" },
    },
  ] as Partner[],
  isLoading: false,
  error: null,
});

const useCreatePartner = () => ({ mutate: () => {}, isPending: false });
const useUpdatePartner = () => ({ mutate: () => {}, isPending: false });
const useDeletePartner = () => ({ mutate: () => {}, isPending: false });

export default function PartnersPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const { data: partners, isLoading } = usePartners();
  const createMutation = useCreatePartner();
  const updateMutation = useUpdatePartner();
  const deleteMutation = useDeletePartner();

  const [formData, setFormData] = useState<PartnerFormData>({
    name: "",
    logo: { url: "", publicId: "" },
  });

  const filteredPartners =
    partners?.filter((partner) =>
      partner.name.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPartner) {
      updateMutation.mutate({ id: editingPartner._id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
    handleCloseForm();
  };

  const handleEdit = (partner: Partner) => {
    setEditingPartner(partner);
    setFormData({
      name: partner.name,
      logo: partner.logo,
    });
    setPreviewUrl(partner.logo.url);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this partner?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingPartner(null);
    setFormData({ name: "", logo: { url: "", publicId: "" } });
    setPreviewUrl(null);
  };

  const handleFile = (file: File) => {
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    setFormData({
      ...formData,
      logo: {
        url: objectUrl,
        publicId: file.name.replace(/\.[^/.]+$/, ""),
      },
    });
  };

  const handleRemovePreview = () => {
    setPreviewUrl(null);
    setFormData({
      ...formData,
      logo: { url: "", publicId: "" },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-50 p-2 rounded-xl">
              <Users className="text-blue-600" size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Partners</h1>
              <p className="text-sm text-gray-500">
                Manage your organization partners
              </p>
            </div>
          </div>
          <Button
            onClick={() => setIsFormOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus size={18} className="mr-2" />
            Add Partner
          </Button>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={18}
          />
          <Input
            type="text"
            placeholder="Search partners..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500"
          />
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow-sm p-6 animate-pulse"
              >
                <div className="w-32 h-32 bg-gray-200 rounded-2xl mx-auto mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4 mx-auto"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto mt-2"></div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {filteredPartners.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <div className="bg-gray-50 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Building2 className="text-gray-400" size={32} />
                </div>
                <h3 className="text-lg font-medium text-gray-900">
                  No partners found
                </h3>
                <p className="text-gray-500 mt-1 max-w-md mx-auto">
                  {searchTerm
                    ? `No partners match "${searchTerm}". Try a different search term.`
                    : "You haven't added any partners yet. Add your first partner to get started."}
                </p>
                <Button
                  onClick={() => setIsFormOpen(true)}
                  className="mt-6 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Plus size={18} className="mr-2" />
                  Add New Partner
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <AnimatePresence>
                  {filteredPartners.map((partner) => (
                    <PartnerCard
                      key={partner._id}
                      partner={partner}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </>
        )}

        {/* Form Dialog */}
        <Dialog
          open={isFormOpen}
          onOpenChange={(open) => !open && handleCloseForm()}
        >
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-xl font-semibold text-gray-900">
                {editingPartner ? "Edit Partner" : "Add New Partner"}
              </DialogTitle>
              <DialogDescription className="text-gray-500">
                {editingPartner
                  ? "Update partner information"
                  : "Add a new partner to your organization"}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label
                    htmlFor="partner-name"
                    className="text-sm font-medium text-gray-700"
                  >
                    Partner Name
                  </Label>
                  <Input
                    id="partner-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Enter partner name"
                    required
                    className="bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">
                    Partner Logo
                  </Label>
                  <ImageUploader
                    previewUrl={previewUrl}
                    onFileSelect={handleFile}
                    onRemove={handleRemovePreview}
                  />
                </div>
              </div>

              <DialogFooter className="gap-2 sm:gap-0">
                <Button
                  type="submit"
                  disabled={
                    createMutation.isPending || updateMutation.isPending
                  }
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {createMutation.isPending || updateMutation.isPending ? (
                    <Loader2 size={16} className="mr-2 animate-spin" />
                  ) : (
                    <Save size={16} className="mr-2" />
                  )}
                  {editingPartner ? "Update Partner" : "Create Partner"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCloseForm}
                  className="border-gray-200 hover:bg-gray-50"
                >
                  Cancel
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
