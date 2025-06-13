"use client";

import React, { use, useEffect, useState } from "react";
import { useAllBookmarks } from "@/hooks/useBookmark";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios-instance";
import PropertyCard from "@/components/PropertyCard";
import {
  Bookmark as BookmarkIcon,
  Package,
  Building,
  Calendar,
  Sparkles,
} from "lucide-react";
import ItemCard from "@/components/shared/machinery/machinery-item-card";
import { Bookmark } from "@/types/bookmark.type";

type TabType = "all" | "machinery" | "property";

export default function BookmarksPage() {
  const [activeTab, setActiveTab] = useState<TabType>("all");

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

  // Filter bookmarks based on active tab
  const filteredBookmarks = bookmarkResponse.data.filter((bookmark) => {
    return (
      activeTab === "all" ||
      (activeTab === "machinery" && bookmark.itemType === "Machinery") ||
      (activeTab === "property" && bookmark.itemType === "Property")
    );
  });

  const totalBookmarks = bookmarkResponse.data.length;
  const machineryCount = bookmarkResponse.data.filter(
    (b) => b.itemType === "Machinery"
  ).length;
  const propertyCount = bookmarkResponse.data.filter(
    (b) => b.itemType === "Property"
  ).length;

  const tabs = [
    {
      id: "all" as TabType,
      label: "All Items",
      count: totalBookmarks,
      icon: BookmarkIcon,
      color: "blue",
    },
    {
      id: "machinery" as TabType,
      label: "Machinery",
      count: machineryCount,
      icon: Package,
      color: "green",
    },
    {
      id: "property" as TabType,
      label: "Properties",
      count: propertyCount,
      icon: Building,
      color: "orange",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-gray-200 p-2 rounded-xl">
              <BookmarkIcon className="h-6 w-6 text-gray-600" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold text-gray-800">
                My Bookmarks
              </h1>
              <p className="text-sm text-gray-500">
                All your saved items in one place
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 flex-wrap">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition
                    ${
                      isActive
                        ? "bg-indigo-600 text-white shadow"
                        : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
                    }`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full
                      ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-gray-200 text-gray-600"
                      }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        {filteredBookmarks.length === 0 ? (
          <EmptyBookmarksState />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBookmarks.map((bookmark, index) => {
              if (!bookmark.item) {
                return (
                  <UnavailableBookmarkCard
                    key={bookmark._id}
                    bookmark={bookmark}
                  />
                );
              }

              return (
                <div
                  key={bookmark._id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {bookmark.itemType === "Machinery" ? (
                    <BookmarkedMachinery id={bookmark.item?.id} />
                  ) : (
                    <BookmarkedProperty id={bookmark.item?.id} />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function UnavailableBookmarkCard({ bookmark }: { bookmark: Bookmark }) {
  console.log("bookmark", bookmark);
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-red-100 p-8 text-center shadow-xl shadow-red-100/50 group hover:shadow-2xl hover:shadow-red-200/50 transition-all duration-500">
      <div className="w-16 h-16 bg-gradient-to-r from-red-100 to-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <span className="text-2xl">⚠️</span>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        Item Unavailable
      </h3>
      <p className="text-gray-600 text-sm mb-4">
        This {bookmark.item?.name.toLowerCase()} is no longer available
      </p>
      <button className="text-red-600 hover:text-red-700 font-medium text-sm transition-colors duration-300 flex items-center gap-2 mx-auto">
        <Calendar className="h-4 w-4" />
        Saved {new Date(bookmark.createdAt).toLocaleDateString()}
      </button>
    </div>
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
      </div>

      <h3 className="text-3xl font-bold text-gray-900 mb-4">
        No bookmarks yet
      </h3>
      <p className="text-gray-600 mb-12 max-w-md mx-auto text-lg">
        Start exploring and save your favorite machinery and properties to see
        them here.
      </p>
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

  if (isError || !propertyResponse?.data) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-red-100 p-8 text-center shadow-xl shadow-red-100/50">
        <div className="w-16 h-16 bg-gradient-to-r from-red-100 to-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">⚠️</span>
        </div>
        <p className="text-red-600 font-medium">
          {isError ? "Failed to load property" : "Property not found"}
        </p>
      </div>
    );
  }

  return (
    <div className="group hover:scale-105 transition-all duration-500">
      <PropertyCard item={propertyResponse.data} />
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

  useEffect(() => {
    if (machineryResponse) {
      console.log("machinery response", machineryResponse);
    }
  }, [machineryResponse]);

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

  if (isError || !machineryResponse?.data) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-red-100 p-8 text-center shadow-xl shadow-red-100/50">
        <div className="w-16 h-16 bg-gradient-to-r from-red-100 to-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">⚠️</span>
        </div>
        <p className="text-red-600 font-medium">
          {isError ? "Failed to load machinery" : "Machinery not found"}
        </p>
      </div>
    );
  }

  return (
    <div className="group hover:scale-105 transition-all duration-500">
      <ItemCard item={machineryResponse.data} />
    </div>
  );
}
