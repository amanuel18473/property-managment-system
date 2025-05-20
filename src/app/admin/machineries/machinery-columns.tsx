"use client";
import { ColumnDef } from "@tanstack/react-table";
import { MachineryItem } from "@/types/machinery.type";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  Droplet,
  CheckCircle2,
  Edit,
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

export const getMachineryColumns = (
  handleEditMachinery: (machinery: MachineryItem) => void,
  setDeleteMachineryId: (id: string) => void,
  handleViewDetails?: (machinery: MachineryItem) => void
): ColumnDef<MachineryItem>[] => [
  {
    accessorKey: "imageUrls",
    header: "",
    cell: ({ row }) => {
      const machinery = row.original;
      const imageUrl = machinery.imageUrls[0] || "/placeholder.svg";
      return (
        <HoverCard>
          <HoverCardTrigger asChild>
            <div className="cursor-pointer relative group">
              <Avatar className="h-14 w-14 rounded-md overflow-hidden border border-gray-200 shadow-sm transition-transform duration-300 group-hover:scale-105">
                <AvatarImage
                  src={imageUrl}
                  alt={machinery.name}
                  className="object-cover"
                />
                <AvatarFallback className="rounded-md bg-blue-100 text-blue-600 font-medium">
                  {machinery.name.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {machinery.imageUrls.length > 1 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-blue-600 text-white rounded-full shadow-md">
                  {machinery.imageUrls.length}
                </Badge>
              )}
            </div>
          </HoverCardTrigger>
          <HoverCardContent className="w-80">
            <div className="grid gap-4">
              <div className="aspect-video overflow-hidden rounded-md">
                <ImageWithFallback
                  src={imageUrl}
                  alt={machinery.name}
                  width={320}
                  height={180}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="text-lg font-semibold">{machinery.name}</h4>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {machinery.description || "No description available"}
                </p>
                <div className="flex flex-wrap gap-1 mt-2">
                  <Badge
                    variant="outline"
                    className="text-xs bg-blue-50 text-blue-700"
                  >
                    {machinery.category}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-xs bg-green-50 text-green-700"
                  >
                    {machinery.subCategory}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="text-xs bg-yellow-50 text-yellow-700"
                  >
                    {machinery.condition}
                  </Badge>
                </div>
                {machinery.videoUrl && (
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
          <span className="font-medium text-sm truncate">{machinery.name}</span>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Tag className="h-3 w-3" />
            <span>{machinery.brand}</span> • <span>{machinery.model}</span>
          </div>
          <div className="flex items-center gap-1 mt-1">
            {machinery.condition === "New" && (
              <Badge
                variant="secondary"
                className="text-xs bg-green-100 text-green-800"
              >
                New
              </Badge>
            )}
            {machinery.condition === "Used" && (
              <Badge
                variant="secondary"
                className="text-xs bg-amber-100 text-amber-800"
              >
                Used
              </Badge>
            )}
            {machinery.condition === "Refurbished" && (
              <Badge
                variant="secondary"
                className="text-xs bg-blue-100 text-blue-800"
              >
                Refurbished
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
            {machinery.category}
          </Badge>
          {machinery.subCategory && (
            <Badge
              variant="outline"
              className="px-2 py-0.5 text-xs max-w-fit text-gray-600"
            >
              {machinery.subCategory}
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
      return (
        <div className="flex flex-col text-xs min-w-[140px]">
          <span className="text-sm font-medium">
            {(machinery.specification && machinery.specification?.fullType) ||
              "N/A"}
          </span>
          <span className="text-muted-foreground flex items-center gap-1">
            <Droplet className="h-3 w-3" />
            {(machinery.specification && machinery.specification?.engineType) ||
              "N/A"}{" "}
            -{" "}
            {(machinery.specification && machinery.specification.enginePower) ||
              "N/A"}
          </span>
          <span className="flex items-center gap-1 text-muted-foreground mt-1">
            <Calendar className="h-3 w-3" />
            {machinery.manufacturer?.year || "N/A"}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "batch.serialNumber",
    header: "Serial No.",
    cell: ({ row }) => {
      const serialNumber = row.original.batch.serialNumber;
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
      const quantity = row.original.quantity;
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
      const price = row.original.price || 0;
      return (
        <div className="font-medium text-right min-w-[100px]">
          <span className="flex items-center justify-end gap-1 text-primary">
            <DollarSign className="h-3.5 w-3.5" />
            {price.toLocaleString()} ETB
          </span>
          {row.original.status === "sold" && (
            <span className="text-xs text-red-500">Sold</span>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status;
      const availability = row.original.availabilityType;
      const getStatusColor = () => {
        switch (status) {
          case "for_sale":
            return "bg-green-50 text-green-700 border-green-300";
          case "for_rent":
            return "bg-blue-50 text-blue-700 border-blue-300";
          case "sold":
            return "bg-red-50 text-red-700 border-red-300";
          case "rented":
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
            {status.replace("_", " ")}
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
      const location = row.original.location;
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
