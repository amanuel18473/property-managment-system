import { Property } from "@/types/property.type";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import {
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ColumnDef } from "@tanstack/react-table";
import { 
  ArrowUpDown, 
  Pencil, 
  Trash2, 
  Eye,
  Tag,
  Calendar,
  MapPin,
  DollarSign,
  Box,
  CheckCircle2,
  Edit,
  Layers,
  ChevronLeft,
  ChevronRight,
  PlayCircle,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import { useState } from "react";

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
      const [currentImageIndex, setCurrentImageIndex] = useState(0);

      const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % imageUrls.length);
      };

      const previousImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + imageUrls.length) % imageUrls.length);
      };

      return (
        <HoverCard>
          <HoverCardTrigger asChild>
            <div className="cursor-pointer relative group">
              <Avatar className="h-14 w-14 rounded-md overflow-hidden border border-gray-200 shadow-sm transition-transform duration-300 group-hover:scale-105">
                <AvatarImage
                  src={imageUrls[0]}
                  alt={property?.name || "Property"}
                  className="object-cover"
                />
                <AvatarFallback className="rounded-md bg-blue-100 text-blue-600 font-medium">
                  {(property?.name || "P").substring(0, 2).toUpperCase()}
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
              <div className="aspect-video overflow-hidden rounded-md relative group">
                <ImageWithFallback
                  src={imageUrls[currentImageIndex]}
                  alt={property?.name || "Property"}
                  width={320}
                  height={180}
                  className="w-full h-48 object-cover"
                />
                {imageCount > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => {
                        e.preventDefault();
                        previousImage();
                      }}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => {
                        e.preventDefault();
                        nextImage();
                      }}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                      {imageUrls.map((_, index) => (
                        <div
                          key={index}
                          className={cn(
                            "w-1.5 h-1.5 rounded-full transition-colors",
                            index === currentImageIndex
                              ? "bg-white"
                              : "bg-white/50"
                          )}
                        />
                      ))}
                    </div>
                  </>
                )}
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
                    {property?.category?.name || "Uncategorized"}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-xs bg-green-50 text-green-700"
                  >
                    {property?.status || "No Status"}
                  </Badge>
                </div>
                {property?.videoUrl && (
                  <div className="mt-2 flex items-center gap-1 text-sm text-blue-600 cursor-pointer hover:text-blue-700 transition-colors">
                    <PlayCircle className="h-4 w-4" />
                    <a 
                      href={property.videoUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Watch Video
                    </a>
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
      const property = row.original;
      return (
        <div className="flex flex-col min-w-[160px]">
          <span className="font-medium text-sm truncate">
            {property?.name || "Unnamed Property"}
          </span>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Tag className="h-3 w-3" />
            <span>{property?.type || "Unknown"}</span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "category",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting()}
        className="pl-0 hover:bg-blue-50 transition-colors"
      >
        Category <ArrowUpDown className="ml-1 h-3.5 w-3.5" />
      </Button>
    ),
    cell: ({ row }) => {
      const property = row.original;
      const category = property?.category;
      const categoryName = typeof category === 'object' ? category?.name : category;

      return (
        <div className="flex items-center gap-2 min-w-[120px]">
          <Badge
            variant="outline"
            className="text-xs bg-purple-50 text-purple-700 border-purple-200"
          >
            <Layers className="h-3 w-3 mr-1" />
            {categoryName || "Uncategorized"}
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
    accessorKey: "price",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting()}>
        Price <ArrowUpDown className="ml-1 h-3.5 w-3.5" />
      </Button>
    ),
    cell: ({ row }) => {
      const price = row.original?.price || 0;
      return (
        <div className="font-medium">
          <span className="flex items-center gap-1 text-primary">
            {price.toLocaleString()} ETB
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "location",
    header: "Location",
    cell: ({ row }) => {
      const property = row.original;
      const city = property?.address?.city || property?.location || "Not specified";
      
      return (
        <div className="flex items-center text-xs text-muted-foreground min-w-[120px]">
          <MapPin className="mr-1 h-3.5 w-3.5" />
          <span className="truncate max-w-[100px]">
            {city}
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
      const property = row.original;
      return (
        <div className="flex items-center justify-end gap-1 min-w-fit">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => console.log("toggling visibility of a property")}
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
                  onClick={() => handleEditProperty(property)}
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
                  onClick={() => setDeletePropertyId(property.id)}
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
