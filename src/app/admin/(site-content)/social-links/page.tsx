"use client";
import React, { useState, useRef } from "react";
import { Plus, Edit, Trash2, Upload, X, Save, Eye, EyeOff } from "lucide-react";

// Mock hooks to simulate the actual implementation
const useSocialIcons = (type) => {
  const [data] = useState([
    {
      _id: "1",
      name: "Facebook",
      image: { url: "/api/placeholder/40/40", publicId: "fb_icon" },
      icon: "facebook",
      type: "machinery",
    },
    {
      _id: "2",
      name: "Instagram",
      image: { url: "/api/placeholder/40/40", publicId: "ig_icon" },
      icon: "instagram",
      type: "property",
    },
  ]);

  return {
    data: data.filter((item) => item.type === type),
    isLoading: false,
    error: null,
  };
};

const useCreateSocialIcon = () => ({
  mutate: (data) => console.log("Creating:", data),
  isPending: false,
});

const useUpdateSocialIcon = () => ({
  mutate: ({ id, data }) => console.log("Updating:", id, data),
  isPending: false,
});

const useDeleteSocialIcon = () => ({
  mutate: (id) => console.log("Deleting:", id),
  isPending: false,
});

const SocialIconsAdmin = () => {
  const [activeType, setActiveType] = useState("machinery");
  const [showForm, setShowForm] = useState(false);
  const [editingIcon, setEditingIcon] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    image: { url: "", publicId: "" },
    icon: "",
    type: activeType,
  });

  // Hooks
  const { data: socialIcons, isLoading } = useSocialIcons(activeType);
  const createMutation = useCreateSocialIcon();
  const updateMutation = useUpdateSocialIcon();
  const deleteMutation = useDeleteSocialIcon();

  const resetForm = () => {
    setFormData({
      name: "",
      image: { url: "", publicId: "" },
      icon: "",
      type: activeType,
    });
    setEditingIcon(null);
    setPreviewImage(null);
    setShowForm(false);
  };

  const handleEdit = (icon) => {
    setEditingIcon(icon);
    setFormData({
      name: icon.name,
      image: icon.image,
      icon: icon.icon,
      type: icon.type,
    });
    setPreviewImage(icon.image.url);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this social icon?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // In real implementation, you would upload to your server/cloud storage
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target.result;
        setPreviewImage(imageUrl);
        setFormData((prev) => ({
          ...prev,
          image: {
            url: imageUrl,
            publicId: `social_icon_${Date.now()}`,
          },
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.icon || !formData.image.url) {
      alert("Please fill in all required fields and upload an image");
      return;
    }

    const dataToSubmit = {
      ...formData,
      type: activeType,
    };

    if (editingIcon) {
      updateMutation.mutate({
        id: editingIcon._id,
        data: dataToSubmit,
      });
    } else {
      createMutation.mutate(dataToSubmit);
    }

    resetForm();
  };

  const handleTypeChange = (newType) => {
    setActiveType(newType);
    resetForm();
    setFormData((prev) => ({ ...prev, type: newType }));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">
              Social Icons Management
            </h1>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {showForm ? (
                <X className="w-4 h-4" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              {showForm ? "Cancel" : "Add New Icon"}
            </button>
          </div>

          {/* Type Selector */}
          <div className="flex gap-2">
            <button
              onClick={() => handleTypeChange("machinery")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeType === "machinery"
                  ? "bg-blue-100 text-blue-700 border border-blue-300"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Machinery Icons
            </button>
            <button
              onClick={() => handleTypeChange("property")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeType === "property"
                  ? "bg-blue-100 text-blue-700 border border-blue-300"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Property Icons
            </button>
          </div>
        </div>

        {/* Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {editingIcon ? "Edit Social Icon" : "Add New Social Icon"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Icon Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="e.g., Facebook, Instagram"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>

                {/* Icon Code Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Icon Code *
                  </label>
                  <input
                    type="text"
                    value={formData.icon}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, icon: e.target.value }))
                    }
                    placeholder="e.g., facebook, instagram, twitter"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Icon Image *
                </label>
                <div className="flex items-center gap-4">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    Upload Image
                  </button>

                  {previewImage && (
                    <div className="flex items-center gap-2">
                      <img
                        src={previewImage}
                        alt="Preview"
                        className="w-10 h-10 rounded-lg object-cover border"
                      />
                      <span className="text-sm text-gray-600">
                        Image uploaded
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Type Display */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type
                </label>
                <div className="px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-700 capitalize">
                  {activeType}
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={
                    createMutation.isPending || updateMutation.isPending
                  }
                  className="flex items-center gap-2 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-4 h-4" />
                  {editingIcon ? "Update" : "Create"} Icon
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Icons List */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              {activeType === "machinery" ? "Machinery" : "Property"} Social
              Icons
            </h2>
            <p className="text-gray-600 mt-1">
              Manage social media icons for {activeType} section
            </p>
          </div>

          <div className="p-6">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : socialIcons && socialIcons.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {socialIcons.map((icon) => (
                  <div
                    key={icon._id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={icon.image.url}
                        alt={icon.name}
                        className="w-10 h-10 rounded-lg object-cover border"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">
                          {icon.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Icon: {icon.icon}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full capitalize">
                        {icon.type}
                      </span>
                    </div>

                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => handleEdit(icon)}
                        className="flex items-center gap-1 px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors"
                      >
                        <Edit className="w-3 h-3" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(icon._id)}
                        className="flex items-center gap-1 px-3 py-1 text-sm bg-red-50 text-red-600 rounded hover:bg-red-100 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No social icons found
                </h3>
                <p className="text-gray-600 mb-4">
                  Create your first {activeType} social icon to get started.
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors mx-auto"
                >
                  <Plus className="w-4 h-4" />
                  Add Social Icon
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialIconsAdmin;
