"use client";

import { useEffect, useState, useCallback } from "react";
import CategoryFilter from "@/components/CategoryFilter";
import Filters from "@/components/Filters";
import Grid from "@/components/Grid";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Menu, RefreshCcw, Search, WifiOff, AlertCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import NoResults from "@/components/NoResults";
import { Skeleton } from "@/components/ui/skeleton";
import { useProperties } from "@/hooks/properties/useProperties";
import CategoryFilterSkeleton from "@/components/skeletons/CategoryFilterSkeleton";
import FiltersSkeleton from "@/components/skeletons/FiltersSkeleton";
import GridSkeleton from "@/components/skeletons/GridSkeleton";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import ImageCarousel from "@/components/ImageCarousel";
import { getAdvertisements } from "@/services/advertisement.service";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/useDebounce";
import { useSearchParams } from "next/navigation";
import {
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Contactform from "./contact_us_form";

export default function PropertyPage() {
  const searchParams = useSearchParams();
  const [limit] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchInput, setSearchInput] = useState(
    searchParams.get("search") || ""
  );
  const debouncedSearch = useDebounce(searchInput, 500);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedAction, setSelectedAction] = useState<"Sell" | "Rent" | "">(
    ""
  );
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [selectedBedrooms, setSelectedBedrooms] = useState<number>(0);
  const [selectedBathrooms, setSelectedBathrooms] = useState<number>(0);
  const [advertisements, setAdvertisements] = useState<
    Array<{ url: string; publicId: string; _id: string; id: string }>
  >([]);
  const [isOffline, setIsOffline] = useState(false);

  // Update search input when URL search param changes
  useEffect(() => {
    const searchParam = searchParams.get("search");
    if (searchParam) {
      setSearchInput(searchParam);
    }
  }, [searchParams]);

  // Add scroll restoration
  useEffect(() => {
    // Save scroll position before unload
    const handleBeforeUnload = () => {
      sessionStorage.setItem("propertyPageScroll", window.scrollY.toString());
    };

    // Restore scroll position after load
    const handleLoad = () => {
      const scrollPosition = sessionStorage.getItem("propertyPageScroll");
      if (scrollPosition) {
        window.scrollTo(0, parseInt(scrollPosition));
        sessionStorage.removeItem("propertyPageScroll");
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("load", handleLoad);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  // Add network status check
  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      toast.success("You are back online!");
    };

    const handleOffline = () => {
      setIsOffline(true);
      toast.error(
        "You are currently offline. Please check your internet connection."
      );
    };

    // Initial check
    setIsOffline(!navigator.onLine);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const response = await getAdvertisements("Property");
        if (response.success && response.data?.imageUrls) {
          setAdvertisements(response.data.imageUrls);
        }
      } catch (error) {
        console.error("Error fetching advertisements:", error);
        // Don't show error toast for network errors as they're handled by the main error boundary
        if (
          !(error instanceof Error && error.message.includes("Network error"))
        ) {
          toast.error("Failed to fetch advertisements");
        }
        setAdvertisements([]);
      }
    };
    fetchAds();
  }, []);

  const {
    data: propertiesResponse,
    isLoading,
    isError,
    error,
    isFetching,
  } = useProperties({
    page: currentPage,
    limit,
    search: debouncedSearch,
    category: selectedCategory || null,
    propertyStatus: selectedAction || null,
    city: selectedCity || null,
    bedrooms: selectedBedrooms > 0 ? selectedBedrooms : undefined,
    bathrooms: selectedBathrooms > 0 ? selectedBathrooms : undefined,
  });

  const totalResults = propertiesResponse?.pagination?.total || 0;
  const properties = propertiesResponse?.data || [];
  const totalPages = propertiesResponse?.pagination?.totalPages || 1;
  const hasPrevPage = propertiesResponse?.pagination?.hasPrevPage || false;
  const hasNextPage = propertiesResponse?.pagination?.hasNextPage || false;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1); // Reset to first page when changing category
    // When clearing category, also clear the status filter
    if (!categoryId) {
      setSelectedAction(""); // Clear the status filter
    }
  };

  const handleFiltersSearch = ({
    city,
    bedrooms,
    bathrooms,
  }: {
    city: string;
    bedrooms: number;
    bathrooms: number;
  }) => {
    setSelectedCity(city);
    setSelectedBedrooms(bedrooms);
    setSelectedBathrooms(bathrooms);
    setCurrentPage(1);
  };

  const handleFiltersClear = () => {
    setSelectedCity("");
    setSelectedBedrooms(0);
    setSelectedBathrooms(0);
    setCurrentPage(1);
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  if (isOffline) {
    return (
      <main className="space-y-8 bg-gray-50 min-h-screen">
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-[300px] p-6 text-center">
          <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
            <WifiOff className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              No Internet Connection
            </h2>
            <p className="text-gray-600 mb-6">
              Please check your internet connection and try again. Some features
              may be limited while offline.
            </p>
            <Button
              onClick={() => window.location.reload()}
              className="w-full"
              variant="default"
            >
              <RefreshCcw className="mr-2 h-4 w-4" />
              Retry Connection
            </Button>
          </div>
        </div>
      </main>
    );
  }

  if (isLoading) {
    return (
      <main className="space-y-2 bg-gray-50 min-h-screen">
        <Navbar />
        <div className="lg:pl-10">
          {/* Mobile Sidebar */}
          <div className="lg:hidden px-4 pt-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-80 max-h-screen overflow-y-auto space-y-6 p-4 pt-6"
              >
                <SheetHeader>
                  <SheetTitle>Property Filters</SheetTitle>
                </SheetHeader>
                <CategoryFilterSkeleton />
                <FiltersSkeleton />
              </SheetContent>
            </Sheet>
          </div>

          <div className="flex gap-8 pb-10">
            <aside className="w-80 hidden lg:block sticky top-6 self-start h-[calc(100vh-3rem)] overflow-y-auto pr-2 space-y-6">
              <CategoryFilterSkeleton />
              <FiltersSkeleton />
            </aside>

            <div className="flex-1 space-y-8">
              <div className="flex justify-end mb-4">
                <Button
                  variant="outline"
                  onClick={handleRefresh}
                  className="h-9"
                  disabled={isFetching}
                >
                  <RefreshCcw
                    className={`mr-2 h-4 w-4 ${
                      isFetching ? "animate-spin" : ""
                    }`}
                  />
                  {isFetching ? "Refreshing..." : "Refresh"}
                </Button>
              </div>
              <GridSkeleton />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="space-y-8 bg-gray-50 min-h-screen">
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-[300px] p-6 text-center">
          <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              {error instanceof Error && error.message.includes("Network error")
                ? "Network Error"
                : "Something Went Wrong"}
            </h2>
            <p className="text-gray-600 mb-6">
              {error instanceof Error && error.message.includes("Network error")
                ? "Please check your internet connection and try again."
                : error?.message ||
                  "We're having trouble loading the properties. Please try again."}
            </p>
            <div className="space-y-3">
              <Button
                onClick={() => window.location.reload()}
                className="w-full"
                variant="default"
              >
                <RefreshCcw className="mr-2 h-4 w-4" />
                Retry
              </Button>
              <Button
                onClick={() => {
                  setCurrentPage(1);
                  setSearchInput("");
                  setSelectedCategory("");
                  setSelectedAction("");
                  setSelectedCity("");
                }}
                className="w-full"
                variant="outline"
              >
                Reset Filters
              </Button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (false) {
    return (
      <main className="bg-gray-50 min-h-screen">
        <Navbar />
        <div className="lg:pl-0">
          {/* Mobile Sidebar */}
          <div className="lg:hidden px-2 sm:px-4 pt-0 sm:pt-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-[280px] sm:w-[320px] p-0 h-full flex flex-col"
              >
                <div className="p-4 border-b">
                  <SheetHeader>
                    <SheetTitle>Property Filters</SheetTitle>
                  </SheetHeader>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-0">
                  <CategoryFilter
                    selectedCategory={selectedCategory}
                    onSelect={handleCategorySelect}
                  />
                  <Separator className="my-1" />
                  <Filters
                    selectedAction={selectedAction}
                    setSelectedAction={setSelectedAction}
                    onSearch={handleFiltersSearch}
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="flex pb-6 sm:pb-10">
            <aside className="w-[280px] sm:w-[320px] hidden lg:block sticky top-20 max-h-[calc(100vh-5rem)] overflow-y-auto pr-2 pt-6">
              <Card className="space-y-4 p-4">
                <CategoryFilter
                  selectedCategory={selectedCategory}
                  onSelect={handleCategorySelect}
                />
                <Separator className="my-2" />
                <Filters
                  selectedAction={selectedAction}
                  setSelectedAction={setSelectedAction}
                  onSearch={handleFiltersSearch}
                />
              </Card>
            </aside>

            <div className="flex-1">
              {/* Search Input */}
              {/* <div className="px-2 sm:px-4 md:px-6 pt-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search properties..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent"
                />
              </div>
            </div> */}

              {!properties.length ? (
                <NoResults />
              ) : (
                <>
                  <div
                    className={`space-y-0 flex flex-col ${
                      isFetching ? "opacity-50 pointer-events-none" : ""
                    }`}
                  >
                    {!selectedCategory && advertisements.length > 0 && (
                      <div className="pt-2 sm:pt-4 px-2 sm:px-4 md:px-6 mb-2 sm:mb-4">
                        <div className="h-[150px] sm:h-[180px] md:h-[200px] rounded-lg sm:rounded-xl overflow-hidden">
                          <ImageCarousel
                            images={advertisements.map((img) => img.url)}
                          />
                        </div>
                      </div>
                    )}
                    <Grid items={properties} />
                  </div>

                  {/* Pagination */}
                  <div className="flex justify-end items-center gap-2 mt-4 sm:mt-6 px-2 sm:px-4">
                    <Button
                      variant="outline"
                      className="px-2 sm:px-3 py-1 h-auto text-sm"
                      disabled={!hasPrevPage || isFetching}
                      onClick={() => handlePageChange(currentPage - 1)}
                    >
                      Previous
                    </Button>

                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      const pageNum = i + 1;
                      return (
                        <Button
                          key={pageNum}
                          variant={
                            currentPage === pageNum ? "default" : "outline"
                          }
                          className="px-2 sm:px-3 py-1 h-auto text-sm"
                          disabled={isFetching}
                          onClick={() => handlePageChange(pageNum)}
                        >
                          {pageNum}
                        </Button>
                      );
                    })}

                    <Button
                      variant="outline"
                      className="px-2 sm:px-3 py-1 h-auto text-sm"
                      disabled={!hasNextPage || isFetching}
                      onClick={() => handlePageChange(currentPage + 1)}
                    >
                      Next
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="flex flex-col w-full">
      <Navbar />
      {/* Background Image */}
      <div
        className="flex flex-col items-center justify-center h-140 bg-black/70 bg-center w-full rounded-sm mt-1 bg-bla-50"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)),
          url('https://sobharealty.com/sites/default/files/styles/webp/public/2024-08/1440x726_7.jpg.webp?itok=QuoyGni-')`, // Put your image in the public/ folder
        }}
      >
        <h1 className="text-white text-4xl md:text-5xl font-bold text-center">
          Trust Property Management
        </h1>
        <h2 className="text-white font-medium mt-5">we handle the detail, you reap the benefit</h2>
      </div>

      {/* Black Overlay */}
      <div className="flex flex-col  -mt-20 w-full items-center justify-center mb-5 overflow-x-auto">
        <Card className="w-[90%] h-60 sm:h-40">
          <CardHeader>
            <CardTitle>Items filteration</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-y-4">
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelect={handleCategorySelect}
            />

            <Filters
              selectedAction={selectedAction}
              setSelectedAction={setSelectedAction}
              onSearch={handleFiltersSearch}
            />
          </CardContent>
        </Card>
      </div>
      {!properties.length ? (
        <NoResults />
      ) : (
        <>
          <div
            className={`space-y-0 flex flex-col ${
              isFetching ? "opacity-50 pointer-events-none" : ""
            }`}
          >
            <Grid items={properties} />
          </div>

          {/* Pagination */}
          <div className="flex justify-center mb-10 items-center gap-2 mt-4 sm:mt-6 px-2 sm:px-4">
            <Button
              variant="outline"
              className="px-2 sm:px-3 py-1 h-auto text-sm"
              disabled={!hasPrevPage || isFetching}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              Previous
            </Button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = i + 1;
              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  className="px-2 sm:px-3 py-1 h-auto text-sm"
                  disabled={isFetching}
                  onClick={() => handlePageChange(pageNum)}
                >
                  {pageNum}
                </Button>
              );
            })}

            <Button
              variant="outline"
              className="px-2 sm:px-3 py-1 h-auto text-sm"
              disabled={!hasNextPage || isFetching}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Next
            </Button>
          </div>
        </>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 items-start mt-10 justify-center">
        <div className="col-span-1 justify-center mt-20 ml-10">
          <h1 className="font-bold text-lg">
            WE’D LOVE TO Hear From You,contact us!
          </h1>
        </div>
        <div className="col-span-2 items-end justify-end ">
          <Contactform />
        </div>
      </div>
    </div>
  );
}
