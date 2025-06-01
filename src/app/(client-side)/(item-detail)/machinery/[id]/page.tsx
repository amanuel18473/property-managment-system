"use client";

import { useParams } from "next/navigation";

import NoDataAvailable from "@/components/NoDataAvailable";
import ItemCard from "@/components/shared/machinery/machinery-item-card";
import {
  useMachinery,
  useMachineryList,
} from "@/hooks/machineries/useMachineries";
import { ItemDetailImageOverview } from "@/components/details/item-detail-image-overview";
import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  Info,
  Settings,
  FileText,
  Star,
  Share,
  Bookmark,
  Eye,
  ChevronLeft,
  ChevronRight,
  Play,
  Check,
} from "lucide-react";
import { MachineryItem } from "@/types/machinery.type";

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

  const { data: { data: machinery } = {}, isLoading: machineryLoading } =
    useMachinery({ id: id as string });

  const { data: machineryListResponse, isLoading: machineryListLoading } =
    useMachineryList({
      limit: 4,
    });

  useEffect(() => {
    if (machinery) {
      console.log("machinery detail", machinery);
    }
  }, [machinery]);

  if (machineryLoading) return <MachineryDetailSkeleton />;
  if (!machinery) return <NoDataAvailable />;

  return (
    <div className="mx-0 py-6 space-y-2">
      <div className="relative">
        <ItemDetailImageOverview images={machinery.imageUrls} />
        <div className="relative -top-5 left-0 right-0 ">
          <ItemDetailOverview
            availabilityType={machinery.availabilityType}
            category={machinery.category.name}
            subCategory={machinery.subcategory.name}
            country={machinery.address.country}
            city={machinery.address.city}
            price={machinery.price as unknown as string}
            name={machinery.name}
          />
        </div>
      </div>

      <div className="px-10 mx-auto flex gap-6">
        <div className="w-2/3">
          <MachineryDetailTabs
            item={machinery}
            isLoading={machineryLoading}
            error={machinery ? undefined : "Failed to load machinery details"}
          />
        </div>
        <div className="w-1/3">
          <AgentContactCard
            name={"amdebirhan"}
            title={"CEO"}
            location={"New York"}
            phone={"+91 987654321"}
            email={"amdebirhan@gmail.com"}
            imageUrl={"/placeholder.jpg"}
          />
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
  name,
  category,
  subCategory,
  country,
  city,
  availabilityType,
  price,
  rating,
  views,
}: {
  name: string;
  category: string;
  subCategory: string;
  country?: string;
  city?: string;
  availabilityType: string;
  price: string;
  rating?: string;
  views?: number;
}) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-4 bg-white rounded-xl shadow-md w-full max-w-5xl mx-auto">
      <div className="flex flex-col gap-2 w-full md:w-2/3">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-bold text-orange-600">{name}</h2>
          <span className="text-white bg-blue-900 text-xs px-2 py-1 rounded-md">
            {availabilityType}
          </span>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-gray-600 items-center">
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4 mr-1" />
            {country}, {city}
          </span>
          <span>
            {subCategory} / {category}
          </span>
        </div>

        <button className="ml-0 px-4 py-2 bg-primary-yellow text-white rounded hover:bg-yellow-700 transition w-40">
          Book Now
        </button>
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
            {price}
            <span className="text-sm font-medium"> Birr/hour</span>
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <Eye size={16} /> 1.5k views
          </span>
          {/* Action Buttons Row */}
          <div className="flex items-center gap-2">
            <Card className="px-3 py-2 rounded-[12px] shadow bg-primary-yellow">
              <div className="flex items-center gap-1 cursor-pointer">
                <Share size={16} className="text-white" />
                <span className="text-sm text-white">Share</span>
              </div>
            </Card>

            <Card className="px-3 py-2 rounded-[12px] shadow bg-primary-yellow">
              <div className="flex items-center gap-1 cursor-pointer">
                <Bookmark size={16} className="text-white" />
                <span className="text-sm text-white">Save</span>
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
}: {
  message?: string;
}) => {
  return (
    <div className="w-full p-6">
      <Card className="p-6 border-red-200 bg-red-50">
        <div className="flex items-center gap-2 text-red-600">
          <Info className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Error</h3>
        </div>
        <p className="mt-2 text-red-600">{message}</p>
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
        <ErrorState message={error} />
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Navigation tabs styled to match the design */}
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
            <TabsTrigger
              value="video"
              className="flex-1 py-2 px-4 text-sm font-medium text-center data-[state=active]:bg-white data-[state=active]:text-black data-[state=inactive]:bg-gray-50 data-[state=inactive]:text-gray-600 transition-all border-none rounded-none"
            >
              Video
            </TabsTrigger>
            <TabsTrigger
              value="map"
              className="flex-1 py-2 px-4 text-sm font-medium text-center data-[state=active]:bg-white data-[state=active]:text-black data-[state=inactive]:bg-gray-50 data-[state=inactive]:text-gray-600 transition-all border-none rounded-none"
            >
              Map
            </TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="mt-4">
            <div className="bg-white p-4 rounded-md shadow-sm">
              <p className="text-gray-800 text-sm leading-relaxed">
                {item.description ||
                  "Prime commercial property located in a high-traffic area, ideal for retail, office, medical, or mixed-use development. This versatile space spans approximately [insert square footage]. Featuring modern finishes, high ceilings, and expansive floorplans adaptable to a wide range of business needs. The large, street-facing windows provide excellent natural light and visibility, making it perfect for branding and walk-in traffic. Recent upgrades include energy-efficient HVAC systems, LED lighting, and high-speed internet wiring, ensuring a turnkey experience for tenants."}
              </p>
              <p className="text-gray-800 text-sm leading-relaxed mt-4">
                {item.additionalInfo ||
                  "The property includes ample on-site parking, secure rear access for deliveries, and is fully ADA compliant. Strategically positioned near [insert major roads or landmarks], with convenient access to public transit and within minutes of restaurants, banks, and other professional services. Zoned for multiple commercial uses and surrounded by thriving businesses, this is an exceptional opportunity for investors or business owners looking to expand in a dynamic, growing community."}
              </p>
            </div>
          </TabsContent>

          <TabsContent value="features" className="mt-4">
            <div className="bg-white p-4 rounded-md shadow-sm">
              <div className="grid grid-cols-2 gap-3">
                {/* Feature items styled to match the design */}
                {[
                  "Excellent Condition",
                  "Diesel Fuel Consumpsr",
                  "Automatic Gear System",
                  "Adjustable Seat",
                  "Flexible Arm",
                  "Hydraulic System",
                ].map((feature, index) => (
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
                {/* Repeat for demonstration */}
                {[
                  "Adjustable Seat",
                  "Flexible Arm",
                  "Hydraulic System",
                  "Adjustable Seat",
                  "Flexible Arm",
                  "Hydraulic System",
                ].map((feature, index) => (
                  <div
                    key={index + 6}
                    className="flex items-center gap-2 bg-gray-50 p-2 rounded-full"
                  >
                    <div className="bg-amber-100 w-5 h-5 rounded-full flex items-center justify-center">
                      <Check size={12} className="text-amber-600" />
                    </div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="gallery" className="mt-4">
            <div className="bg-white p-4 rounded-md shadow-sm">
              <div className="relative aspect-video rounded-md overflow-hidden">
                {/* Image placeholder for the CASE excavator */}
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">Excavator Image</span>
                </div>
                {/* Navigation arrows */}
                <button className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-1">
                  <ChevronLeft size={24} />
                </button>
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-1">
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="video" className="mt-4">
            <div className="bg-white p-4 rounded-md shadow-sm">
              <div className="relative aspect-video rounded-md overflow-hidden">
                {/* Video placeholder */}
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">Video Content</span>
                </div>
                {/* Video controls */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                  <button className="bg-white/80 rounded-full p-1">
                    <Play size={16} />
                  </button>
                  <div className="bg-white/80 h-1 w-24 rounded-full mt-2"></div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="map" className="mt-4">
            <div className="bg-white p-4 rounded-md shadow-sm">
              <div className="relative aspect-video rounded-md overflow-hidden">
                {/* Map placeholder */}
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">Map Location</span>
                </div>
                {/* Map markers */}
                <div className="absolute top-1/3 left-1/4 text-red-500">
                  <MapPin size={20} />
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Original content can be kept below the new tabs */}
      <div className="hidden">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4 h-auto p-0 bg-transparent mb-8">
            <TabsTrigger
              value="overview"
              className="flex flex-col items-center justify-center gap-2 pb-2 data-[state=active]:border-b-2 data-[state=active]:border-orange-600 data-[state=active]:shadow-none"
            >
              <Info className="w-4 h-4" />
              <span className="text-sm">Overview</span>
            </TabsTrigger>
            <TabsTrigger
              value="specifications"
              className="flex flex-col items-center justify-center gap-2 pb-2 data-[state=active]:border-b-2 data-[state=active]:border-orange-600 data-[state=active]:shadow-none"
            >
              <Settings className="w-4 h-4" />
              <span className="text-sm">Specifications</span>
            </TabsTrigger>
            <TabsTrigger
              value="availability"
              className="flex flex-col items-center justify-center gap-2 pb-2 data-[state=active]:border-b-2 data-[state=active]:border-orange-600 data-[state=active]:shadow-none"
            >
              <Calendar className="w-4 h-4" />
              <span className="text-sm">Availability</span>
            </TabsTrigger>
            <TabsTrigger
              value="documents"
              className="flex flex-col items-center justify-center gap-2 pb-2 data-[state=active]:border-b-2 data-[state=active]:border-orange-600 data-[state=active]:shadow-none"
            >
              <FileText className="w-4 h-4" />
              <span className="text-sm">Documents</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Description</h3>
              <p className="text-gray-600">
                {item.description || "No description available"}
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Location Details</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="font-medium">{item.address?.city}</p>
                    <p className="text-sm text-gray-500">
                      {item.address?.country}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="specifications" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">
                Technical Specifications
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {item.specifications?.map(
                  (spec: Specification, index: number) => (
                    <div key={index} className="flex items-center gap-2">
                      <Settings className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="font-medium">{spec.name}</p>
                        <p className="text-sm text-gray-500">{spec.value}</p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="availability" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">
                Availability Schedule
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="font-medium">Operating Hours</p>
                    <p className="text-sm text-gray-500">
                      {item.operatingHours || "Not specified"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="font-medium">Booking Period</p>
                    <p className="text-sm text-gray-500">
                      {item.bookingPeriod || "Not specified"}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Required Documents</h3>
              <div className="space-y-4">
                {item.requiredDocuments?.map((doc: Document, index: number) => (
                  <div key={index} className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="font-medium">{doc.name}</p>
                      <p className="text-sm text-gray-500">{doc.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

const AgentContactCard = ({
  name,
  title,
  location,
  phone,
  email,
  imageUrl,
}: {
  name?: string;
  title?: string;
  location?: string;
  phone?: string;
  email?: string;
  imageUrl?: string;
}) => {
  return (
    <Card className="p-6 w-full">
      <h3 className="text-xl font-semibold mb-4 text-orange-600">
        Contact Information
      </h3>
      <div className="flex items-center gap-4 mb-4">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={name || "Agent"}
            className="w-16 h-16 rounded-full object-cover"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-2xl font-bold">
            {name ? name.charAt(0) : "A"}
          </div>
        )}
        <div>
          <p className="font-medium text-gray-800">{name || "Agent Name"}</p>
          <p className="text-sm text-gray-600">{title || "Agent Title"}</p>
        </div>
      </div>
      <div className="space-y-3 text-gray-600 text-sm">
        {location && (
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-500" />
            <span>{location}</span>
          </div>
        )}
        {phone && (
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-gray-500" />
            <span>{phone}</span>
          </div>
        )}
        {email && (
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-gray-500" />
            <span>{email}</span>
          </div>
        )}
      </div>
      <div className="mt-6">
        <h4 className="font-semibold mb-2 text-gray-800">
          Request Exploration
        </h4>
        <textarea
          className="w-full p-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          rows={4}
          placeholder="Your ADDITIONAL Request Here Please"
        ></textarea>
        <button className="mt-3 w-full px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-md transition">
          Submit
        </button>
      </div>
    </Card>
  );
};
