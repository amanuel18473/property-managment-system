"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownWideNarrow,
  ArrowUpWideNarrow,
  Download,
  Search,
  Filter,
  XCircle,
  ChevronDown,
  ChevronUp,
  MoreVertical,
  Receipt,
  Shield,
  Banknote,
  CheckCircle,
  CreditCard,
  Clock,
  ClockIcon,
  XIcon,
  PackageIcon,
  DollarSignIcon,
  ImageIcon,
  CalendarIcon,
  TruckIcon,
} from "lucide-react";
import { use, useEffect, useState } from "react";
import { useOrderById, useUserOrdersSummary } from "@/hooks/useOrder";
import { OrderItem, OrderSummary } from "@/types/order.type";
import { format } from "date-fns";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@radix-ui/react-dialog";
import { DialogHeader } from "@/components/ui/dialog";
import ImageWithFallback from "@/components/shared/image-with-fallback";

export type TransactionStatus =
  | "Approved"
  | "Pending"
  | "Rejected"
  | "Completed"
  | "Cancelled";

const statusConfig = {
  Completed: {
    color: "text-green-600 border-green-200 bg-green-50",
    icon: <Shield className="h-4 w-4 text-green-600" />,
    dot: "bg-green-500",
  },
  Approved: {
    color: "text-blue-600 border-blue-200 bg-blue-50",
    icon: <Shield className="h-4 w-4 text-blue-600" />,
    dot: "bg-blue-500",
  },
  Pending: {
    color: "text-amber-600 border-amber-200 bg-amber-50",
    icon: <Shield className="h-4 w-4 text-amber-600" />,
    dot: "bg-amber-500",
  },
  Rejected: {
    color: "text-red-600 border-red-200 bg-red-50",
    icon: <Shield className="h-4 w-4 text-red-600" />,
    dot: "bg-red-500",
  },
  Cancelled: {
    color: "text-gray-600 border-gray-200 bg-gray-50",
    icon: <Shield className="h-4 w-4 text-gray-600" />,
    dot: "bg-gray-400",
  },
};

export default function TransactionHistory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [selectedStatus, setSelectedStatus] = useState<
    TransactionStatus | "All"
  >("All");
  const [showFilters, setShowFilters] = useState(false);

  const { data: orderResponse, isLoading, isError } = useUserOrdersSummary();

  const filteredData =
    orderResponse?.data?.filter((item) => {
      const matchesSearch =
        item._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.transactionId.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        selectedStatus === "All" || item.status === selectedStatus;
      return matchesSearch && matchesStatus;
    }) || [];

  const sortedData = [...filteredData].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return sortOrder === "desc" ? dateB - dateA : dateA - dateB;
  });

  if (isLoading) return <LoadingSkeleton />;
  if (isError) return <ErrorState />;
  if (!orderResponse?.data?.length) return <EmptyState />;

  return (
    <>
      <Card className="w-full px-3 pt-0  h-screen overflow-y-scroll md:w-3/4 flex flex-col bg-white rounded-xl shadow-lg  border border-gray-100">
        {/* Header */}
        <CardContent className="p-4 mt-3 border-b bg-white sticky top-0 z-10 space-y-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <ClockIcon className="h-5 w-5 text-blue-600" />
              <span>History</span>
            </h2>
          </div>

          {/* Filters */}
          <div className="flex gap-3 justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by ID or transaction..."
                className="pl-9 h-9 border-slate-200"
              />
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="gap-2 h-9"
              >
                <Filter className="h-4 w-4" />
                Filter
                {showFilters ? (
                  <ChevronUp className="h-3 w-3" />
                ) : (
                  <ChevronDown className="h-3 w-3" />
                )}
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                }
                className="gap-2 h-9"
              >
                {sortOrder === "desc" ? (
                  <ArrowDownWideNarrow className="h-4 w-4" />
                ) : (
                  <ArrowUpWideNarrow className="h-4 w-4" />
                )}
                Date
              </Button>
            </div>
          </div>
          {/* Filter Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <Card className="border-slate-200 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex flex-wrap gap-2">
                      <span className="text-sm font-medium text-slate-700 py-1.5">
                        Status:
                      </span>
                      {[
                        "All",
                        "Approved",
                        "Pending",
                        "Rejected",
                        "Completed",
                        "Cancelled",
                      ].map((status) => (
                        <Button
                          key={status}
                          variant={
                            selectedStatus === status ? "default" : "outline"
                          }
                          size="sm"
                          onClick={() =>
                            setSelectedStatus(
                              status as TransactionStatus | "All"
                            )
                          }
                          className="h-8 text-xs"
                        >
                          {status}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>

        {/* Transaction List */}
        <ScrollArea className="h-[calc(100vh-200px)] px-4 py-2">
          <div className="space-y-3">
            <AnimatePresence>
              {sortedData.map((item) => (
                <OrderSummaryCard
                  key={item._id}
                  item={item}
                  status={item.status as TransactionStatus}
                />
              ))}
            </AnimatePresence>
          </div>
        </ScrollArea>
      </Card>
    </>
  );
}

