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
} from "lucide-react";
import { useState } from "react";
import { useUserOrdersSummary } from "@/hooks/useOrder";
import { OrderSummary } from "@/types/order.type";
import { format } from "date-fns";
import { ScrollArea } from "@radix-ui/react-scroll-area";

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
    <Card className="w-full px-3 pt-0  h-screen overflow-y-scroll md:w-3/4 flex flex-col bg-white rounded-xl shadow-lg  border border-gray-100">
      {/* Header */}
      <CardContent className="p-4 mt-3 border-b bg-white sticky top-0 z-10 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <ClockIcon className="h-6 w-6 text-blue-600" />
                <span>History</span>
              </h2>
            </div>
          </div>
          <Button variant="outline" size="sm" className="gap-2 h-9">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>

        {/* Filters */}
        <div className="flex gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by ID or transaction..."
              className="pl-9 h-9 border-slate-200"
            />
          </div>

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
            onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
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
                          setSelectedStatus(status as TransactionStatus | "All")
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
  );
}

const OrderSummaryCard = ({
  item,
}: {
  item: OrderSummary;
  status: TransactionStatus;
}) => {
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  return (
    <Card className="relative rounded-xl p-2 px-1 flex flex-row justify-between items-center">
      <CardContent className="space-y-2">
        <div className="flex items-center justify-center gap-3">
          <div className="flex items-center gap-3">
            <div className=" w-2 h-2 rounded-full bg-green-500" />
            <CreditCard className="h-4 w-4 text-green-600" />
          </div>
          <div className="space-y-1">
            <div className="text-sm font-semibold text-gray-900">
              #{item._id}
            </div>
            <div className="text-xs text-gray-500 font-mono">
              TXN-{item.transactionId}
            </div>
          </div>
        </div>
        <Button
          variant="outline"
          className="inline-flex items-center text-xs px-1 rounded-full "
        >
          <CheckCircle className="h-4 w-4 mr-1" />
          {item.status.toUpperCase()}
        </Button>

        <span className="text-xs text-gray-600 mt-2 flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          Created: {format(new Date(item.createdAt), "MMM d, yyyy • hh:mm a")}
        </span>
      </CardContent>
      <CardContent className="space-y-3">
        <div className="flex items-start justify-end gap-3">
          <div>
            <div className="text-lg font-bold text-gray-900">
              {formatCurrency(item.total)}
            </div>
            <div className="text-xs text-gray-600 font-medium space-y-0.5">
              <p>Subtotal: {formatCurrency(item.subtotal)}</p>
              <p>Tax: {formatCurrency(item.tax)}</p>
            </div>
          </div>
          <button className="ml-4 text-gray-400 hover:text-gray-600">
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-600 mt-1">
          <Banknote className="h-4 w-4 text-gray-400 mr-1" />
          {item.bankDetail.name}
        </div>
        <span className="text-xs text-gray-600 mt-2 flex items-center gap-1">
          <CheckCircle className="w-3.5 h-3.5 text-green-500" />
          Verified: {format(new Date(item.verifiedAt), "MMM d, yyyy • hh:mm a")}
        </span>
      </CardContent>
    </Card>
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
