import { useContext, useState } from "react";
import { Card } from "../ui/card";
import { BookingModal } from "./BookingModal";
import { Property } from "@/types/property.type";
import AuthContext from "@/context/auth-provider";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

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
  const { user } = useContext(AuthContext);
  const router = useRouter();

  const handleBookingClick = () => {
    if (!user) {
      toast.error("Authentication Required", {
        description: `Please login to book ${title}`,
      });
      const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';
      router.push(`/login?from=${encodeURIComponent(currentPath)}`);
      return;
    }
    setIsBookingModalOpen(true);
  };

  return (
    <div className="px-10 mx-auto">
      <Card className="px-8 py-2 rounded-[20px] shadow flex justify-between items-between w-full bg-white">
        <div className="flex justify-between items-start p-0 bg-white w-full">
          <div className="flex flex-col gap-1">
            {/* Left side content */}
            <div className="flex items-center gap-1">
              <h1 className="text-lg font-medium text-gray-800">{title}</h1>
              <span className="bg-primary-yellow text-white text-xs px-2 py-1 rounded">
                For {status}
              </span>
              {/* <span className="text-sm text-gray-500">
                Last Updated: 2 days ago
              </span> */}
            </div>
            <div className="flex items-center gap-1">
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
              <span className="text-sm text-gray-600">{area} square.m</span>
            </div>
            <button 
              onClick={handleBookingClick}
              className="ml-0 px-4 py-2 bg-primary-yellow text-white rounded hover:bg-yellow-700 transition w-40"
            >
              {status === "Rent" ? "Book Now" : "Buy Now"}
            </button>
          </div>

          {/* Right side content */}
          <div className="flex flex-col items-end gap-2">
            {/* <div className="flex items-center gap-2">
              <div className="flex items-center">
                <svg
                  className="w-4 h-4 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm text-gray-600 ml-1">{rating}</span>
              </div>
              <span className="text-sm text-gray-500">({views} views)</span>
            </div> */}
            <p className="text-xl font-bold text-yellow-500">{price} ETB</p>

            {/* Action Buttons Row */}
            <div className="flex items-center gap-2">
              <Card className="px-3 py-2 rounded-[12px] shadow bg-primary-yellow">
                <div className="flex items-center gap-1 cursor-pointer">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                    />
                  </svg>
                  <span className="text-sm text-white">Share</span>
                </div>
              </Card>

              <Card className="px-3 py-2 rounded-[12px] shadow bg-primary-yellow">
                <div className="flex items-center gap-1 cursor-pointer">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                    />
                  </svg>
                  <span className="text-sm text-white">Save</span>
                </div>
              </Card>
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
  );
};