const OrderSummaryCard = ({
  item,
}: {
  item: OrderSummary;
  status: TransactionStatus;
}) => {
  const [openModal, setOpenModal] = useState(false);
  const [enabledFetch, setEnabledFetch] = useState(false);
  const {
    data: orderSummaryDetail,
    isLoading: isLoadingOrderDetail,
    isError: isErrorOrderDetail,
  } = useOrderById(item._id, enabledFetch);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  const getOrderDetailSummary = () => {
    setEnabledFetch(true);
    setOpenModal(true);
  };

  return (
    <>
      <Card className="relative rounded-xl m-0 py-2 px-0 flex flex-row justify-between items-center">
        <div className="flex items-start justify-start gap-3 px-2.5 py-2">
          <div className="p-2.5 rounded-full text-center bg-rose-50">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div className="flex flex-col gap-1.5 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-green-600" />
              <span className="font-semibold bg-gray-100 px-2 py-0.5 rounded text-gray-700">
                #TXN-12345
              </span>
            </div>

            <Badge variant="outline" className="text-green-600 w-fit">
              COMPLETED
            </Badge>

            <div className="flex items-center gap-1">
              <Banknote className="w-3.5 h-3.5 text-gray-400" />
              <span>Chase Bank</span>
            </div>

            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              <span>Created: Jun 1, 2025 • 10:30 AM</span>
            </div>
          </div>
        </div>
        <div className="space-y-3 px-2.5 py-2">
          <div className="flex items-start justify-end gap-3">
            <div>
              <div className="text-lg font-bold text-gray-900">
                {formatCurrency(3650)}
              </div>
              <div className="text-xs text-gray-600 font-medium space-y-0.5">
                <p>Subtotal: {formatCurrency(3500)}</p>
                <p>Tax: {formatCurrency(150)}</p>
              </div>
            </div>
            <button className="ml-4 text-gray-400 hover:text-gray-600">
              <MoreVertical
                className="h-5 w-5"
                onClick={() => getOrderDetailSummary()}
              />
            </button>
          </div>

          <span className="text-xs text-gray-600 mt-2 flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-green-500" />
            Verified: Jun 1, 2025 • 10:35 AM
          </span>
        </div>
      </Card>

      {orderSummaryDetail?.data && (
        <OrderDetailModal
          open={openModal}
          onClose={() => setOpenModal(false)}
          orderItems={orderSummaryDetail.data}
        />
      )}
    </>
  );
};

