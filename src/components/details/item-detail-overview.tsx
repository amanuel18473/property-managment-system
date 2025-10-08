import { useContext, useState } from "react";
import { Card } from "../ui/card";
import { BookingModal } from "./BookingModal";
import { Property } from "@/types/property.type";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuthStore } from "@/stores/authStore";
import { ShareButton } from "@/components/shared/share-button";
import { useBookmarkToggle } from "@/hooks/useBookmarkToggle";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const ItemDetailOverview = ({
  property,
  title,
  price,
  rating,
  views,
  address,
  city,
  area,
  status,
}: {
  property: Property;
  title: string;
  price: string;
  rating?: string;
  views?: number;
  address: string;
  city: string;
  area?: string;
  status?: string;
}) => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const router = useRouter();

  const { toggleBookmark, isBookmarkedState } = useBookmarkToggle({
    type: "Property",
    id: property.id,
    initialBookmarked: property.isBookmarked,
  });

  // Check if the current user has booked this property
  const isUserBooked =
    property.bookingStatus?.status === "confirmed" &&
    property.bookingStatus?.bookerStatus?.startDate &&
    property.bookingStatus?.bookerStatus?.endDate;

  const handleBookingClick = () => {
    if (!user) {
      toast.error("Authentication Required", {
        description: `Please login to book ${title}`,
      });
      const currentPath =
        typeof window !== "undefined" ? window.location.pathname : "/";
      router.push(`/login?from=${encodeURIComponent(currentPath)}`);
      return;
    }
    setIsBookingModalOpen(true);
  };

  // Generate share URL with metadata
  const getShareUrl = () => {
    if (typeof window === "undefined") return "";
    const url = new URL(window.location.href);
    // Remove existing query parameters
    url.search = "";
    // Add clean metadata
    const params = new URLSearchParams();
    params.append("title", title.trim());
    params.append("price", price.replace(/[^0-9]/g, ""));
    params.append("status", status?.toLowerCase() || "");
    params.append("address", `${address}, ${city}`.trim());
    if (area) params.append("area", area.replace(/[^0-9]/g, ""));
    url.search = params.toString();
    return url.toString();
  };

  return (
    <div className="flex flex-col sm:grid sm:grid-cols-4 ">
      <div className="sm:col-span-3">
    <div className="flex flex-col px-3 sm:px-4 md:px-6 w-auto">
      <Card className="flex flex-col p-3 w-[55%] sm:w-[40%] ml-10 sm:ml-20 sm:p-4 md:p-4 rounded-xl shadow-lg bg-white">
        <div className="flex flex-col lg:flex-wrap  gap-4 w-auto ">
          {/* Left Section */}
          <div className=" space-y-1">
            <div className="space-y-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg sm:text-sm font-semibold text-gray-900">
                  {title}
                </h1>
                <Badge variant="secondary" className="bg-primary-yellow text-white px-2 py-0.5 text-xs sm:text-xs">
                  {status}
                </Badge>
                {property.bookingStatus?.status === "confirmed" && (
                  <span className="text-xs text-gray-600 mt-1 sm:mt-0">
                   {isUserBooked ? "You Booked " : "Booked "}:{" "} 
                {new Date(
                  property.bookingStatus.startDate
                ).toLocaleDateString()}{" "}
                -{" "}
                {new Date(property.bookingStatus.endDate).toLocaleDateString()}
                </span>
              )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-gray-600">
              <div className="flex items-center gap-1">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="text-xs">{address}, {city}</span>
              </div>
              {area && (
                <div className="flex items-center gap-1">
                  <span className="text-xs">{area} m²</span>
                </div>
              )}
            </div>

            {/* Price on mobile */}
            <div className="sm:hidden text-lg font-bold text-primary-yellow">
            {Number(price).toLocaleString()} ETB
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              {/*<Button
                onClick={handleBookingClick}
                className="w-full sm:w-auto bg-primary-yellow hover:bg-yellow-600 text-white px-3 py-1.5 sm:px-4 rounded-lg transition-colors text-xs sm:text-xs"
              >
                {property.bookingStatus?.status === "confirmed" &&
                new Date(property.bookingStatus.endDate) > new Date()
                  ? isUserBooked
                    ? "Booked"
                    : "Booked"
                  : status === "Rent" || status === "Rented"
                  ? "Book Now"
                  : "Buy Now"}
              </Button>*/}

              <div className="flex items-center gap-2 sm:hidden">
                <ShareButton
                  url={getShareUrl()}
                  title={title}
                  description={`Check out this ${status?.toLowerCase()} property: ${title} - ${price} ETB`}
                  image={property.imageUrls?.[0].url || ""}
                />

                <Button
                  variant="outline"
                  onClick={toggleBookmark}
                  className={`flex-1 flex items-center justify-center gap-1.5 text-xs ${
                    isBookmarkedState
                      ? "bg-red-50 border-red-200 text-red-600 hover:bg-red-100"
                      : "bg-primary-yellow/10 border-primary-yellow/20 text-primary-yellow hover:bg-primary-yellow/20"
                  }`}
                >
                  {isBookmarkedState ? (
                    <>
                      <BookmarkCheck size={16} className="fill-current" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Bookmark size={16} />
                      <span>Save</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          
        </div>
      </Card>

      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        property={property}
      />
    </div>
    </div>
    <div className="sm:col-span-1">
    {/* Right Section - Only visible on sm and up */}
          <div className="hidden sm:flex mt-25 flex-col items-start lg:items-start gap-3">
            <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary-yellow">
              {Number(price).toLocaleString()} ETB
            </div>

            <div className="flex items-center gap-2">
              <ShareButton
                url={getShareUrl()}
                title={title}
                description={`Check out this ${status?.toLowerCase()} property: ${title} - ${price} ETB`}
                image={property.imageUrls?.[0].url || ""}
              />

              <Button
                variant="outline"
                onClick={toggleBookmark}
                className={`flex items-center gap-1.5 text-sm ${
                  isBookmarkedState
                    ? "bg-red-50 border-red-200 text-red-600 hover:bg-red-100"
                    : "bg-primary-yellow/10 border-primary-yellow/20 text-primary-yellow hover:bg-primary-yellow/20"
                }`}
              >
                {isBookmarkedState ? (
                  <>
                    <BookmarkCheck size={18} className="fill-current" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <Bookmark size={18} />
                    <span>Save</span>
                  </>
                )}
              </Button>
            </div>
          </div>
          </div>
    </div>
  );
};
