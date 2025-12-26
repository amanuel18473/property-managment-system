"use client";

import { Property } from "@/types/property.type";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";
import {
  ArrowUpDown,
  Pencil,
  Trash2,
  Eye,
  MapPin,
  BedDouble,
  Bath,
  Home,
  Droplet,
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckCircle2,
  Edit,
} from "lucide-react";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { AvatarImage } from "@radix-ui/react-avatar";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import { useRouter } from "next/navigation";   // ✅ FIX IMPORT

const emblaOptions = {
  loop: true,
  containScroll: "trimSnaps" as const,
  dragFree: true,
};

// Format currency
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(amount);
};

const isCategoryObject = (category: any): category is { id: string; name: string } => {
  return typeof category === 'object' && category !== null && 'name' in category;
};


export const getPropertyColumns = (
  handleEditProperty: (property: Property) => void,
  setDeletePropertyId: (id: string) => void
): ColumnDef<Property>[] => [
  

  // ---------------------- IMAGE COLUMN --------------------------
  {
    accessorKey: "imageUrls",
    header: "",
    cell: ({ row }) => {
      const property = row.original;
      const imageUrls = property?.imageUrls || [];
      const imageCount = imageUrls.length || 0;

      return (
        <HoverCard>
          <HoverCardTrigger asChild>
            <div className="cursor-pointer relative group">
              <Avatar className="h-14 w-14 rounded-md overflow-hidden border border-gray-200 shadow-sm transition-transform duration-300 group-hover:scale-105">
                <AvatarImage
                  src={imageUrls[0]?.url || ''}
                  alt={property?.name || "Property"}
                  className="object-cover"
                />
                <AvatarFallback className="rounded-md bg-blue-100 text-blue-600 font-medium">
                  {(property?.name || "M").substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {imageCount > 1 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-blue-600 text-white rounded-full">
                  {imageCount}
                </Badge>
              )}
            </div>
          </HoverCardTrigger>

          <HoverCardContent className="w-80">
            <div className="aspect-video overflow-hidden rounded-md">
              <ImageCarousel alt="Property" images={imageUrls.map(img => img.url)} />
            </div>
          </HoverCardContent>
        </HoverCard>
      );
    },
  },


  // ---------------------- NAME & ADDRESS --------------------------
  {
    accessorKey: "name",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting()}>
        Property <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const property = row.original;

      return (
        <div>
          <div className="font-medium">{property.name}</div>
          {property.address && (
            <div className="text-xs flex items-center">
              <MapPin className="h-3 w-3 mr-1" />
              {property.address.street}, {property.address.city}
            </div>
          )}
        </div>
      );
    },
  },


  // ---------------------- PRICE --------------------------
  {
    accessorKey: "price",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting()}>
        Price <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const price = formatCurrency(parseFloat(row.getValue("price")));
      return <span className="font-medium">{price} ETB</span>;
    },
  },


  // ---------------------- STATUS --------------------------
  {
    accessorKey: "propertyStatus",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.propertyStatus;

      return (
        <Badge>
          <CheckCircle2 className="h-3 w-3 mr-1" />
          {status}
        </Badge>
      );
    },
  },


  // ---------------------- ROOMS --------------------------
  {
    accessorKey: "rooms",
    header: "Rooms",
    cell: ({ row }) => {
      const r = row.original.rooms;

      if (!r) return "-";

      return (
        <div className="flex gap-3">
          <span><BedDouble className="h-4 w-4 inline mr-1"/>{r.bedRooms}</span>
          <span><Bath className="h-4 w-4 inline mr-1"/>{r.bathRooms}</span>
        </div>
      );
    },
  },


  // ---------------------- AREA --------------------------
  {
    accessorKey: "squareArea",
    header: "Area",
    cell: ({ row }) => `${row.getValue("squareArea")} m²`,
  },


  // ---------------------- CREATED --------------------------
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting()}>
        Created <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const date = new Date(row.original.createdAt);
      return (
        <div className="text-sm flex items-center gap-2">
          <Clock className="h-4 w-4 text-blue-500" />
          {date.toLocaleDateString()}
        </div>
      );
    },
  },


  // ---------------------- UPDATED --------------------------
  {
    accessorKey: "updatedAt",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting()}>
        Updated <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const date = new Date(row.original.updatedAt);
      return date.toLocaleDateString();
    },
  },


  // ---------------------- ACTIONS --------------------------
  {
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    cell: ({ row }) => {
      const property = row.original;

      const router = useRouter();   // ✅ FIX

      return (
        <div className="flex gap-2">


          {/* ✅ VIEW DETAILS FIXED */}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-blue-500 hover:text-blue-700"
                  onClick={() =>
                    router.push(
                      `/admin/item-detail/property/${property.id}`
                    )
                  }
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>View details</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>


          {/* EDIT */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleEditProperty(property)}
          >
            <Edit className="h-4 w-4" />
          </Button>


          {/* DELETE */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDeletePropertyId(property.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>

        </div>
      );
    },
  },

];


// ---------------------- IMAGE CAROUSEL --------------------------
export function ImageCarousel({ images, alt }: any) {
  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions);
  const [index, setIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  if (!images || images.length === 0)
    return <div>No images</div>;

  return (
    <div className="relative">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {images.map((img: string, i: number) => (
            <div key={i} className="min-w-0 flex-[0_0_100%]">
              <ImageWithFallback
                src={img}
                alt={alt}
                width={400}
                height={240}
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
