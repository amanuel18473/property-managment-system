"use client";

import { useParams } from "next/navigation";

import NoDataAvailable from "@/components/NoDataAvailable";
import ItemCard from "@/components/shared/machinery/machinery-item-card";
import {
  useMachinery,
  useMachineryList,
} from "@/hooks/machineries/useMachineries";
import { ItemDetailImageOverview } from "@/components/details/item-detail-image-overview";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Phone,
  Mail,
  Info,
  Settings,
  Star,
  Share,
  Bookmark,
  Eye,
  Check,
  Package,
  Building,
  Fuel,
  Zap,
  Hash,
  ShoppingCart,
  BookmarkCheck,
} from "lucide-react";
import {
  MachineryItem,
  AvailabilityType,
  Status,
} from "@/types/machinery.type";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import { GalleryTab } from "@/components/details/tabs/GalleryTab";
import { VideoTab } from "@/components/details/tabs/VideoTab";
import { useBookmarkToggle } from "@/hooks/useBookmarkToggle";
import { useAddToCart } from "@/hooks/useCart";
import { toast } from "sonner";
import { handleApiError } from "@/lib/handleApiError";

// Loading Skeleton for the entire page
const MachineryDetailSkeleton = () => {
  return (
    <div className="mx-0 py-6 space-y-2">
      <div className="relative">
        {/* Image Carousel Skeleton */}
        <div className="w-full h-[300px] bg-gray-200 rounded-md animate-pulse"></div>

        {/* Overview Skeleton */}
        <div className="relative -top-5 left-0 right-0">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-4 bg-white rounded-xl shadow-md w-full max-w-5xl mx-auto animate-pulse">
            <div className="flex flex-col gap-2 w-full md:w-2/3">
              <Skeleton className="h-6 w-48 mb-2" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-10 w-40 mt-2" />
            </div>
            <div className="flex flex-col items-end justify-between h-full gap-3 w-full md:w-1/3">
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 w-32" />
              </div>
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-9 w-20" />
                <Skeleton className="h-9 w-20" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-10 mx-auto flex gap-6">
        <div className="w-2/3">
          <MachineryDetailTabsSkeleton />
        </div>
        <div className="w-1/3">
          <AgentContactCardSkeleton />
        </div>
      </div>

      {/* Related Items Section Skeleton */}
      <div className="px-4 md:px-6 pt-4">
        <Skeleton className="h-8 w-48 mb-6" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm overflow-hidden animate-pulse"
            >
              <Skeleton className="h-40 w-full" />
              <div className="p-4 space-y-2">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-8 w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Agent Contact Card Skeleton
const AgentContactCardSkeleton = () => {
  return (
    <Card className="p-6 w-full">
      <Skeleton className="h-6 w-48 mb-4" />
      <div className="flex items-center gap-4 mb-4">
        <Skeleton className="w-16 h-16 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <Skeleton className="w-4 h-4" />
            <Skeleton className="h-4 w-full" />
          </div>
        ))}
      </div>
      <div className="mt-6">
        <Skeleton className="h-5 w-40 mb-2" />
        <Skeleton className="h-24 w-full mb-3" />
        <Skeleton className="h-10 w-full" />
      </div>
    </Card>
  );
};