export const OrderDetailModal = ({
  open,
  onClose,
  orderItems,
}: {
  open: boolean;
  onClose: () => void;
  orderItems: any[];
}) => {
  // Calculate totals
  const totalQuantity = orderItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const grandTotal = orderItems.reduce((sum, item) => sum + item.totalPrice, 0);
  const totalItems = orderItems.length;

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  const format = (date: string | Date, formatStr?: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-2xl shadow-2xl max-w-md sm:max-w-lg w-full  mx-auto max-h-[95vh] overflow-hidden flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white px-4 py-4 relative ">
            <div className="absolute inset-0 bg-black opacity-10"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-600 rounded-xl shadow-lg">
                    <PackageIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold mb-0">Order Details</h2>
                    <p className="text-xs text-slate-300 opacity-90">
                      Transaction #TXN-12345
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-xl transition-all duration-200 group"
                >
                  <XIcon className="w-5 h-5 group-hover:rotate-90 transition-transform duration-200" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto bg-slate-50 min-h-0">
            <div className="p-4 space-y-3">
              {orderItems.map((item, index) => (
                <Card
                  key={item._id}
                  className="border-0 shadow-sm hover:shadow-md transition-all duration-200 bg-white rounded-xl overflow-hidden"
                >
                  <CardContent className="p-3">
                    <div className="flex gap-3">
                      <div className="relative flex-shrink-0">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center shadow-inner">
                          {item.machinery.imageUrls[0]?.url ? (
                            <ImageWithFallback
                              src={item.machinery.imageUrls[0]?.url}
                              alt="Machinery Image"
                              height={140}
                              width={140}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <ImageIcon className="w-6 h-6 text-slate-400" />
                          )}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1 min-w-0 mr-2">
                            <h3 className="font-semibold text-slate-900 text-sm leading-tight mb-1 line-clamp-1">
                              {item.machinery.name}
                            </h3>
                            <Badge
                              variant="outline"
                              className="text-xs bg-emerald-50 text-emerald-700 border-emerald-200 px-2 py-0.5"
                            >
                              {item.machinery.availabilityType}
                            </Badge>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="text-base font-bold text-slate-900">
                              {formatCurrency(item.totalPrice)}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-1 text-slate-600">
                              <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                              <span>
                                Qty:{" "}
                                <span className="font-medium text-slate-900">
                                  {item.quantity}
                                </span>
                              </span>
                            </div>
                            <div className="flex items-center gap-1 text-slate-600">
                              <DollarSignIcon className="w-3 h-3" />
                              <span>{formatCurrency(item.unitPrice)} each</span>
                            </div>
                          </div>

                          <div className="bg-slate-50 rounded-lg p-2 border border-slate-100">
                            <div className="flex items-center justify-between text-xs">
                              <div className="flex items-center gap-1 text-slate-600">
                                <CalendarIcon className="w-3 h-3" />
                                <span>Duration</span>
                              </div>
                              <div className="font-medium text-slate-700 text-right">
                                <div>
                                  {format(
                                    new Date(item.startDate),
                                    "MMM d, yyyy"
                                  )}
                                </div>
                                <div className="text-slate-400 text-center">
                                  to
                                </div>
                                <div>
                                  {format(
                                    new Date(item.endDate),
                                    "MMM d, yyyy"
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="border-t bg-white px-4 py-4 shadow-lg">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div className="text-slate-600 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span>
                    {totalItems} items • {totalQuantity} units
                  </span>
                </div>
                <div className="font-medium text-slate-900">Order Complete</div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-left">
                  <div className="text-xs text-slate-500 mb-0.5">
                    Grand Total
                  </div>
                  <div className="text-xl font-bold text-slate-900">
                    {formatCurrency(grandTotal)}
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-medium rounded-xl hover:from-slate-800 hover:to-slate-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const LoadingSkeleton = () => (
  <div className="w-full px-3 pt-0  h-screen overflow-y-scroll md:w-3/4 flex flex-col bg-white rounded-xl shadow-lg  border border-gray-100">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Skeleton className="h-6 w-6" />
        <div className="space-y-2">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
      <Skeleton className="h-9 w-20" />
    </div>

    <div className="flex gap-3">
      <Skeleton className="h-9 w-64" />
      <Skeleton className="h-9 w-20" />
      <Skeleton className="h-9 w-20" />
    </div>

    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <Card key={i} className="border-slate-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <Skeleton className="w-2 h-2 rounded-full" />
                <Skeleton className="h-4 w-4" />
                <div className="space-y-1">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-32" />
                </div>
                <div className="hidden sm:flex gap-2">
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </div>
              <div className="hidden md:block">
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right space-y-1">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-3 w-20" />
                </div>
                <Skeleton className="h-8 w-8 rounded" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
);

const EmptyState = () => (
  <div className="text-center py-16">
    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <Receipt className="h-8 w-8 text-slate-400" />
    </div>
    <h3 className="text-lg font-medium text-slate-900 mb-2">
      No transactions found
    </h3>
    <p className="text-slate-500 max-w-sm mx-auto">
      Your transaction history will appear here once you start making orders.
    </p>
  </div>
);

const ErrorState = () => (
  <div className="text-center py-16">
    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <XCircle className="h-8 w-8 text-red-500" />
    </div>
    <h3 className="text-lg font-medium text-slate-900 mb-2">
      Failed to load transactions
    </h3>
    <p className="text-slate-500 mb-4">
      There was an error loading your transaction history.
    </p>
    <Button variant="outline" size="sm">
      Try again
    </Button>
  </div>
);
