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
  Droplet,
  CheckCircle2,
  Edit,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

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
        <HoverCard>
          <HoverCardTrigger asChild>
            <div className="cursor-pointer relative group">
              <Avatar className="h-14 w-14 rounded-md overflow-hidden border border-gray-200 shadow-sm transition-transform duration-300 group-hover:scale-105">
                <AvatarImage
                  src={imageUrls[0]}
                  alt={machinery?.name || "Machinery"}
                  className="object-cover"
                />
                <AvatarFallback className="rounded-md bg-blue-100 text-blue-600 font-medium">
                  {(machinery?.name || "M").substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {imageCount > 1 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-blue-600 text-white rounded-full shadow-md">
                  {imageCount}
                </Badge>
              )}
            </div>
          </HoverCardTrigger>
          <HoverCardContent className="w-80">
            <div className="grid gap-4">
              <div className="aspect-video overflow-hidden rounded-md">
                <ImageCarousel alt="Machinery" images={imageUrls} />
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="text-lg font-semibold">
                  {machinery?.name || "Unnamed Machinery"}
                </h4>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {machinery?.description || "No description available"}
                </p>
                <div className="flex flex-wrap gap-1 mt-2">
                  <Badge
                    variant="outline"
                    className="text-xs bg-blue-50 text-blue-700"
                  >
                    {machinery?.category?.name || "Uncategorized"}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-xs bg-green-50 text-green-700"
                  >
                    {machinery?.subcategory?.name || "No Subcategory"}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="text-xs bg-yellow-50 text-yellow-700"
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
        className="pl-0 hover:bg-blue-50 transition-colors"
      >
        Name <ArrowUpDown className="ml-1 h-3.5 w-3.5" />
      </Button>
    ),
    cell: ({ row }) => {
      const machinery = row.original;
      return (
        <div className="flex flex-col min-w-[160px]">
          <span className="font-medium text-sm truncate">
            {machinery?.name || "Unnamed Machinery"}
          </span>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Tag className="h-3 w-3" />
            <span>{machinery?.brand || "Unknown"}</span> •{" "}
            <span>{machinery?.model || "Unknown"}</span>
          </div>
          <div className="flex items-center gap-1 mt-1">
            {machinery?.condition === "New" && (
              <Badge
                variant="secondary"
                className="text-xs bg-green-100 text-green-800"
              >
                New
              </Badge>
            )}
            {machinery?.condition === "Used" && (
              <Badge
                variant="secondary"
                className="text-xs bg-amber-100 text-amber-800"
              >
                Used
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
        <div className="flex flex-col gap-1 min-w-[120px]">
          <Badge
            variant="secondary"
            className="px-2 py-0.5 max-w-fit bg-purple-100 text-purple-700"
          >
            {machinery?.category?.name || "Uncategorized"}
          </Badge>
          {machinery?.subcategory && (
            <Badge
              variant="outline"
              className="px-2 py-0.5 text-xs max-w-fit text-gray-600"
            >
              {machinery.subcategory.name}
            </Badge>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "specification",
    header: "Specs",
    cell: ({ row }) => {
      const machinery = row.original;
      const spec = machinery?.specification || {};
      return (
        <div className="flex flex-col text-xs min-w-[140px]">
          <span className="text-sm font-medium">{spec.fuelType || "N/A"}</span>
          <span className="text-muted-foreground flex items-center gap-1">
            <Droplet className="h-3 w-3" />
            {spec.engineType || "N/A"} - {spec.enginePower || "N/A"}
          </span>
          <span className="flex items-center gap-1 text-muted-foreground mt-1">
            <Calendar className="h-3 w-3" />
            {machinery?.manufacturer?.year || "N/A"}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "batch.serialNumber",
    header: "Serial No.",
    cell: ({ row }) => {
      const serialNumber = row.original?.batch?.serialNumber;
      return (
        <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-700 min-w-[100px]">
          {serialNumber || "N/A"}
        </span>
      );
    },
  },
  {
    accessorKey: "quantity",
    header: "Stock",
    cell: ({ row }) => {
      const quantity = row.original?.quantity || 0;
      return (
        <Badge
          variant={
            quantity > 5
              ? "secondary"
              : quantity > 0
              ? "outline"
              : "destructive"
          }
          className="font-semibold min-w-[60px] justify-center"
        >
          <Box className="mr-1 h-3 w-3" />
          {quantity}
        </Badge>
      );
    },
  },
  {
    accessorKey: "price",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting()}>
        Price <ArrowUpDown className="ml-1 h-3.5 w-3.5" />
      </Button>
    ),
    cell: ({ row }) => {
      const price = row.original?.price || 0;
      return (
        <div className="font-medium text-right min-w-[100px]">
          <span className="flex items-center justify-end gap-1 text-primary">
            <DollarSign className="h-3.5 w-3.5" />
            {price.toLocaleString()} ETB
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const availability = row.original?.availabilityType;
      const status = row.original?.status;

      const getStatusColor = () => {
        switch (availability) {
          case "Buy":
            return "bg-green-50 text-green-700 border-green-300";
          case "Rent":
            return "bg-blue-50 text-blue-700 border-blue-300";
          case "Sold":
            return "bg-red-50 text-red-700 border-red-300";
          case "Rented":
            return "bg-amber-50 text-amber-700 border-amber-300";
          default:
            return "bg-gray-50 text-gray-700";
        }
      };
      return (
        <div className="flex flex-col gap-1 min-w-[120px]">
          <Badge
            className={`text-xs border ${getStatusColor()} flex items-center gap-1`}
          >
            <CheckCircle2 className="h-3 w-3" />
            {status || "Unknown"}
          </Badge>
          {availability && (
            <Badge
              variant="outline"
              className="text-xs text-blue-600 border-blue-200"
            >
              {availability}
            </Badge>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "location",
    header: "Location",
    cell: ({ row }) => {
      const location = row.original?.address?.city;
      return (
        <div className="flex items-center text-xs text-muted-foreground min-w-[120px]">
          <MapPin className="mr-1 h-3.5 w-3.5" />
          <span className="truncate max-w-[100px]">
            {location || "Not specified"}
          </span>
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
                  className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-blue-50 transition-colors"
                  aria-label="View Details"
                >
                  <Eye className="h-4 w-4" />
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
                  className="h-8 w-8 text-muted-foreground hover:text-blue-600 hover:bg-blue-50 transition-colors"
                  aria-label="Edit"
                >
                  <Edit className="h-4 w-4" />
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
                  className="h-8 w-8 text-muted-foreground hover:text-red-600 hover:bg-red-50 transition-colors"
                  aria-label="Delete"
                >
                  <Trash2 className="h-4 w-4" />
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

  return (
    <div className="relative group rounded-md overflow-hidden">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {images.map((img, idx) => (
            <div key={idx} className="min-w-0 flex-[0_0_100%]">
              <ImageWithFallback
                src={img}
                alt={alt}
                width={320}
                height={180}
                className="w-full h-48 object-contain transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      <button
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white shadow-lg rounded-full p-1 transition-all duration-300 opacity-0 group-hover:opacity-100"
        onClick={() => emblaApi?.scrollPrev()}
      >
        <ChevronLeft size={20} className="text-gray-700" />
      </button>

      <button
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white shadow-lg rounded-full p-1 transition-all duration-300 opacity-0 group-hover:opacity-100"
        onClick={() => emblaApi?.scrollNext()}
      >
        <ChevronRight size={20} className="text-gray-700" />
      </button>

      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10">
        <div className="flex space-x-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => emblaApi?.scrollTo(idx)}
              className={cn(
                "w-2.5 h-2.5 rounded-full",
                idx === selectedIndex ? "bg-yellow-500" : "bg-gray-300"
              )}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