export default function MachineryDetailPage() {
  const params = useParams();
  const slug = params.id as string;
  const id = slug.split("-").pop();

  const { data, isLoading, isError, error } = useMachinery({ id: id as string });

  const { data: machineryListResponse, isLoading: machineryListLoading } =
    useMachineryList({
      limit: 4,
    });

  useEffect(() => {
    if (data?.data) {
      console.log("machinery detail", data.data);
    }
  }, [data]);

  if (isLoading) return <MachineryDetailSkeleton />;
  if (isError || !data?.data) {
    const errorMessage = "Failed to load machinery details";
    
    return (
      <div className="w-full px-2 sm:px-4 lg:px-6">
        <ErrorState
          message={errorMessage}
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  const machinery = data.data;

  return (
    <div className="mx-0 py-6 space-y-2">
      <div className="relative">
        <ItemDetailImageOverview images={machinery.imageUrls} />
        <div className="relative -top-5 left-0 right-0 ">
          <ItemDetailOverview machinery={machinery} />
        </div>
      </div>

      <div className="px-10 mx-auto flex gap-6">
        <div className="w-2/3">
          <MachineryDetailTabs
            item={machinery}
            isLoading={isLoading}
            error={undefined}
          />
        </div>
        <div className="w-1/3">
          <AgentContactCard agent={machinery.agent} />
        </div>
      </div>

      {/* Related Items Section */}
      <div className="px-4 md:px-6 pt-4">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Related Machinery
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {!machineryListLoading &&
            machineryListResponse?.data
              ?.slice(0, 4)
              .map((item) => <ItemCard key={item.id} item={item} />)}
        </div>
      </div>
    </div>
  );
}

export function ItemDetailOverview({
  machinery,
}: {
  machinery: MachineryItem;
}) {
  const { toggleBookmark, isBookmarkedState } = useBookmarkToggle({
    type: "Machinery",
    id: machinery.id,
    initialBookmarked: machinery.isBookmarked ?? false,
  });

  const [isAddedToCartState, setIsAddedToCartState] = useState(
    machinery.isAddedToCart
  );

  const { mutateAsync: addToCart } = useAddToCart();

  const getAvailabilityColor = (type: AvailabilityType) => {
    switch (type) {
      case AvailabilityType.Rent:
        return "bg-green-600";
      case AvailabilityType.Buy:
        return "bg-blue-600";
      case AvailabilityType.Rented:
        return "bg-orange-600";
      case AvailabilityType.Sold:
        return "bg-red-600";
      default:
        return "bg-gray-600";
    }
  };

  const getStatusColor = (status: Status) => {
    switch (status) {
      case Status.Active:
        return "bg-green-100 text-green-800";
      case Status.Inactive:
        return "bg-gray-100 text-gray-800";
      case Status.Maintenance:
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleAddToCart = async () => {
    if (isAddedToCartState) {
      toast.info("Item already in cart");
      return;
    }

    try {
      await addToCart({ machineryId: machinery.id, quantity: 1 });
      setIsAddedToCartState(true);
      toast.success("Item added to cart!");
    } catch (err: unknown) {
      setIsAddedToCartState(false);
      handleApiError(err);
    }
  };

  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-4 bg-white rounded-xl shadow-md w-full max-w-5xl mx-auto">
      <div className="flex flex-col gap-2 w-full md:w-2/3">
        <div className="flex items-center gap-2 flex-wrap">
          <h2 className="text-xl font-bold text-orange-600">
            {machinery.name}
          </h2>
          <Badge
            className={`text-white text-xs ${getAvailabilityColor(
              machinery.availabilityType
            )}`}
          >
            {machinery.availabilityType}
          </Badge>
          <Badge className={`text-xs ${getStatusColor(machinery.status)}`}>
            {machinery.status}
          </Badge>
          {machinery.condition && (
            <Badge variant="outline" className="text-xs">
              {machinery.condition}
            </Badge>
          )}
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-gray-600 items-center">
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4 mr-1" />
            {machinery.address.country && `${machinery.address.country}, `}
            {machinery.address.city}
            {machinery.address.street && `, ${machinery.address.street}`}
          </span>
          <span>
            {machinery.subcategory.name} / {machinery.category.name}
          </span>
          {machinery.model && (
            <span className="flex items-center gap-1">
              <Package className="w-4 h-4" />
              {machinery.model}
            </span>
          )}
          {machinery.brand && (
            <span className="flex items-center gap-1">
              <Building className="w-4 h-4" />
              {machinery.brand}
            </span>
          )}
        </div>

        <div className="flex gap-2">
          {machinery.availabilityType !== AvailabilityType.Sold && (
            <button
              onClick={handleAddToCart}
              className={`px-4 py-2 rounded transition flex items-center gap-2 ${
                isAddedToCartState
                  ? "bg-green-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              {isAddedToCartState ? "In Cart" : "Add to Cart"}
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col items-end justify-between h-full gap-3 w-full md:w-1/3">
        <div className="flex items-center gap-2">
          <div className="flex text-yellow-500">
            {[...Array(4)].map((_, i) => (
              <Star key={i} size={16} fill="currentColor" />
            ))}
            <Star size={16} className="text-yellow-500" />
          </div>
          <p className="text-lg md:text-xl font-bold text-blue-900">
            {machinery.price}
            <span className="text-sm font-medium">
              {machinery.availabilityType === AvailabilityType.Buy
                ? " Birr"
                : " Birr/hour"}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <Eye size={16} /> 1.5k views
          </span>
          <div className="flex items-center gap-2">
            <Card className="px-3 py-2 rounded-[12px] shadow bg-primary-yellow">
              <div className="flex items-center gap-1 cursor-pointer">
                <Share size={16} className="text-white" />
                <span className="text-sm text-white">Share</span>
              </div>
            </Card>

            <Card
              className={`px-3 py-2 rounded-[12px] shadow cursor-pointer ${
                isBookmarkedState ? "bg-red-500" : "bg-primary-yellow"
              }`}
              onClick={toggleBookmark}
            >
              <div className="flex items-center gap-1">
                {isBookmarkedState ? (
                  <>
                    <BookmarkCheck
                      size={16}
                      className="text-white fill-current"
                    />
                    <span className="text-sm text-white">Saved</span>
                  </>
                ) : (
                  <>
                    <Bookmark size={16} className="text-white" />
                    <span className="text-sm text-white">Save</span>
                  </>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

const MachineryDetailTabsSkeleton = () => {
  return (
    <div className="w-full space-y-6">
      <div className="flex gap-4 mb-8">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-10 w-32" />
        ))}
      </div>

      <div className="space-y-6">
        <Card className="p-6">
          <Skeleton className="h-6 w-48 mb-4" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-3/4" />
        </Card>

        <Card className="p-6">
          <Skeleton className="h-6 w-48 mb-4" />
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Skeleton className="h-5 w-5" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <Skeleton className="h-6 w-48 mb-4" />
          <div className="space-y-4">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="h-5 w-5" />
                <Skeleton className="h-4 w-40" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

const ErrorState = ({
  message = "Failed to load machinery details",
  onRetry,
}: {
  message?: string;
  onRetry: () => void;
}) => {
  return (
    <div className="w-full p-6">
      <Card className="p-6 border-red-200 bg-red-50">
        <div className="flex items-center gap-2 text-red-600">
          <Info className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Error</h3>
        </div>
        <p className="mt-2 text-red-600">{message}</p>
        <div className="mt-3 text-center">
          <button
            onClick={onRetry}
            className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-md transition"
          >
            Retry
          </button>
        </div>
      </Card>
    </div>
  );
};

const MachineryDetailTabs = ({
  item,
  isLoading,
  error,
}: {
  item?: MachineryItem;
  isLoading?: boolean;
  error?: string;
}): ReactNode => {
  if (isLoading) {
    return <MachineryDetailTabsSkeleton />;
  }

  if (error || !item) {
    return (
      <div className="w-full">
        <ErrorState
          message={error}
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="w-full mb-6">
        <Tabs defaultValue="about" className="w-full">
          <TabsList className="flex w-full bg-white border-b border-gray-200 rounded-t-md overflow-hidden">
            <TabsTrigger
              value="about"
              className="flex-1 py-2 px-4 text-sm font-medium text-center data-[state=active]:bg-white data-[state=active]:text-black data-[state=inactive]:bg-gray-50 data-[state=inactive]:text-gray-600 transition-all border-none rounded-none"
            >
              About
            </TabsTrigger>
            <TabsTrigger
              value="specifications"
              className="flex-1 py-2 px-4 text-sm font-medium text-center data-[state=active]:bg-white data-[state=active]:text-black data-[state=inactive]:bg-gray-50 data-[state=inactive]:text-gray-600 transition-all border-none rounded-none"
            >
              Specifications
            </TabsTrigger>
            <TabsTrigger
              value="features"
              className="flex-1 py-2 px-4 text-sm font-medium text-center data-[state=active]:bg-white data-[state=active]:text-black data-[state=inactive]:bg-gray-50 data-[state=inactive]:text-gray-600 transition-all border-none rounded-none"
            >
              Features
            </TabsTrigger>
            <TabsTrigger
              value="gallery"
              className="flex-1 py-2 px-4 text-sm font-medium text-center data-[state=active]:bg-white data-[state=active]:text-black data-[state=inactive]:bg-gray-50 data-[state=inactive]:text-gray-600 transition-all border-none rounded-none"
            >
              Gallery
            </TabsTrigger>
            {item.videoUrl && (
              <TabsTrigger
                value="video"
                className="flex-1 py-2 px-4 text-sm font-medium text-center data-[state=active]:bg-white data-[state=active]:text-black data-[state=inactive]:bg-gray-50 data-[state=inactive]:text-gray-600 transition-all border-none rounded-none"
              >
                Video
              </TabsTrigger>
            )}
            {item.mapUrl && (
              <TabsTrigger
                value="map"
                className="flex-1 py-2 px-4 text-sm font-medium text-center data-[state=active]:bg-white data-[state=active]:text-black data-[state=inactive]:bg-gray-50 data-[state=inactive]:text-gray-600 transition-all border-none rounded-none"
              >
                Map
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="about" className="mt-4">
            <div className="space-y-4">
              <Card className="p-4">
                <h3 className="text-lg font-semibold mb-3 text-gray-800">
                  Description
                </h3>
                <p className="text-gray-800 text-sm leading-relaxed">
                  {item.description}
                </p>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="specifications" className="mt-4">
            <Card className="p-6 bg-gradient-to-br from-white to-gray-50 border shadow-sm">
              <div className="space-y-6">
                <div className="bg-white rounded-lg border border-gray-100 shadow-sm">
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                    <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                      <Settings className="w-5 h-5 text-blue-600" />
                      Technical Specifications
                    </h3>
                  </div>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex items-center gap-3 p-3 bg-blue-50/50 rounded-lg border border-blue-100">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <Package className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <span className="text-gray-600 text-sm">
                            Quantity
                          </span>
                          <p className="font-semibold text-gray-800">
                            {item.quantity}
                          </p>
                        </div>
                      </div>

                      {item.model && (
                        <div className="flex items-center gap-3 p-3 bg-green-50/50 rounded-lg border border-green-100">
                          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                            <Settings className="w-4 h-4 text-green-600" />
                          </div>
                          <div>
                            <span className="text-gray-600 text-sm">Model</span>
                            <p className="font-semibold text-gray-800">
                              {item.model}
                            </p>
                          </div>
                        </div>
                      )}

                      {item.brand && (
                        <div className="flex items-center gap-3 p-3 bg-purple-50/50 rounded-lg border border-purple-100">
                          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                            <Building className="w-4 h-4 text-purple-600" />
                          </div>
                          <div>
                            <span className="text-gray-600 text-sm">Brand</span>
                            <p className="font-semibold text-gray-800">
                              {item.brand}
                            </p>
                          </div>
                        </div>
                      )}

                      {item.batch.serialNumber && (
                        <div className="flex items-center gap-3 p-3 bg-orange-50/50 rounded-lg border border-orange-100">
                          <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                            <Hash className="w-4 h-4 text-orange-600" />
                          </div>
                          <div>
                            <span className="text-gray-600 text-sm">
                              Serial Number
                            </span>
                            <p className="font-semibold text-gray-800 font-mono">
                              {item.batch.serialNumber}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </div>

                <div className="bg-white rounded-lg border border-gray-100 shadow-sm">
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                    <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                      <Building className="w-5 h-5 text-indigo-600" />
                      Manufacturer Details
                    </h3>
                  </div>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <span className="text-gray-500 text-sm font-medium">
                          Name
                        </span>
                        <p className="font-semibold text-gray-800 mt-1">
                          {item.manufacturer.name}
                        </p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <span className="text-gray-500 text-sm font-medium">
                          Company
                        </span>
                        <p className="font-semibold text-gray-800 mt-1">
                          {item.manufacturer.company}
                        </p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <span className="text-gray-500 text-sm font-medium">
                          Year
                        </span>
                        <p className="font-semibold text-gray-800 mt-1">
                          {item.manufacturer.year}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </div>

                {/* Engine Specifications Section */}
                <div className="bg-white rounded-lg border border-gray-100 shadow-sm">
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                    <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-yellow-600" />
                      Engine Specifications
                    </h3>
                  </div>
                  <CardContent className="p-6">
                    {item.specification ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {item.specification.fuelType && (
                          <div className="flex items-center gap-3 p-4 bg-red-50/50 rounded-lg border border-red-100">
                            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                              <Fuel className="w-5 h-5 text-red-600" />
                            </div>
                            <div>
                              <span className="text-gray-600 text-sm font-medium">
                                Fuel Type
                              </span>
                              <p className="font-semibold text-gray-800">
                                {item.specification.fuelType}
                              </p>
                            </div>
                          </div>
                        )}

                        {item.specification.enginePower && (
                          <div className="flex items-center gap-3 p-4 bg-yellow-50/50 rounded-lg border border-yellow-100">
                            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                              <Zap className="w-5 h-5 text-yellow-600" />
                            </div>
                            <div>
                              <span className="text-gray-600 text-sm font-medium">
                                Engine Power
                              </span>
                              <p className="font-semibold text-gray-800">
                                {item.specification.enginePower}
                              </p>
                            </div>
                          </div>
                        )}

                        {item.specification.engineType && (
                          <div className="flex items-center gap-3 p-4 bg-teal-50/50 rounded-lg border border-teal-100">
                            <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                              <Settings className="w-5 h-5 text-teal-600" />
                            </div>
                            <div>
                              <span className="text-gray-600 text-sm font-medium">
                                Engine Type
                              </span>
                              <p className="font-semibold text-gray-800">
                                {item.specification.engineType}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Settings className="w-8 h-8 text-gray-400" />
                        </div>
                        <p className="text-gray-500 text-sm">
                          No engine specifications available
                        </p>
                      </div>
                    )}
                  </CardContent>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="features" className="mt-4">
            <Card className="p-4">
              <h3 className="text-lg font-semibold mb-3 text-gray-800">
                Features
              </h3>
              {item.features && item.features.length > 0 ? (
                <div className="grid grid-cols-2 gap-3">
                  {item.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-gray-50 p-2 rounded-full"
                    >
                      <div className="bg-amber-100 w-5 h-5 rounded-full flex items-center justify-center">
                        <Check size={12} className="text-amber-600" />
                      </div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No features listed</p>
              )}
            </Card>
          </TabsContent>

          <TabsContent value="gallery" className="mt-4">
            {item.imageUrls && item.imageUrls.length > 0 ? (
              <GalleryTab imageUrls={item.imageUrls} />
            ) : (
              <div className="relative aspect-video rounded-md overflow-hidden bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500">No images available</span>
              </div>
            )}
          </TabsContent>

          {item.videoUrl ? (
            <TabsContent value="video" className="mt-4">
              <VideoTab videoUrl={item.videoUrl} />
            </TabsContent>
          ) : (
            <div>
              <p>Video URL not found</p>
            </div>
          )}

          {item.mapUrl && (
            <TabsContent value="map" className="mt-4">
              <Card className="p-4">
                <h3 className="text-lg font-semibold mb-3 text-gray-800">
                  Location
                </h3>
                <div className="relative aspect-video rounded-md overflow-hidden">
                  <iframe
                    src={item.mapUrl}
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
};

const AgentContactCard = ({ agent }: { agent?: MachineryItem["agent"] }) => {
  if (!agent) {
    return (
      <Card className="p-6 w-full">
        <h3 className="text-xl font-semibold mb-4 text-orange-600">
          Contact Information
        </h3>
        <p className="text-gray-500 text-sm">No agent information available</p>
      </Card>
    );
  }

  return (
    <Card className="p-6 w-full">
      <h3 className="text-xl font-semibold mb-4 text-orange-600">
        Contact Information
      </h3>
      <div className="flex items-center gap-4 mb-4">
        {agent.avatar?.url ? (
          <ImageWithFallback
            src={agent.avatar.url}
            alt={agent.fullName}
            className="w-16 h-16 rounded-full object-cover"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-2xl font-bold">
            {agent.fullName.charAt(0)}
          </div>
        )}
        <div>
          <p className="font-medium text-gray-800">{agent.fullName}</p>
          <p className="text-sm text-gray-600">Agent</p>
        </div>
      </div>
      <div className="space-y-3 text-gray-600 text-sm">
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-gray-500" />
          <span>{agent.phoneNumber}</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-gray-500" />
          <span>{agent.email}</span>
        </div>
      </div>
      <div className="mt-6">
        <h4 className="font-semibold mb-2 text-gray-800">
          Request Information
        </h4>
        <textarea
          className="w-full p-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          rows={4}
          placeholder="Your additional request here please..."
        ></textarea>
        <button className="mt-3 w-full px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-md transition">
          Submit Request
        </button>
      </div>
    </Card>
  );
};
