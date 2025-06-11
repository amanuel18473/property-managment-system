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
  Info,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import { Modal } from "../components/modal";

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
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: partners, isLoading } = usePartners();
  const createMutation = useCreatePartner();
  const updateMutation = useUpdatePartner();
  const deleteMutation = useDeletePartner();

  const [formData, setFormData] = useState<PartnerFormData>({
    name: "",
    logo: { url: "", publicId: "" },
  });

  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);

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
      const file = e.dataTransfer.files[0];
      handleFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    // This is a mock function that would normally upload the file
    // and return a URL. Here we're just creating a local object URL.
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    // In a real application, you would upload the file to your server/CDN
    // and get back a URL and publicId
    setFormData({
      ...formData,
      logo: {
        url: objectUrl,
        publicId: file.name.replace(/\.[^/.]+$/, ""), // Remove extension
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

  const openPartnerDetails = (partner: Partner) => {
    setSelectedPartner(partner);
  };

  const closePartnerDetails = () => {
    setSelectedPartner(null);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-green-100 p-2 rounded-lg">
              <Users className="text-green-600" size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Partners</h1>
              <p className="text-sm text-muted-foreground">
                Manage your organization partners
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsFormOpen(true)}
            className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
          >
            <Plus size={20} />
            <span>Add Partner</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
            size={20}
          />
          <input
            type="text"
            placeholder="Search partners..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-input rounded-lg bg-card focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all shadow-sm"
          />
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-card rounded-xl border border-border p-6 animate-pulse"
              >
                <div className="flex flex-col items-center space-y-6">
                  <div className="w-24 h-24 bg-muted rounded-lg"></div>
                  <div className="w-3/4 h-5 bg-muted rounded"></div>
                  <div className="w-1/2 h-4 bg-muted rounded"></div>
                  <div className="flex space-x-2 mt-2">
                    <div className="w-16 h-8 bg-muted rounded"></div>
                    <div className="w-16 h-8 bg-muted rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {filteredPartners.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-12 bg-card rounded-xl border border-border">
                <div className="bg-muted p-4 rounded-full mb-4">
                  <Building2 className="text-muted-foreground" size={32} />
                </div>
                <h3 className="text-lg font-medium text-foreground">
                  No partners found
                </h3>
                <p className="text-muted-foreground text-center mt-1 max-w-md">
                  {searchTerm
                    ? `No partners match "${searchTerm}". Try a different search term.`
                    : "You haven't added any partners yet. Add your first partner to get started."}
                </p>
                <button
                  onClick={() => setIsFormOpen(true)}
                  className="mt-6 flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <Plus size={18} />
                  <span>Add New Partner</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <AnimatePresence>
                  {filteredPartners.map((partner) => (
                    <motion.div
                      key={partner._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="bg-card hover:bg-card/80 rounded-xl border border-border shadow-sm hover:shadow-md transition-all overflow-hidden cursor-pointer"
                      onClick={() => openPartnerDetails(partner)}
                    >
                      <div className="p-6 flex flex-col items-center space-y-4">
                        <div className="w-28 h-28 bg-muted/50 rounded-lg overflow-hidden flex items-center justify-center p-2">
                          {partner.logo?.url ? (
                            <ImageWithFallback
                              src={partner.logo.url}
                              alt={partner.name}
                              width={112}
                              height={112}
                              className="object-contain max-h-full"
                            />
                          ) : (
                            <Building2
                              className="text-muted-foreground"
                              size={48}
                            />
                          )}
                        </div>

                        <div className="text-center">
                          <h3 className="text-lg font-semibold text-foreground line-clamp-1">
                            {partner.name}
                          </h3>
                          <p className="text-xs text-muted-foreground font-mono mt-1 line-clamp-1">
                            ID: {partner.logo.publicId}
                          </p>
                        </div>
                      </div>

                      <div className="bg-muted/30 px-4 py-3 flex justify-center space-x-3 border-t border-border">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEdit(partner);
                          }}
                          className="flex items-center space-x-1 px-3 py-1.5 rounded-md text-green-600 hover:bg-green-50 transition-colors"
                        >
                          <Pencil size={14} />
                          <span className="text-sm">Edit</span>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(partner._id);
                          }}
                          className="flex items-center space-x-1 px-3 py-1.5 rounded-md text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={14} />
                          <span className="text-sm">Delete</span>
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </>
        )}

        {/* Partner Details Modal */}
        <Modal
          isOpen={!!selectedPartner}
          onClose={closePartnerDetails}
          title="Partner Details"
          maxWidth="max-w-lg"
        >
          {selectedPartner && (
            <div className="space-y-6">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-40 h-40 bg-muted/50 rounded-lg overflow-hidden flex items-center justify-center p-3">
                  {selectedPartner.logo?.url ? (
                    <ImageWithFallback
                      src={selectedPartner.logo.url}
                      alt={selectedPartner.name}
                      width={160}
                      height={160}
                      className="object-contain max-h-full"
                    />
                  ) : (
                    <Building2 className="text-muted-foreground" size={64} />
                  )}
                </div>

                <h3 className="text-xl font-semibold text-foreground">
                  {selectedPartner.name}
                </h3>
              </div>

              <div className="space-y-3 bg-muted/30 p-4 rounded-lg">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Logo URL
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-mono truncate max-w-[250px]">
                      {selectedPartner.logo.url || "N/A"}
                    </span>
                    {selectedPartner.logo.url && (
                      <a
                        href={selectedPartner.logo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 hover:text-green-700"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Public ID
                  </span>
                  <span className="text-sm font-mono">
                    {selectedPartner.logo.publicId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Partner ID
                  </span>
                  <span className="text-sm font-mono">
                    {selectedPartner._id}
                  </span>
                </div>
              </div>

              <div className="flex space-x-3 pt-4 border-t border-border">
                <button
                  onClick={() => {
                    closePartnerDetails();
                    handleEdit(selectedPartner);
                  }}
                  className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Pencil size={16} />
                  <span>Edit Partner</span>
                </button>
                <button
                  onClick={closePartnerDetails}
                  className="px-4 py-2 border border-input text-foreground rounded-lg hover:bg-muted transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </Modal>

        {/* Form Modal */}
        <Modal
          isOpen={isFormOpen}
          onClose={handleCloseForm}
          title={editingPartner ? "Edit Partner" : "Add New Partner"}
          maxWidth="max-w-lg"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Partner Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-input rounded-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
                  placeholder="Enter partner name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Partner Logo
                </label>

                {previewUrl ? (
                  <div className="flex flex-col items-center space-y-3 p-4 border border-input rounded-lg bg-muted/30">
                    <div className="relative">
                      <div className="w-32 h-32 rounded-lg overflow-hidden flex items-center justify-center bg-white">
                        <ImageWithFallback
                          src={previewUrl}
                          alt="Logo preview"
                          width={128}
                          height={128}
                          className="object-contain max-h-full"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleRemovePreview}
                        className="absolute -top-2 -right-2 bg-red-100 text-red-600 rounded-full p-1 hover:bg-red-200 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <div className="space-y-3 w-full">
                      <div>
                        <label className="block text-xs font-medium text-muted-foreground mb-1">
                          Logo URL
                        </label>
                        <input
                          type="url"
                          value={formData.logo.url}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              logo: { ...formData.logo, url: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 text-sm border border-input rounded-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
                          placeholder="https://example.com/logo.png"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-muted-foreground mb-1">
                          Public ID
                        </label>
                        <input
                          type="text"
                          value={formData.logo.publicId}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              logo: {
                                ...formData.logo,
                                publicId: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 text-sm border border-input rounded-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
                          placeholder="partner-logo-id"
                          required
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center cursor-pointer transition-colors ${
                      isDragging
                        ? "border-green-500 bg-green-50"
                        : "border-input hover:border-muted-foreground/50 hover:bg-muted/30"
                    }`}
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
                      className={
                        isDragging ? "text-green-500" : "text-muted-foreground"
                      }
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
                )}

                <div className="flex items-center mt-2 text-xs text-muted-foreground">
                  <Info size={14} className="mr-1" />
                  <span>
                    You can either upload a logo file or manually enter URL and
                    Public ID
                  </span>
                </div>
              </div>
            </div>

            <div className="flex space-x-3 pt-4 border-t border-border">
              <button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {createMutation.isPending || updateMutation.isPending ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Save size={16} />
                )}
                <span>
                  {editingPartner ? "Update Partner" : "Create Partner"}
                </span>
              </button>
              <button
                type="button"
                onClick={handleCloseForm}
                className="px-4 py-2 border border-input text-foreground rounded-lg hover:bg-muted transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}
