"use client";
import { ColumnDef } from "@tanstack/react-table";
import { MachineryItem } from "@/types/machinery.type";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowUpDown,
  Trash2,
  Eye,
  Tag,
  Calendar,
  MapPin,
  DollarSign,
  Box,
  Zap,
  CheckCircle2,
  Edit,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Building,
  Settings,
  TrendingUp,
  Clock,
  MoreHorizontal,
  Droplet,
} from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import ImageWithFallback from "@/components/shared/image-with-fallback";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const emblaOptions = {
  loop: true,
  containScroll: "trimSnaps" as const,
  dragFree: true,
};

interface ImageCarouselProps {
  images: string[];
  alt: string;
}

export const getMachineryColumns = (
  handleEditMachinery: (machinery: MachineryItem) => void,
  setDeleteMachineryId: (id: string) => void
): ColumnDef<MachineryItem>[] => [
  {
    accessorKey: "imageUrls",
    header: "",
    cell: ({ row }) => {
      const machinery = row.original;
      const imageUrls = machinery?.imageUrls || [];
      const imageCount = imageUrls.length || 0;

      return (
        <HoverCard openDelay={300}>
          <HoverCardTrigger asChild>
            <div className="cursor-pointer relative group">
              <div className="relative">
                <Avatar className="h-16 w-16 rounded-xl overflow-hidden border-2 border-gray-200 dark:border-gray-700 shadow-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                  <AvatarImage
                    src={imageUrls[0]}
                    alt={machinery?.name || "Machinery"}
                    className="object-cover"
                  />
                  <AvatarFallback className="rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 text-blue-700 dark:text-blue-300 font-semibold text-lg">
                    {(machinery?.name || "M").substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                {imageCount > 1 && (
                  <Badge className="absolute -top-2 -right-2 h-6 w-6 p-0 flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white rounded-full shadow-lg border-2 border-white dark:border-gray-900 text-xs font-bold">
                    {imageCount}
                  </Badge>
                )}
                <div className="absolute inset-0 rounded-xl bg-black/0 group-hover:bg-black/5 dark:group-hover:bg-white/5 transition-all duration-300" />
              </div>
            </div>
          </HoverCardTrigger>
          <HoverCardContent
            className="w-96 p-0 border-0 shadow-2xl"
            side="right"
          >
            <div className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
              <div className="aspect-video overflow-hidden bg-gray-50 dark:bg-gray-800">
                <ImageCarousel alt="Machinery" images={imageUrls} />
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                    {machinery?.name || "Unnamed Machinery"}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 leading-relaxed">
                    {machinery?.description || "No description available"}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 dark:bg-gray-800">
                    <Building className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        Company
                      </p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                        {machinery?.manufacturer?.company || "Unknown"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 dark:bg-gray-800">
                    <Calendar className="h-4 w-4 text-green-600 dark:text-green-400" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        Year
                      </p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {machinery?.manufacturer?.year || "N/A"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 dark:bg-gray-800">
                    <MapPin className="h-4 w-4 text-red-600 dark:text-red-400" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        Location
                      </p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                        {machinery?.address?.city || "Unknown"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 dark:bg-gray-800">
                    <Gauge className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        Power
                      </p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {machinery?.specification?.enginePower || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-700 hover:bg-blue-200 dark:hover:bg-blue-800">
                    {machinery?.category?.name || "Uncategorized"}
                  </Badge>
                  <Badge className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 border border-green-200 dark:border-green-700 hover:bg-green-200 dark:hover:bg-green-800">
                    {machinery?.subcategory?.name || "No Subcategory"}
                  </Badge>
                  <Badge
                    className={cn(
                      "border font-medium",
                      machinery?.condition === "New"
                        ? "bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-700"
                        : "bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 border-amber-200 dark:border-amber-700"
                    )}
                  >
                    {machinery?.condition || "Unknown"}
                  </Badge>
                </div>

                {machinery?.videoUrl && (
                  <div className="mt-2 flex items-center gap-1 text-sm text-blue-600 cursor-pointer">
                    <Droplet className="h-4 w-4" />
                    Watch Video
                  </div>
                )}
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting()}
        className="pl-0 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors font-semibold"
      >
        Name <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const machinery = row.original;
      return (
        <div className="flex flex-col min-w-[200px] space-y-2">
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white text-base truncate mb-1">
              {machinery?.name || "Unnamed Machinery"}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Tag className="h-3.5 w-3.5" />
              <span className="font-medium">
                {machinery?.brand || "Unknown"}
              </span>
              <span className="text-gray-400 dark:text-gray-500">•</span>
              <span>{machinery?.model || "Unknown Model"}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge
              className={cn(
                "text-xs font-medium border",
                machinery?.condition === "New"
                  ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 border-green-300 dark:border-green-700"
                  : "bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 border-amber-300 dark:border-amber-700"
              )}
            >
              {machinery?.condition || "Unknown"}
            </Badge>
            {machinery?.batch?.isBatched && (
              <Badge
                variant="outline"
                className="text-xs bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-700"
              >
                Batched
              </Badge>
            )}
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "category",
    header: "Category",
    cell: ({ row }) => {
      const machinery = row.original;
      return (
        <div className="flex flex-col gap-2 min-w-[140px]">
          <Badge className="px-3 py-1 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-700 font-medium text-xs">
            {machinery?.category?.name || "Uncategorized"}
          </Badge>
          {machinery?.subcategory && (
            <Badge
              variant="outline"
              className="px-2 py-1 text-xs bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600"
            >
              {machinery.subcategory.name}
            </Badge>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "manufacturer",
    header: "Manufacturer",
    cell: ({ row }) => {
      const machinery = row.original;
      return (
        <div className="flex flex-col gap-2 min-w-[150px]">
          <div className="flex items-center gap-2">
            <Building className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span className="font-semibold text-gray-900 dark:text-white text-sm">
              {machinery?.manufacturer?.company || "Unknown"}
            </span>
          </div>
          {machinery?.manufacturer?.year && (
            <div className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-gray-500 dark:text-gray-400" />
              <Badge
                variant="outline"
                className="text-xs bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600"
              >
                {machinery.manufacturer.year}
              </Badge>
            </div>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "specification",
    header: "Specifications",
    cell: ({ row }) => {
      const machinery = row.original;
      const spec = machinery?.specification || {};
      return (
        <div className="flex flex-col gap-2 min-w-[160px]">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              {spec.fuelType || "N/A"}
            </span>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
              <Settings className="h-3 w-3" />
              <span>{spec.engineType || "N/A"}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
              <Gauge className="h-3 w-3" />
              <span className="font-medium">{spec.enginePower || "N/A"}</span>
            </div>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "batch.serialNumber",
    header: "Serial Number",
    cell: ({ row }) => {
      const serialNumber = row.original?.batch?.serialNumber;
      return (
        <div className="min-w-[120px]">
          <code className="text-xs font-mono bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-700">
            {serialNumber || "N/A"}
          </code>
        </div>
      );
    },
  },
  {
    accessorKey: "quantity",
    header: "Inventory",
    cell: ({ row }) => {
      const quantity = row.original?.quantity || 0;
      return (
        <div className="min-w-[100px]">
          <Badge
            className={cn(
              "font-bold text-white border-0 shadow-sm",
              quantity > 10
                ? "bg-gradient-to-r from-green-500 to-green-600"
                : quantity > 5
                ? "bg-gradient-to-r from-blue-500 to-blue-600"
                : quantity > 0
                ? "bg-gradient-to-r from-amber-500 to-amber-600"
                : "bg-gradient-to-r from-red-500 to-red-600"
            )}
          >
            <Box className="mr-1.5 h-3.5 w-3.5" />
            {quantity} Units
          </Badge>
        </div>
      );
    },
  },
  {
    accessorKey: "price",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting()}
        className="hover:bg-green-50 dark:hover:bg-green-900/20 font-semibold"
      >
        Price <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const price = row.original?.price || 0;
      return (
        <div className="font-bold text-right min-w-[120px]">
          <div className="flex items-center justify-end gap-1 text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-3 py-2 rounded-lg border border-green-200 dark:border-green-700">
            <DollarSign className="h-4 w-4" />
            <span className="text-sm">{price.toLocaleString()}</span>
            <span className="text-xs font-medium">ETB</span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status & Availability",
    cell: ({ row }) => {
      const availability = row.original?.availabilityType;
      const status = row.original?.status;

      const getAvailabilityStyle = () => {
        switch (availability) {
          case "Buy":
            return "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 border-green-300 dark:border-green-700";
          case "Rent":
            return "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 border-blue-300 dark:border-blue-700";
          case "Sold":
            return "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 border-red-300 dark:border-red-700";
          case "Rented":
            return "bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 border-amber-300 dark:border-amber-700";
          default:
            return "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600";
        }
      };

      const getStatusStyle = () => {
        switch (status) {
          case "Active":
            return "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 border-green-300 dark:border-green-700";
          case "Inactive":
            return "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600";
          case "Maintenance":
            return "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 border-orange-300 dark:border-orange-700";
          default:
            return "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600";
        }
      };

      return (
        <div className="flex flex-col gap-2 min-w-[140px]">
          <Badge
            className={`text-xs border font-medium ${getStatusStyle()} flex items-center gap-1.5`}
          >
            <CheckCircle2 className="h-3 w-3" />
            {status || "Unknown"}
          </Badge>
          {availability && (
            <Badge
              className={`text-[0.6rem] border font-medium ${getAvailabilityStyle()} flex items-center gap-1.5`}
            >
              <TrendingUp className="size-2" />
              {availability}
            </Badge>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "location",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting()}
        className="hover:bg-blue-50 dark:hover:bg-blue-900/20 font-semibold"
      >
        Location <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const address = row.original?.address;
      return (
        <div className="flex flex-col gap-1 min-w-[140px]">
          <div className="flex items-center gap-2 text-sm text-gray-900 dark:text-white">
            <MapPin className="h-4 w-4 text-red-500 dark:text-red-400" />
            <span className="font-medium truncate">
              {address?.city || "Not specified"}
            </span>
          </div>
          {address?.country && (
            <span className="text-xs text-gray-500 dark:text-gray-400 pl-6">
              {address.country}
            </span>
          )}
          {address.street && (
            <span className="text-xs text-gray-500 dark:text-gray-400 pl-6">
              {address.street}
            </span>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting()}
        className="hover:bg-blue-50 dark:hover:bg-blue-900/20 font-semibold"
      >
        Created <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const createdAt = row.original?.createdAt;
      const date = createdAt ? new Date(createdAt) : null;

      return (
        <div className="flex flex-col gap-1 min-w-[140px]">
          <div className="flex items-center gap-2 text-sm text-gray-900 dark:text-white">
            <Clock className="h-4 w-4 text-blue-500 dark:text-blue-400" />
            <span className="font-medium">
              {date ? date.toLocaleDateString() : "Unknown"}
            </span>
          </div>
          {date && (
            <span className="text-xs text-gray-500 dark:text-gray-400 pl-6">
              {date.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "updatedAt",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting()}
        className="hover:bg-blue-50 dark:hover:bg-blue-900/20 font-semibold"
      >
        Updated <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const updatedAt = row.original?.updatedAt;
      const date = updatedAt ? new Date(updatedAt) : null;
      const now = new Date();
      const isRecent =
        date && now.getTime() - date.getTime() < 24 * 60 * 60 * 1000; // Within 24 hours

      return (
        <div className="flex flex-col gap-1 min-w-[140px]">
          <div className="flex items-center gap-2 text-sm text-gray-900 dark:text-white">
            <Clock
              className={cn(
                "h-4 w-4",
                isRecent
                  ? "text-green-500 dark:text-green-400"
                  : "text-gray-500 dark:text-gray-400"
              )}
            />
            <span className="font-medium">
              {date ? date.toLocaleDateString() : "Unknown"}
            </span>
            {isRecent && (
              <Badge
                variant="outline"
                className="ml-2 text-[10px] bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-700"
              >
                Recent
              </Badge>
            )}
          </div>
          {date && (
            <span className="text-xs text-gray-500 dark:text-gray-400 pl-6">
              {date.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          )}
        </div>
      );
    },
  },
  {
    id: "actions",
    header: () => (
      <div className="w-full border-l flex justify-center text-red-500">
        Actions
      </div>
    ),
    cell: ({ row }) => {
      const machinery = row.original;
      return (
        <div className="flex items-center justify-end gap-1 min-w-fit">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    console.log("toggling visibility of a machine")
                  }
                  className="size-6 text-muted-foreground hover:text-primary hover:bg-blue-50 transition-colors"
                  aria-label="View Details"
                >
                  <Eye className="size-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left">
                <p>View Details</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleEditMachinery(machinery)}
                  className="size-6 text-muted-foreground hover:text-blue-600 hover:bg-blue-50 transition-colors"
                  aria-label="Edit"
                >
                  <Edit className="size-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left">
                <p>Edit</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setDeleteMachineryId(machinery.id)}
                  className="size-6 text-muted-foreground hover:text-red-600 hover:bg-red-50 transition-colors"
                  aria-label="Delete"
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left">
                <p>Delete</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      );
    },
  },
];

export function ImageCarousel({ images, alt }: ImageCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-48 bg-gray-100 dark:bg-gray-800 flex items-center justify-center rounded-lg">
        <span className="text-gray-500 dark:text-gray-400">
          No images available
        </span>
      </div>
    );
  }

  return (
    <div className="relative group rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-800">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {images.map((img, idx) => (
            <div key={idx} className="min-w-0 flex-[0_0_100%]">
              <ImageWithFallback
                src={img}
                alt={alt}
                width={384}
                height={192}
                className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      {images.length > 1 && (
        <>
          <button
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white/90 dark:bg-gray-900/90 hover:bg-white dark:hover:bg-gray-900 shadow-lg rounded-full p-2 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
            onClick={() => emblaApi?.scrollPrev()}
          >
            <ChevronLeft
              size={20}
              className="text-gray-700 dark:text-gray-300"
            />
          </button>

          <button
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white/90 dark:bg-gray-900/90 hover:bg-white dark:hover:bg-gray-900 shadow-lg rounded-full p-2 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
            onClick={() => emblaApi?.scrollNext()}
          >
            <ChevronRight
              size={20}
              className="text-gray-700 dark:text-gray-300"
            />
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10">
            <div className="flex space-x-2 bg-black/50 dark:bg-white/20 rounded-full px-3 py-1.5">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => emblaApi?.scrollTo(idx)}
                  className={cn(
                    "w-2 h-2 rounded-full transition-all duration-300",
                    idx === selectedIndex
                      ? "bg-white dark:bg-white scale-125"
                      : "bg-white/60 dark:bg-white/60 hover:bg-white/80 dark:hover:bg-white/80"
                  )}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
