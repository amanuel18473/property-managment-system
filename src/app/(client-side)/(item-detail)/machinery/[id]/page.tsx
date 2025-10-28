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
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Phone,
  Mail,
  Settings,
  Star,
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
import { MachineryDetailSkeleton } from "@/components/loading-skeleton/machinery-detail-page-skeleton";
import { ShareButton } from "@/components/shared/share-button";
import Contactform from "@/app/(client-side)/property/contact_us_form";
import TrustMap from "@/app/(client-side)/property/trust_tech_map_location";
import NavbarDetails from "@/components/details/navbar-details";

export default function MachineryDetailPage() {
  const params = useParams();
  const slug = params.id as string;
  const id = slug.split("-").pop();

  const { data: machineryResponse, isLoading: machineryLoading } = useMachinery(
    { id: id as string }
  );

  const machinery = machineryResponse?.data;

  const { data: machineryListResponse, isLoading: machineryListLoading } =
    useMachineryList({
      limit: 4,
    });

  const machineries = machineryListResponse?.data
  ? machineryListResponse.data.flatMap((cat: any) => cat.machineries)
  : [];

  useEffect(() => {
    if (machinery) {
      console.log("machinery detail", machinery);
    }
  }, [machinery]);

  if (machineryLoading) return <MachineryDetailSkeleton />;
  if (!machinery) return <NoDataAvailable />;

  return (
    <div className="flex flex-col mx-auto py-0 space-y-0 bg-gray-50">
      <NavbarDetails />
      <div className="flex flex-col w-full">
        <ItemDetailImageOverview images={machinery.imageUrls} />
      </div>

      {/* Main content container with left and right sections */}
      <div className="relative w-full">
        {/* Left Section - Positioned at left edge with negative margin */}
        <div className="absolute left-0 top-0 transform -translate-y-1/2 w-[40%] sm:w-[40%] lg:w-[35%] px-4 sm:px-6 lg:px-8 z-50">
          <LeftOverviewSection machinery={machinery} />
        </div>

        {/* Right Section - Positioned at right edge with negative margin */}
        <div className="absolute right-0 top-0 transform  w-[65%] sm:w-[40%] lg:w-[35%] px-4 sm:px-6 lg:px-8 z-50">
          <RightOverviewSection machinery={machinery} />
        </div>
      </div>

      {/* Spacer for the overlapping content */}
      <div className="h-40 sm:h-24 lg:h-48"></div>

      <div className="px-2 mt-10 sm:px-4 md:px-6 lg:px-10 mx-auto flex flex-col gap-6">
        <div className="w-full">
          <MachineryDetailContent item={machinery} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 items-start mt-10 justify-center">
        <div className="col-span-1 justify-center mt-20 ml-10">
          <h1 className="text-4xl">
            WE'D LOVE TO Hear From You,contact us!
          </h1>
        </div>
        <div className="col-span-2 items-end justify-end ">
          <Contactform itemType="Machinery" machineryId={id} />
        </div>
      </div>

      {/* Related Items Section */}
      <div className="w-full pt-4 px-2 sm:px-4 md:px-6">
        <div className="flex justify-center items-center flex-col mt-10">
          <div className="flex flex-row items-center justify-center w-full">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">
              Related Machinery
            </h3>
            <hr className="w-[50%] text-gray-600 "/>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-9">
            {!machineryListLoading &&
              machineries
                ?.slice(0, 4)
                .map((item) => <ItemCard key={item._id} item={item} />)}
          </div>
        </div>
      </div>
      <TrustMap />
    </div>
  );
}

