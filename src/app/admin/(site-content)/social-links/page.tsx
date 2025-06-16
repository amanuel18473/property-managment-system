"use client";
import React, { useState, useRef } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Link,
  X,
  Save,
  Eye,
  ChevronDown,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Pinterest,
  MessageCircle,
  Share2,
  MessageSquare,
  Send,
} from "lucide-react";

// Social media platforms list with their common icons
const SOCIAL_PLATFORMS = [
  { value: "facebook", label: "Facebook" },
  { value: "instagram", label: "Instagram" },
  { value: "twitter", label: "Twitter" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "youtube", label: "YouTube" },
  { value: "pinterest", label: "Pinterest" },
  { value: "tiktok", label: "TikTok" },
  { value: "snapchat", label: "Snapchat" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "telegram", label: "Telegram" },
];

// Mock hooks to simulate the actual implementation
const useSocialIcons = (type) => {
  const [data] = useState([
    {
      _id: "1",
      name: "Facebook",
      url: "https://facebook.com/company",
      icon: "facebook",
      type: "machinery",
    },
    {
      _id: "2",
      name: "Instagram",
      url: "https://instagram.com/company",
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

// Social icon component that renders the icon based on the platform
const SocialIcon = ({ platform }) => {
  const getIcon = () => {
    switch (platform) {
      case "facebook":
        return <Facebook className="w-5 h-5" />;
      case "instagram":
        return <Instagram className="w-5 h-5" />;
      case "twitter":
        return <Twitter className="w-5 h-5" />;
      case "linkedin":
        return <Linkedin className="w-5 h-5" />;
      case "youtube":
        return <Youtube className="w-5 h-5" />;
      case "pinterest":
        return <Share2 className="w-5 h-5" />;
      case "tiktok":
        return <MessageCircle className="w-5 h-5" />;
      case "snapchat":
        return <MessageSquare className="w-5 h-5" />;
      case "whatsapp":
        return <MessageCircle className="w-5 h-5" />;
      case "telegram":
        return <Send className="w-5 h-5" />;
      case "reddit":
        return <Share2 className="w-5 h-5" />;
      case "discord":
        return <MessageSquare className="w-5 h-5" />;
      case "medium":
        return <BookOpen className="w-5 h-5" />;
      case "github":
        return <Github className="w-5 h-5" />;
      default:
        return <Share2 className="w-5 h-5" />;
    }
  };

  const getIconColor = () => {
    switch (platform) {
      case "facebook":
        return "#1877F2";
      case "instagram":
        return "#E4405F";
      case "twitter":
        return "#1DA1F2";
      case "linkedin":
        return "#0A66C2";
      case "youtube":
        return "#FF0000";
      case "pinterest":
        return "#BD081C";
      case "tiktok":
        return "#000000";
      case "snapchat":
        return "#FFFC00";
      case "whatsapp":
        return "#25D366";
      case "telegram":
        return "#0088CC";
      case "reddit":
        return "#FF4500";
      case "discord":
        return "#5865F2";
      case "medium":
        return "#000000";
      case "github":
        return "#181717";
      default:
        return "#718096";
    }
  };

  return (
    <div
      className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
      style={{ backgroundColor: getIconColor() }}
    >
      {getIcon()}
    </div>
  );
};

// Dropdown component
const Dropdown = ({ options, value, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);

  const selected = options.find((option) => option.value === value);

  return (
    <div className="relative">
      <button
        type="button"
        className="w-full flex items-center justify-between px-3 py-2 border border-gray-300 rounded-lg bg-white text-left focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        onClick={() => setIsOpen(!isOpen)}
      >
        {selected ? (
          <div className="flex items-center gap-2">
            <SocialIcon platform={selected.value} />
            <span>{selected.label}</span>
          </div>
        ) : (
          <span className="text-gray-500">{placeholder}</span>
        )}
        <ChevronDown className="w-4 h-4 text-gray-500" />
      </button>

      {isOpen && (
        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-gray-100"
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
            >
              <SocialIcon platform={option.value} />
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const SocialIconsAdmin = () => {
  const [activeType, setActiveType] = useState("machinery");
  const [showForm, setShowForm] = useState(false);
  const [editingIcon, setEditingIcon] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    url: "",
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
      url: "",
      icon: "",
      type: activeType,
    });
    setEditingIcon(null);
    setShowForm(false);
  };

  const handleEdit = (icon) => {
    setEditingIcon(icon);
    setFormData({
      name: icon.name,
      url: icon.url,
      icon: icon.icon,
      type: icon.type,
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this social icon?")) {
      deleteMutation.mutate(id);
    }
  };

  const handlePlatformSelect = (platform) => {
    const selectedPlatform = SOCIAL_PLATFORMS.find((p) => p.value === platform);

    setFormData((prev) => ({
      ...prev,
      icon: platform,
      name: selectedPlatform.label,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.icon || !formData.url) {
      alert("Please fill in all required fields");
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
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">
              Social Media Links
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
              {showForm ? "Cancel" : "Add New Link"}
            </button>
          </div>

          {/* Type Selector */}
          <div className="inline-flex p-1 bg-gray-100 rounded-lg">
            <button
              onClick={() => handleTypeChange("machinery")}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${
                activeType === "machinery"
                  ? "bg-white text-blue-700 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Machinery
            </button>
            <button
              onClick={() => handleTypeChange("property")}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${
                activeType === "property"
                  ? "bg-white text-blue-700 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Property
            </button>
          </div>
        </div>

        {/* Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {editingIcon ? "Edit Social Link" : "Add New Social Link"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Platform Selector */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Social Platform *
                </label>
                <Dropdown
                  options={SOCIAL_PLATFORMS}
                  value={formData.icon}
                  onChange={handlePlatformSelect}
                  placeholder="Select social media platform"
                />
              </div>

              {/* URL Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profile URL *
                </label>
                <div className="flex items-center border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 overflow-hidden">
                  <div className="flex items-center justify-center pl-3">
                    <Link className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="url"
                    value={formData.url}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, url: e.target.value }))
                    }
                    placeholder="https://example.com/profile"
                    className="w-full px-3 py-2 border-0 focus:ring-0 focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Type Display */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Section
                </label>
                <div className="px-3 py-2 bg-gray-100 border border-gray-200 rounded-lg text-gray-700 capitalize">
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
                  className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-4 h-4" />
                  {editingIcon ? "Update" : "Save"} Link
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Icons List */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              {activeType === "machinery" ? "Machinery" : "Property"} Social
              Links
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Manage social media links displayed on the {activeType} section of
              your website
            </p>
          </div>

          <div className="p-6">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : socialIcons && socialIcons.length > 0 ? (
              <div className="space-y-4">
                {socialIcons.map((icon) => (
                  <div
                    key={icon._id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <SocialIcon platform={icon.icon} />
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {icon.name}
                        </h3>
                        <a
                          href={icon.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:underline flex items-center gap-1"
                        >
                          <span className="truncate max-w-xs">{icon.url}</span>
                          <Link className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(icon)}
                        className="flex items-center gap-1 px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
                      >
                        <Edit className="w-3 h-3" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(icon._id)}
                        className="flex items-center gap-1 px-3 py-1 text-sm bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 px-4">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Link className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No social links yet
                </h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Add social media links to connect with your audience on the{" "}
                  {activeType} section.
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors mx-auto"
                >
                  <Plus className="w-4 h-4" />
                  Add Social Link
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
