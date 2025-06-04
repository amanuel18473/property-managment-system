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
  DollarSign,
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

const emblaOptions = {
  loop: true,
  containScroll: "trimSnaps" as const,
  dragFree: true,
};

// Format currency based on locale
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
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
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-blue-600 text-white rounded-full shadow-md">
                  {imageCount}
                </Badge>
              )}
            </div>
          </HoverCardTrigger>
          <HoverCardContent className="w-80">
            <div className="grid gap-4">
              <div className="aspect-video overflow-hidden rounded-md">
                <ImageCarousel alt="Property" images={imageUrls.map(img => img.url)} />
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="text-lg font-semibold">
                  {property?.name || "Unnamed Property"}
                </h4>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {property?.description || "No description available"}
                </p>
                <div className="flex flex-wrap gap-1 mt-2">
                  <Badge
                    variant="outline"
                    className="text-xs bg-blue-50 text-blue-700"
                  >
                    {isCategoryObject(property?.category) 
                      ? property.category.name 
                      : property?.category || "Uncategorized"}
                  </Badge>

                  <Badge
                    variant="secondary"
                    className="text-xs bg-yellow-50 text-yellow-700"
                  >
                    {property?.status || "Unknown"}
                  </Badge>
                </div>
                {property?.videoUrl && (
                  <div 
                    className="mt-2 flex items-center gap-1 text-sm text-blue-600 cursor-pointer hover:text-blue-800 transition-colors"
                    onClick={() => {
                      const videoUrl = property.videoUrl;
                      if (videoUrl) {
                        window.open(videoUrl, '_blank');
                      }
                    }}
                  >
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
        className="pl-0"
      >
        Property <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const property = row.original;
      const address = property.address;

      return (
        <div className="flex flex-col space-y-1">
          <div className="font-medium line-clamp-1">{row.getValue("name")}</div>
          {address && (
            <div className="flex items-center text-xs text-muted-foreground">
              <MapPin className="h-3 w-3 mr-1" />
              <span className="line-clamp-1">
                {[address.street, address.city, address.country]
                  .filter(Boolean)
                  .join(", ")}
              </span>
            </div>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "price",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting()}>
        Price <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("price"));
      const formatted = formatCurrency(amount);
      const status = row.original.status;

      return (
        <div className="flex flex-col gap-1">
          <div className="flex items-center">
            <DollarSign className="h-4 w-4 text-muted-foreground mr-1" />
            <span className="font-medium">{formatted}</span>
          </div>
          <Badge
            variant="outline"
            className={cn(
              "text-xs font-medium",
              status.toLowerCase() === "sell" &&
                "bg-blue-100 text-blue-800 border-blue-200",
              status.toLowerCase() === "rent" &&
                "bg-green-100 text-green-800 border-green-200",
              status.toLowerCase() === "sold" &&
                "bg-red-100 text-red-800 border-red-200",
              status.toLowerCase() === "rented" &&
                "bg-amber-100 text-amber-800 border-amber-200"
            )}
          >
            {status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()}
          </Badge>
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original?.status;
      return (
        <div className="flex flex-col gap-1 min-w-[120px]">
          <Badge
            className={cn(
              "text-xs border flex items-center gap-1",
              status === "sell" && "bg-green-50 text-green-700 border-green-300",
              status === "rent" && "bg-blue-50 text-blue-700 border-blue-300",
              status === "sold" && "bg-red-50 text-red-700 border-red-300",
              status === "rented" && "bg-amber-50 text-amber-700 border-amber-300"
            )}
          >
            <CheckCircle2 className="h-3 w-3" />
            {status?.replace("_", " ") || "Unknown"}
          </Badge>
        </div>
      );
    },
  },
  {
    accessorKey: "furnishType",
    header: "Furnish",
    cell: ({ row }) => (
      <span className="text-sm">{row.getValue("furnishType")}</span>
    ),
  },
  {
    accessorKey: "rooms",
    header: "Rooms",
    cell: ({ row }) => {
      const property = row.original;
      const rooms = property.rooms;

      if (!rooms)
        return <span className="text-muted-foreground text-sm">-</span>;

      return (
        <div className="flex items-center space-x-3">
          <div className="flex items-center">
            <BedDouble className="h-4 w-4 text-muted-foreground mr-1" />
            <span className="text-sm">{rooms.bedRooms}</span>
          </div>
          <Separator orientation="vertical" className="h-4" />
          <div className="flex items-center">
            <Bath className="h-4 w-4 text-muted-foreground mr-1" />
            <span className="text-sm">{rooms.bathRooms}</span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "squareArea",
    header: "Area",
    cell: ({ row }) => (
      <span className="text-sm">{row.getValue("squareArea")} m²</span>
    ),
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
    header: () => <span className="sr-only">Actions</span>,
    cell: ({ row }) => {
      const property = row.original;
      return (
        <div className="flex gap-2 justify-end">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-blue-500 hover:text-blue-700"
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left">
                <p>View details</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleEditProperty(property)}
                  className="text-amber-500 hover:text-amber-700"
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left">
                <p>Edit property</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setDeletePropertyId(property.id)}
                  className="h-8 w-8 text-muted-foreground hover:text-red-600 hover:bg-red-50 transition-colors"
                  aria-label="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left">
                <p>Delete property</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      );
    },
  },
];

// Example of an enhanced Property Card component for grid view
export const PropertyCard = ({
  property,
  onEdit,
  onDelete,
  onView,
}: {
  property: Property;
  onEdit: (property: Property) => void;
  onDelete: (id: string) => void;
  onView: (property: Property) => void;
}) => {
  return (
    <div className="group relative bg-card rounded-lg overflow-hidden border shadow-sm hover:shadow-md transition-all duration-200">
      {/* Property Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {property.imageUrls && property.imageUrls.length > 0 ? (
          <Image
            src={property.imageUrls[0]}
            alt={property.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <Home className="h-12 w-12 text-muted-foreground" />
          </div>
        )}

        {/* Status Badge */}
        <Badge
          className={cn(
            "absolute top-2 left-2",
            property.status.toLowerCase() === "sell" && "bg-blue-500",
            property.status.toLowerCase() === "rent" && "bg-green-500",
            property.status.toLowerCase() === "sold" && "bg-red-500",
            property.status.toLowerCase() === "rented" && "bg-amber-500"
          )}
        >
          {property.status}
        </Badge>

        {/* Action Buttons */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex gap-1">
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8"
              onClick={() => onView(property)}
            >
              <Eye className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8"
              onClick={() => onEdit(property)}
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 text-red-500"
              onClick={() => onDelete(property.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Property Details */}
      <div className="p-4">
        <h3 className="font-semibold text-lg line-clamp-1">{property.name}</h3>

        {/* Location */}
        {property.address && (
          <div className="flex items-center mt-1 text-sm text-muted-foreground">
            <MapPin className="h-3 w-3 mr-1 flex-shrink-0" />
            <span className="line-clamp-1">
              {[
                property.address.street,
                property.address.city,
                property.address.country,
              ]
                .filter(Boolean)
                .join(", ")}
            </span>
          </div>
        )}

        {/* Price */}
        <div className="mt-3 text-xl font-bold">
          {formatCurrency(property.price)}
        </div>

        {/* Features */}
        <div className="flex items-center justify-between mt-3">
          {property.rooms && (
            <>
              <div className="flex items-center">
                <BedDouble className="h-4 w-4 mr-1 text-muted-foreground" />
                <span className="text-sm">{property.rooms.bedRooms} bed</span>
              </div>
              <div className="flex items-center">
                <Bath className="h-4 w-4 mr-1 text-muted-foreground" />
                <span className="text-sm">{property.rooms.bathRooms} bath</span>
              </div>
            </>
          )}
          <div className="flex items-center">
            <Home className="h-4 w-4 mr-1 text-muted-foreground" />
            <span className="text-sm">{property.squareArea}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-1">
          <Badge variant="outline" className="text-xs font-normal">
            {property.furnishType}
          </Badge>
          {property.features &&
            property.features.length > 0 &&
            property.features.slice(0, 2).map((feature, index) => (
              <Badge
                key={index}
                variant="outline"
                className="text-xs font-normal"
              >
                {feature}
              </Badge>
            ))}
          {property.features && property.features.length > 2 && (
            <Badge variant="outline" className="text-xs font-normal">
              +{property.features.length - 2} more
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
};

export function ImageCarousel({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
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