// Left Overview Section Component
function LeftOverviewSection({ machinery }: { machinery: MachineryItem }) {
  const [isAddedToCartState, setIsAddedToCartState] = useState(
    machinery.isAddedToCart
  );

  const { mutateAsync: addToCart } = useAddToCart();

  const handleAddToCart = async () => {
    if (isAddedToCartState) {
      toast.info("Item already in cart");
      return;
    }

    try {
      const res = await addToCart({ machineryId: machinery.id, quantity: 1 });
      console.log("add to cart res", res);
      setIsAddedToCartState(true);
      toast.success("Item added to cart!");
    } catch (err: unknown) {
      setIsAddedToCartState(false);
      handleApiError(err);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2">
          <h2 className="text-lg sm:text-xl font-bold text-orange-600">
            {machinery.name}
          </h2>
          <div className="flex gap-2 flex-wrap">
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
        </div>

        <div className="flex flex-col gap-2 text-xs sm:text-sm text-gray-600">
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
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

        {/* Add to Cart Button - Mobile */}
        <div className="flex lg:hidden w-full mt-2">
          {machinery.availabilityType !== AvailabilityType.Sold && (
            <button
              onClick={handleAddToCart}
              className={`px-4 py-2 text-xs rounded transition flex items-center gap-2 w-full justify-center ${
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
    </div>
  );
}

// Right Overview Section Component
function RightOverviewSection({ machinery }: { machinery: MachineryItem }) {
  const { toggleBookmark, isBookmarkedState } = useBookmarkToggle({
    type: "Machinery",
    id: machinery.id,
    initialBookmarked: machinery.isBookmarked ?? false,
  });

  const [isAddedToCartState, setIsAddedToCartState] = useState(
    machinery.isAddedToCart
  );

  const { mutateAsync: addToCart } = useAddToCart();

  const handleAddToCart = async () => {
    if (isAddedToCartState) {
      toast.info("Item already in cart");
      return;
    }

    try {
      const res = await addToCart({ machineryId: machinery.id, quantity: 1 });
      console.log("add to cart res", res);
      setIsAddedToCartState(true);
      toast.success("Item added to cart!");
    } catch (err: unknown) {
      setIsAddedToCartState(false);
      handleApiError(err);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
      <div className="flex flex-col items-end gap-3">
        {/* Price and Rating */}
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-2">
            <div className="flex text-yellow-500">
              {[...Array(4)].map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
              <Star size={14} className="text-yellow-500" />
            </div>
            <p className="text-lg sm:text-xl font-bold text-blue-900">
              {Number(machinery.price).toLocaleString()}
              <span className="text-sm font-medium">
                {machinery.availabilityType === AvailabilityType.Buy
                  ? " Birr"
                  : " Birr/hour"}
              </span>
            </p>
          </div>

          {/* Views and Actions */}
          <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Eye size={14} /> 1.5k views
            </span>
            <div className="flex items-center gap-2">
              <ShareButton
                url={typeof window !== "undefined" ? window.location.href : ""}
                title={machinery.name}
                description={`Check out this ${machinery.status?.toLowerCase()} machinery: ${machinery.name} - ${Number(machinery.price).toLocaleString()} Birr${machinery.availabilityType === AvailabilityType.Buy ? "" : "/hour"}`}
                image={machinery.imageUrls && machinery.imageUrls.length > 0 ? machinery.imageUrls[0].url : ""}
              />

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
                        size={14}
                        className="text-white fill-current"
                      />
                      <span className="text-xs text-white">Saved</span>
                    </>
                  ) : (
                    <>
                      <Bookmark size={14} className="text-white" />
                      <span className="text-xs text-white">Save</span>
                    </>
                  )}
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Add to Cart Button - Desktop */}
        <div className="hidden lg:flex w-full mt-2">
          {machinery.availabilityType !== AvailabilityType.Sold && (
            <button
              onClick={handleAddToCart}
              className={`px-4 py-2 text-xs rounded transition flex items-center gap-2 w-full justify-center ${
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
    </div>
  );
}

// Helper functions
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

function MachineryDetailContent({ item }: { item: MachineryItem }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Description Section */}
        <div className="p-6 bg-white rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            About This Machinery
          </h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            {item.description}
          </p>
        </div>
        
        {/* Gallery Section */}
        {item.imageUrls && item.imageUrls.length > 0 && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Gallery
            </h3>
            <GalleryTab imageUrls={item.imageUrls} />
          </Card>
        )}
      </div>

      {/* Features Section */}
      {item.features && item.features.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Features</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {item.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg"
              >
                <div className="bg-amber-100 w-6 h-6 rounded-full flex items-center justify-center">
                  <Check size={14} className="text-amber-600" />
                </div>
                <span className="text-gray-700 text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Specifications Section */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-6 text-gray-800">
          Specifications
        </h3>

        {/* Technical Specifications */}
        <div className="mb-8">
          <h4 className="text-md font-semibold mb-4 text-gray-800 flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-600" />
            Technical Specifications
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Package className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <span className="text-gray-600 text-sm">Quantity</span>
                <p className="font-semibold text-gray-800">{item.quantity}</p>
              </div>
            </div>

            {item.model && (
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Settings className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Model</span>
                  <p className="font-semibold text-gray-800">{item.model}</p>
                </div>
              </div>
            )}

            {item.brand && (
              <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Building className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Brand</span>
                  <p className="font-semibold text-gray-800">{item.brand}</p>
                </div>
              </div>
            )}

            {item.batch.serialNumber && (
              <div className="flex items-center gap-3 p-4 bg-orange-50 rounded-lg">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <Hash className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Serial Number</span>
                  <p className="font-semibold text-gray-800 font-mono">
                    {item.batch.serialNumber}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Manufacturer Details */}
        <div className="mb-8">
          <h4 className="text-md font-semibold mb-4 text-gray-800 flex items-center gap-2">
            <Building className="w-5 h-5 text-indigo-600" />
            Manufacturer Details
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <span className="text-gray-500 text-sm font-medium">Name</span>
              <p className="font-semibold text-gray-800 mt-1">
                {item.manufacturer.name}
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <span className="text-gray-500 text-sm font-medium">Company</span>
              <p className="font-semibold text-gray-800 mt-1">
                {item.manufacturer.company}
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <span className="text-gray-500 text-sm font-medium">Year</span>
              <p className="font-semibold text-gray-800 mt-1">
                {item.manufacturer.year}
              </p>
            </div>
          </div>
        </div>

        {/* Engine Specifications */}
        {item.specification && (
          <div>
            <h4 className="text-md font-semibold mb-4 text-gray-800 flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-600" />
              Engine Specifications
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {item.specification.fuelType && (
                <div className="flex items-center gap-3 p-4 bg-red-50 rounded-lg">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                    <Fuel className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm font-medium">Fuel Type</span>
                    <p className="font-semibold text-gray-800">
                      {item.specification.fuelType}
                    </p>
                  </div>
                </div>
              )}

              {item.specification.enginePower && (
                <div className="flex items-center gap-3 p-4 bg-yellow-50 rounded-lg">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Zap className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm font-medium">Engine Power</span>
                    <p className="font-semibold text-gray-800">
                      {item.specification.enginePower}
                    </p>
                  </div>
                </div>
              )}

              {item.specification.engineType && (
                <div className="flex items-center gap-3 p-4 bg-teal-50 rounded-lg">
                  <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                    <Settings className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm font-medium">Engine Type</span>
                    <p className="font-semibold text-gray-800">
                      {item.specification.engineType}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </Card>

      {/* Video Section */}
      {item.videoUrl && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            Video Tour
          </h3>
          <VideoTab videoUrl={item.videoUrl} />
        </Card>
      )}

      {/* Map Section */}
      {item.mapUrl && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Location</h3>
          <div className="relative aspect-video rounded-lg overflow-hidden">
            <iframe
              src={item.mapUrl}
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Card>
      )}
    </div>
  );
}

function AgentContactCard({ agent }: { agent?: MachineryItem["agent"] }) {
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
        />
        <button className="mt-3 w-full px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-md transition">
          Submit Request
        </button>
      </div>
    </Card>
  );
}