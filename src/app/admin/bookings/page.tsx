"use client";
import { useState, useMemo, Suspense } from "react";
import { useDebounce } from "use-debounce";

import {
  useGetBookings,
  useGetBookingById,
  useApproveBooking,
  useCancelBooking,
} from "@/hooks/bookings/useBookings";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Filter, RefreshCcw, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "approved":
    case "confirmed":
      return "bg-green-500/10 text-green-700 hover:bg-green-500/20";
    case "cancelled":
      return "bg-red-500/10 text-red-700 hover:bg-red-500/20";
    case "pending":
      return "bg-yellow-500/10 text-yellow-700 hover:bg-yellow-500/20";
    default:
      return "bg-gray-500/10 text-gray-700 hover:bg-gray-500/20";
  }
};

const capitalizeFirstLetter = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

function BookingPageContent() {
  const { data, isLoading, error, refetch, isFetching } = useGetBookings();
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(
    null
  );
  const { data: selectedBooking } = useGetBookingById(selectedBookingId || "");
  const approveBooking = useApproveBooking();
  const cancelBooking = useCancelBooking();
  const [showCancelDialog, setShowCancelDialog] = useState(false);

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [propertyStatusFilter, setPropertyStatusFilter] = useState<
    string | null
  >(null);
  const [showFilters, setShowFilters] = useState(false);
  const [debouncedSearch] = useDebounce(searchQuery, 500);

  const statuses = useMemo(
    () => ["pending", "approved", "confirmed", "cancelled"],
    []
  );
  const propertyStatuses = useMemo(() => ["Rent", "Sell"], []);

  const handleApprove = async () => {
    if (selectedBookingId) {
      await approveBooking.mutateAsync(selectedBookingId);
      setSelectedBookingId(null);
    }
  };

  const handleCancel = async () => {
    if (selectedBookingId) {
      await cancelBooking.mutateAsync(selectedBookingId);
      setShowCancelDialog(false);
      setSelectedBookingId(null);
    }
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setStatusFilter(null);
    setPropertyStatusFilter(null);
  };

  const activeFiltersCount = [
    searchQuery,
    statusFilter,
    propertyStatusFilter,
  ].filter(Boolean).length;

  const filteredBookings = useMemo(() => {
    if (!data?.bookings) return [];

    return data.bookings
      .filter((booking) => {
        const matchesSearch = debouncedSearch
          ? (booking.property?.name || "")
              .toLowerCase()
              .includes(debouncedSearch.toLowerCase()) ||
            booking.user.email
              .toLowerCase()
              .includes(debouncedSearch.toLowerCase())
          : true;

        const matchesStatus = statusFilter
          ? booking.status.toLowerCase() === statusFilter.toLowerCase()
          : true;

        const matchesPropertyStatus = propertyStatusFilter
          ? booking.propertyStatus === propertyStatusFilter
          : true;

        return matchesSearch && matchesStatus && matchesPropertyStatus;
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }, [data?.bookings, debouncedSearch, statusFilter, propertyStatusFilter]);

  const pendingBookingsCount = useMemo(() => {
    return filteredBookings.filter(
      (booking) => booking.status.toLowerCase() === "pending"
    ).length;
  }, [filteredBookings]);

  if (error) {
    return (
      <div className="p-6">
        <div className="text-destructive">Error loading bookings</div>
      </div>
    );
  }

  return (
    <Card className="min-h-[calc(100vh-5rem)]">
      <CardHeader>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-2xl font-bold">Bookings</CardTitle>
            {!isLoading && (
              <p className="text-muted-foreground text-sm">
                {filteredBookings.length} total bookings •{" "}
                {pendingBookingsCount} pending
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            <Popover open={showFilters} onOpenChange={setShowFilters}>
              <PopoverTrigger asChild>
                <Button variant="outline" className="h-9 px-3">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <Badge
                      className="ml-2 bg-primary text-primary-foreground"
                      variant="secondary"
                    >
                      {activeFiltersCount}
                    </Badge>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[280px] p-0" align="end">
                <div className="p-4 border-b">
                  <h4 className="font-medium">Filter Bookings</h4>
                  <p className="text-sm text-muted-foreground">
                    Narrow down results with these filters
                  </p>
                </div>
                <div className="p-4 space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Status</label>
                    <Select
                      value={statusFilter || "all"}
                      onValueChange={(value) =>
                        setStatusFilter(value === "all" ? null : value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        {statuses.map((status) => (
                          <SelectItem key={status} value={status}>
                            {capitalizeFirstLetter(status)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Property Type</label>
                    <Select
                      value={propertyStatusFilter || "all"}
                      onValueChange={(value) =>
                        setPropertyStatusFilter(value === "all" ? null : value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        {propertyStatuses.map((status) => (
                          <SelectItem key={status} value={status}>
                            {status}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <Button
              variant="outline"
              onClick={() => refetch()}
              className="h-9"
              disabled={isFetching}
            >
              <RefreshCcw
                className={`mr-2 h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
              />
              {isFetching ? "Refreshing..." : "Refresh"}
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search bookings... by property name or user email"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8"
                disabled={isFetching}
              />
              {isFetching && (
                <div className="absolute right-2 top-2.5">
                  <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full" />
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <Select
                value={statusFilter || "all"}
                onValueChange={(value) =>
                  setStatusFilter(value === "all" ? null : value)
                }
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  {statuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {capitalizeFirstLetter(status)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={propertyStatusFilter || "all"}
                onValueChange={(value) =>
                  setPropertyStatusFilter(value === "all" ? null : value)
                }
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All types</SelectItem>
                  {propertyStatuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {(searchQuery || statusFilter || propertyStatusFilter) && (
                <Button variant="outline" onClick={clearAllFilters} size="icon">
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Property</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Dates</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell>
                        <Skeleton className="h-4 w-[200px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[150px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[100px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[100px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[150px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[100px]" />
                      </TableCell>
                    </TableRow>
                  ))
                ) : filteredBookings.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8">
                      <div className="text-muted-foreground">
                        {activeFiltersCount > 0
                          ? "No bookings match your filters"
                          : "No bookings found"}
                      </div>
                      {activeFiltersCount > 0 && (
                        <Button
                          variant="link"
                          onClick={clearAllFilters}
                          className="mt-2"
                        >
                          Clear all filters
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredBookings.map((booking) => (
                    <TableRow
                      key={booking._id}
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => setSelectedBookingId(booking._id)}
                    >
                      <TableCell>
                        <div>
                          <div className="font-medium">
                            {booking.property?.name || "No property name"}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {booking.property?.category?.name || "No category"}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{booking.user?.email || "No email"}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(booking.status || "")}>
                          {capitalizeFirstLetter(booking.status || "")}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            booking.paymentStatus === "paid"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {capitalizeFirstLetter(booking.paymentStatus || "")}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {booking.startDate && booking.endDate ? (
                          <div className="text-sm">
                            <div>
                              From:{" "}
                              {format(
                                new Date(booking.startDate),
                                "MMM d, yyyy"
                              )}
                            </div>
                            <div>
                              To:{" "}
                              {format(new Date(booking.endDate), "MMM d, yyyy")}
                            </div>
                            {booking.totalDays && (
                              <div className="text-xs text-muted-foreground">
                                {booking.totalDays} days
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="text-muted-foreground">N/A</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {booking.createdAt
                          ? format(new Date(booking.createdAt), "MMM d, yyyy")
                          : "N/A"}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>

      <Dialog
        open={!!selectedBookingId}
        onOpenChange={() => setSelectedBookingId(null)}
      >
        <DialogContent className="max-w-4xl w-[90vw]">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">
              Booking Details
            </DialogTitle>
          </DialogHeader>

          {selectedBooking?.booking && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">
                      Property Information
                    </h3>
                    <div className="space-y-2 bg-muted/50 p-4 rounded-lg">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Name:</span>
                        <span className="font-medium">
                          {selectedBooking.booking.property?.name || "No property name"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Category:</span>
                        <span className="font-medium">
                          {selectedBooking.booking.property?.category?.name || "No category"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Price:</span>
                        <span className="font-medium">
                          ${selectedBooking.booking.property?.price?.toLocaleString() || "N/A"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Agent:</span>
                        <span className="font-medium">
                          {selectedBooking.booking.property?.agent?.fullName || "N/A"}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Status:</span>
                        <Badge variant="outline">
                          {selectedBooking.booking.property?.status || "N/A"}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">
                      User Information
                    </h3>
                    <div className="space-y-2 bg-muted/50 p-4 rounded-lg">
                      <div className="flex flex-col gap-1">
                        <span className="text-muted-foreground">
                          Full Name:
                        </span>
                        <span className="font-medium break-all">
                          {selectedBooking.booking.user?.fullName || "N/A"}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-muted-foreground">Email:</span>
                        <span className="font-medium break-all">
                          {selectedBooking.booking.user?.email || "N/A"}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-muted-foreground">
                          Phone Number:
                        </span>
                        <span className="font-medium break-all">
                          {selectedBooking.booking.user?.phoneNumber || "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">
                      Booking Information
                    </h3>
                    <div className="space-y-2 bg-muted/50 p-4 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Type:</span>
                        <Badge variant="outline">
                          {selectedBooking.booking.propertyStatus}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Category Type:
                        </span>
                        <span className="font-medium">
                          {selectedBooking.booking.categoryType}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Status:</span>
                        <Badge
                          className={getStatusColor(
                            selectedBooking.booking.status
                          )}
                        >
                          {capitalizeFirstLetter(
                            selectedBooking.booking.status
                          )}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">
                          Payment Status:
                        </span>
                        <Badge
                          variant={
                            selectedBooking.booking.paymentStatus === "paid"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {capitalizeFirstLetter(
                            selectedBooking.booking.paymentStatus
                          )}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">
                      Dates
                    </h3>
                    <div className="space-y-2 bg-muted/50 p-4 rounded-lg">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Created:</span>
                        <span className="font-medium">
                          {format(
                            new Date(selectedBooking.booking.createdAt),
                            "PPpp"
                          )}
                        </span>
                      </div>
                      {selectedBooking.booking.startDate &&
                        selectedBooking.booking.endDate && (
                          <>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">
                                Start Date:
                              </span>
                              <span className="font-medium">
                                {format(
                                  new Date(selectedBooking.booking.startDate),
                                  "PPpp"
                                )}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">
                                End Date:
                              </span>
                              <span className="font-medium">
                                {format(
                                  new Date(selectedBooking.booking.endDate),
                                  "PPpp"
                                )}
                              </span>
                            </div>
                            {selectedBooking.booking.totalDays && (
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  Total Days:
                                </span>
                                <span className="font-medium">
                                  {selectedBooking.booking.totalDays} days
                                </span>
                              </div>
                            )}
                            {selectedBooking.booking.totalPrice && (
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  Total Price:
                                </span>
                                <span className="font-medium">
                                  ${selectedBooking.booking.totalPrice.toLocaleString()}
                                </span>
                              </div>
                            )}
                          </>
                        )}
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="my-6" />
              <DialogFooter className="flex flex-col sm:flex-row gap-4 pt-4">
                {selectedBooking.booking.status === "pending" && (
                  <>
                    <Button
                      variant="outline"
                      onClick={() => setShowCancelDialog(true)}
                      disabled={cancelBooking.isPending}
                      className="w-full sm:w-auto bg-red-500/10 text-red-700 hover:bg-red-500/20 hover:text-red-700 border-red-500/20"
                    >
                      {cancelBooking.isPending ? (
                        <div className="flex items-center gap-2">
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-red-700 border-t-transparent" />
                          Cancelling...
                        </div>
                      ) : (
                        "Cancel Booking"
                      )}
                    </Button>
                    <Button
                      onClick={handleApprove}
                      disabled={approveBooking.isPending}
                      className="w-full sm:w-auto bg-green-500/10 text-green-700 hover:bg-green-500/20 hover:text-green-700 border-green-500/20"
                    >
                      {approveBooking.isPending ? (
                        <div className="flex items-center gap-2">
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-green-700 border-t-transparent" />
                          Approving...
                        </div>
                      ) : (
                        "Approve Booking"
                      )}
                    </Button>
                  </>
                )}
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Booking</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel this booking? This action cannot
              be undone and will notify the user.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep Booking</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleCancel}
              className="bg-red-500 text-white hover:bg-red-600"
            >
              Cancel Booking
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <Card className="min-h-[calc(100vh-5rem)]">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Property</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Payment</TableHead>
                      <TableHead>Dates</TableHead>
                      <TableHead>Created</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell>
                          <Skeleton className="h-4 w-[200px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[150px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[100px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[100px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[100px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[150px]" />
                        </TableCell>
                        <TableCell>
                          <Skeleton className="h-4 w-[100px]" />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </CardContent>
        </Card>
      }
    >
      <BookingPageContent />
    </Suspense>
  );
}
