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
    <div className="px-4 sm:px-6 md:px-10 mx-auto">
      <Card className="px-4 sm:px-6 md:px-8 py-2 rounded-[20px] shadow flex flex-col sm:flex-row justify-between items-start sm:items-center w-full bg-white">
        <div className="flex flex-col gap-1 w-full sm:w-auto">
          {/* Left side content */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1">
            <h1 className="text-base sm:text-lg font-medium text-gray-800">
              {title}
            </h1>
            <span className="bg-primary-yellow text-white text-xs px-2 py-1 rounded mt-1 sm:mt-0">
              {status}
            </span>
            {property.bookingStatus?.status === "confirmed" && (
              <span className="text-xs text-gray-600 mt-1 sm:mt-0">
                {isUserBooked ? "You Booked" : "Booked"}:{" "}
                {new Date(
                  property.bookingStatus.startDate
                ).toLocaleDateString()}{" "}
                -{" "}
                {new Date(property.bookingStatus.endDate).toLocaleDateString()}
              </span>
            )}
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1">
            <svg
              className="w-4 h-4 text-gray-600"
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
            <p className="text-sm text-gray-600">
              {address}, {city},
            </p>
            <span className="text-sm text-gray-600">
              {area} <strong>m²</strong>
            </span>
          </div>
          <button
            onClick={handleBookingClick}
            className="ml-0 px-4 py-2 bg-primary-yellow hover:bg-yellow-700 text-white rounded transition w-full sm:w-40 mt-2 sm:mt-0"
          >
            {property.bookingStatus?.status === "confirmed" &&
            new Date(property.bookingStatus.endDate) > new Date()
              ? isUserBooked
                ? "Booked"
                : "Booked"
              : status === "Rent" || status === "Rented"
              ? "Book Now"
              : "Buy Now"}
          </button>
        </div>

        {/* Right side content */}
        <div className="flex flex-col items-start sm:items-end gap-2 w-full sm:w-auto mt-4 sm:mt-0">
          <p className="text-lg sm:text-xl font-bold text-yellow-500">
            {price} ETB
          </p>

          {/* Action Buttons Row */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <ShareButton
              url={getShareUrl()}
              title={title}
              description={`Check out this ${status?.toLowerCase()} property: ${title} - ${price} ETB`}
              image={property.imageUrls?.[0].url || ""}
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
      </Card>

      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        property={property}
      />
    </div>
  );
};
