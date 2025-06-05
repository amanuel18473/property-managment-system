"use client";

import React, { useState } from "react";
import { useAllBookmarks } from "@/hooks/useBookmark";
import ItemCardSkeleton from "@/components/loading-skeleton/item-card-skeleto";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios-instance";
import PropertyCard from "@/components/PropertyCard";
import {
  Bookmark as BookmarkIcon,
  Heart,
  Package,
  Building,
  Search,
  Grid,
  List,
  Star,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Bookmark } from "@/types/bookmark.type";
import ItemCard from "@/components/shared/machinery/machinery-item-card";

export default function BookmarksPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<
    "all" | "machinery" | "property"
  >("all");

  const {
    data: bookmarkResponse,
    isLoading: isLoadingBookmarks,
    isError: isErrorBookmarks,
    error: errorBookmarks,
  } = useAllBookmarks();

  if (isLoadingBookmarks) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Enhanced Loading Header */}
          <div className="flex items-center gap-4 mb-12">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-200 to-purple-200 rounded-2xl animate-pulse"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl animate-ping opacity-25"></div>
            </div>
            <div className="space-y-2">
              <div className="w-48 h-8 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg animate-pulse"></div>
              <div className="w-32 h-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded animate-pulse"></div>
            </div>
          </div>

          {/* Enhanced Loading Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="group">
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-white/20 shadow-xl shadow-blue-100/50 p-6 animate-pulse">
                  <div className="w-full h-48 bg-gradient-to-r from-gray-200 to-gray-300 rounded-2xl mb-4"></div>
                  <div className="space-y-3">
                    <div className="w-3/4 h-6 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg"></div>
                    <div className="w-1/2 h-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded"></div>
                    <div className="w-full h-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isErrorBookmarks) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50 to-rose-50 flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <div className="bg-white/90 backdrop-blur-sm border border-red-100 rounded-3xl p-8 text-center shadow-2xl shadow-red-100/50">
            <div className="w-16 h-16 bg-gradient-to-r from-red-400 to-rose-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <BookmarkIcon className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Oops! Something went wrong
            </h3>
            <p className="text-red-600 mb-6">{errorBookmarks?.message}</p>
            <button className="bg-gradient-to-r from-red-500 to-rose-500 text-white px-8 py-3 rounded-2xl hover:from-red-600 hover:to-rose-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!bookmarkResponse?.data) return <></>;

  // Filter and search logic
  const filteredBookmarks = bookmarkResponse.data.filter((bookmark) => {
    const matchesFilter =
      selectedFilter === "all" ||
      (selectedFilter === "machinery" && bookmark.itemType === "Machinery") ||
      (selectedFilter === "property" && bookmark.itemType === "Property");

    const matchesSearch =
      !searchTerm ||
      bookmark.item?.name?.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Separate bookmarks by type
  const machineryBookmarks = filteredBookmarks.filter(
    (bookmark) => bookmark.itemType === "Machinery"
  );

  const propertyBookmarks = filteredBookmarks.filter(
    (bookmark) => bookmark.itemType === "Property"
  );

  const totalBookmarks = bookmarkResponse.data.length;
  const filteredTotal = filteredBookmarks.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Header */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-2xl shadow-lg">
                  <BookmarkIcon className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-400 to-rose-400 w-6 h-6 rounded-full flex items-center justify-center">
                  <Sparkles className="h-3 w-3 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  My Bookmarks
                </h1>
                <p className="text-gray-600 mt-1">
                  Your saved favorites in one place
                </p>
              </div>
            </div>

            {/* Search and Filter Controls */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search bookmarks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-3 bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-lg"
                />
              </div>

              <div className="flex gap-2">
                <select
                  value={selectedFilter}
                  onChange={(e) =>
                    setSelectedFilter(
                      e.target.value as "all" | "machinery" | "property"
                    )
                  }
                  className="px-4 py-3 bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 shadow-lg"
                >
                  <option value="all">All Items</option>
                  <option value="machinery">Machinery</option>
                  <option value="property">Properties</option>
                </select>

                <div className="flex bg-white/80 backdrop-blur-sm rounded-2xl p-1 shadow-lg">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-xl transition-all duration-300 ${
                      viewMode === "grid"
                        ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                        : "text-gray-600 hover:text-blue-600"
                    }`}
                  >
                    <Grid className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-xl transition-all duration-300 ${
                      viewMode === "list"
                        ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                        : "text-gray-600 hover:text-blue-600"
                    }`}
                  >
                    <List className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-white/20 p-6 shadow-xl shadow-blue-100/50 group hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-500 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    Total Saved
                  </p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {totalBookmarks}
                  </p>
                </div>
                <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-3 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <Heart className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-white/20 p-6 shadow-xl shadow-green-100/50 group hover:shadow-2xl hover:shadow-green-200/50 transition-all duration-500 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    Machinery
                  </p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    {
                      bookmarkResponse.data.filter(
                        (b) => b.itemType === "Machinery"
                      ).length
                    }
                  </p>
                </div>
                <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-3 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <Package className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-white/20 p-6 shadow-xl shadow-orange-100/50 group hover:shadow-2xl hover:shadow-orange-200/50 transition-all duration-500 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    Properties
                  </p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                    {
                      bookmarkResponse.data.filter(
                        (b) => b.itemType === "Property"
                      ).length
                    }
                  </p>
                </div>
                <div className="bg-gradient-to-r from-orange-100 to-red-100 p-3 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <Building className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Info */}
        {(searchTerm || selectedFilter !== "all") && (
          <div className="mb-6 p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20">
            <p className="text-gray-700">
              Showing{" "}
              <span className="font-semibold text-blue-600">
                {filteredTotal}
              </span>{" "}
              of <span className="font-semibold">{totalBookmarks}</span>{" "}
              bookmarks
              {searchTerm && (
                <span>
                  {" "}
                  matching "
                  <span className="font-semibold text-purple-600">
                    {searchTerm}
                  </span>
                  "
                </span>
              )}
            </p>
          </div>
        )}

        {filteredTotal === 0 ? (
          searchTerm || selectedFilter !== "all" ? (
            <NoResultsState />
          ) : (
            <EmptyBookmarksState />
          )
        ) : (
          <div className="space-y-16">
            {/* Machinery Bookmarks Section */}
            {machineryBookmarks.length > 0 && (
              <EnhancedBookmarkSection
                title="Machinery"
                icon={Package}
                count={machineryBookmarks.length}
                bookmarks={machineryBookmarks}
                viewMode={viewMode}
                color="green"
                renderItem={(bookmark) => (
                  <BookmarkedMachinery
                    key={bookmark._id}
                    id={bookmark.item?.id}
                  />
                )}
              />
            )}

            {/* Property Bookmarks Section */}
            {propertyBookmarks.length > 0 && (
              <EnhancedBookmarkSection
                title="Properties"
                icon={Building}
                count={propertyBookmarks.length}
                bookmarks={propertyBookmarks}
                viewMode={viewMode}
                color="orange"
                renderItem={(bookmark) => (
                  <BookmarkedProperty
                    key={bookmark._id}
                    id={bookmark.item?.id}
                  />
                )}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface EnhancedBookmarkSectionProps {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  count: number;
  bookmarks: Bookmark[];
  viewMode: "grid" | "list";
  color: "green" | "orange";
  renderItem: (bookmark: Bookmark) => React.ReactNode;
}

function EnhancedBookmarkSection({
  title,
  icon: Icon,
  count,
  bookmarks,
  viewMode,
  color,
  renderItem,
}: EnhancedBookmarkSectionProps) {
  const colorClasses = {
    green: {
      bg: "from-green-500 to-emerald-500",
      text: "text-green-600",
      badge: "bg-green-100 text-green-800",
      iconBg: "bg-gradient-to-r from-green-100 to-emerald-100",
    },
    orange: {
      bg: "from-orange-500 to-red-500",
      text: "text-orange-600",
      badge: "bg-orange-100 text-orange-800",
      iconBg: "bg-gradient-to-r from-orange-100 to-red-100",
    },
  };

  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div
            className={`${colorClasses[color].iconBg} p-3 rounded-2xl shadow-lg`}
          >
            <Icon className={`h-6 w-6 ${colorClasses[color].text}`} />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
            <p className="text-gray-600 mt-1">{count} items saved</p>
          </div>
        </div>
        <div
          className={`${colorClasses[color].badge} px-4 py-2 rounded-2xl font-semibold shadow-lg`}
        >
          {count}
        </div>
      </div>

      <div
        className={`
        ${
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            : "space-y-4"
        }
      `}
      >
        {bookmarks.map((bookmark, index) => {
          if (!bookmark.item) {
            return (
              <div
                key={bookmark._id}
                className="bg-white/80 backdrop-blur-sm rounded-3xl border border-red-100 p-8 text-center shadow-xl shadow-red-100/50 group hover:shadow-2xl hover:shadow-red-200/50 transition-all duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-red-100 to-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⚠️</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Item Unavailable
                </h3>
                <p className="text-gray-600 text-sm">
                  This item is no longer available
                </p>
                <button className="mt-4 text-red-600 hover:text-red-700 font-medium text-sm transition-colors duration-300">
                  Remove from bookmarks
                </button>
              </div>
            );
          }
          return (
            <div
              key={bookmark._id}
              className="animate-fade-in-up group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {renderItem(bookmark)}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function EmptyBookmarksState() {
  return (
    <div className="text-center py-20">
      <div className="relative mx-auto w-32 h-32 mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full animate-pulse"></div>
        <div className="absolute inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
          <BookmarkIcon className="h-12 w-12 text-white" />
        </div>
        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-400 to-rose-400 w-8 h-8 rounded-full flex items-center justify-center animate-bounce">
          <Star className="h-4 w-4 text-white" />
        </div>
      </div>

      <h3 className="text-3xl font-bold text-gray-900 mb-4">
        No bookmarks yet
      </h3>
      <p className="text-gray-600 mb-12 max-w-md mx-auto text-lg">
        Start exploring and save your favorite machinery and properties to see
        them here.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center gap-3">
          <Package className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
          Browse Machinery
          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
        </button>
        <button className="group bg-white/80 backdrop-blur-sm text-gray-800 px-8 py-4 rounded-2xl hover:bg-white border border-white/20 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center gap-3">
          <Building className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
          Browse Properties
          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
        </button>
      </div>
    </div>
  );
}

function NoResultsState() {
  return (
    <div className="text-center py-16">
      <div className="w-24 h-24 bg-gradient-to-r from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-6">
        <Search className="h-12 w-12 text-gray-400" />
      </div>
      <h3 className="text-2xl font-semibold text-gray-900 mb-4">
        No results found
      </h3>
      <p className="text-gray-600 mb-8 max-w-md mx-auto">
        Try adjusting your search terms or filters to find what you're looking
        for.
      </p>
      <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-2xl hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
        Clear Filters
      </button>
    </div>
  );
}

export function BookmarkedProperty({ id }: { id: string | undefined }) {
  const {
    data: propertyResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["property", id],
    queryFn: async () => {
      if (!id) throw new Error("No ID provided");
      const response = await axiosInstance.get(`/property/${id}`);
      return response.data;
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-white/20 shadow-xl shadow-orange-100/50 p-6 animate-pulse">
        <div className="w-full h-48 bg-gradient-to-r from-gray-200 to-gray-300 rounded-2xl mb-4"></div>
        <div className="space-y-3">
          <div className="w-3/4 h-6 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg"></div>
          <div className="w-1/2 h-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-red-100 p-8 text-center shadow-xl shadow-red-100/50">
        <div className="w-16 h-16 bg-gradient-to-r from-red-100 to-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">⚠️</span>
        </div>
        <p className="text-red-600 font-medium">Failed to load property</p>
      </div>
    );
  }

  if (!propertyResponse?.data) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-100 p-8 text-center shadow-xl shadow-gray-100/50">
        <div className="w-16 h-16 bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">📭</span>
        </div>
        <p className="text-gray-600 font-medium">Property not found</p>
      </div>
    );
  }

  return (
    <div className="group hover:scale-105 transition-all duration-500">
      <PropertyCard data={propertyResponse.data} />
    </div>
  );
}

export function BookmarkedMachinery({ id }: { id: string | undefined }) {
  const {
    data: machineryResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["machinery", id],
    queryFn: async () => {
      if (!id) throw new Error("No ID provided");
      const response = await axiosInstance.get(`/machinery/${id}`);
      return response.data;
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-white/20 shadow-xl shadow-green-100/50 p-6 animate-pulse">
        <div className="w-full h-48 bg-gradient-to-r from-gray-200 to-gray-300 rounded-2xl mb-4"></div>
        <div className="space-y-3">
          <div className="w-3/4 h-6 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg"></div>
          <div className="w-1/2 h-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-red-100 p-8 text-center shadow-xl shadow-red-100/50">
        <div className="w-16 h-16 bg-gradient-to-r from-red-100 to-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">⚠️</span>
        </div>
        <p className="text-red-600 font-medium">Failed to load machinery</p>
      </div>
    );
  }

  if (!machineryResponse?.data) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-100 p-8 text-center shadow-xl shadow-gray-100/50">
        <div className="w-16 h-16 bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">📭</span>
        </div>
        <p className="text-gray-600 font-medium">Machinery not found</p>
      </div>
    );
  }

  return (
    <div className="group hover:scale-105 transition-all duration-500">
      <ItemCard item={machineryResponse.data} />
    </div>
  );
}
