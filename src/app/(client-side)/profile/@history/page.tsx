"use client";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion"; // Animation library
import {
  ArrowDownWideNarrow,
  ArrowUpWideNarrow,
  Calendar,
  Download,
  FileText,
  Search,
  Truck,
  Package,
  Filter,
  CheckCircle,
  Clock as ClockIcon,
  XCircle as XCircleIcon,
} from "lucide-react"; // Lucide Icons
import { useState } from "react";

export type TransactionStatus = "Approved" | "Pending" | "Rejected";

export interface MachineryTransaction {
  transactionDate: string;
  transactionId: string;
  image?: string;
  itemCode: string;
  itemName: string;
  itemQuantity: number;
  usedFor: "Rent" | "Sale" | string;
  status: TransactionStatus;
}

export const demoMachineryTransactions: MachineryTransaction[] = [
  {
    transactionDate: "2025-01-21",
    transactionId: "FT1234567",
    itemCode: "TMCM101",
    itemName: "Excavator CAT 250 HP",
    itemQuantity: 2,
    usedFor: "Rent",
    status: "Approved",
  },
  {
    transactionDate: "2025-01-15",
    transactionId: "FT1234568",
    itemCode: "TMCM102",
    itemName: "Bulldozer Komatsu D85",
    itemQuantity: 1,
    usedFor: "Rent",
    status: "Pending",
  },
  {
    transactionDate: "2025-01-10",
    transactionId: "FT1234569",
    itemCode: "TMCM103",
    itemName: "Wheel Loader CAT 966H",
    itemQuantity: 3,
    usedFor: "Rent",
    status: "Rejected",
  },
  {
    transactionDate: "2025-01-05",
    transactionId: "FT1234570",
    itemCode: "TMCM104",
    itemName: "Backhoe Loader JCB 3CX",
    itemQuantity: 2,
    usedFor: "Rent",
    status: "Approved",
  },
  {
    transactionDate: "2024-12-28",
    transactionId: "FT1234571",
    itemCode: "TMCM105",
    itemName: "Motor Grader CAT 140G",
    itemQuantity: 1,
    usedFor: "Rent",
    status: "Pending",
  },
];

const getStatusStyle = (status: TransactionStatus) => {
  switch (status) {
    case "Approved":
      return {
        badge: "bg-green-100 text-green-700 border border-green-300",
        icon: <CheckCircle className="h-5 w-5 text-green-600" />,
      };
    case "Pending":
      return {
        badge: "bg-amber-100 text-amber-700 border border-amber-300",
        icon: <ClockIcon className="h-5 w-5 text-amber-600" />,
      };
    case "Rejected":
      return {
        badge: "bg-red-100 text-red-700 border border-red-300",
        icon: <XCircleIcon className="h-5 w-5 text-red-600" />,
      };
    default:
      return {
        badge: "bg-gray-100 text-gray-700 border border-gray-300",
        icon: <FileText className="h-5 w-5 text-gray-600" />,
      };
  }
};

export default function TransactionHistoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [selectedStatus, setSelectedStatus] = useState<
    TransactionStatus | "All"
  >("All");
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const filteredTransactions = demoMachineryTransactions
    .filter((item) => {
      const matchesSearch =
        item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.itemCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.transactionId.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        selectedStatus === "All" || item.status === selectedStatus;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const dateA = new Date(a.transactionDate);
      const dateB = new Date(b.transactionDate);
      return sortOrder === "asc"
        ? dateA.getTime() - dateB.getTime()
        : dateB.getTime() - dateA.getTime();
    });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const toggleCardExpansion = (id: string) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <Card className="w-full px-3 pt-0 h-screen overflow-y-scroll md:w-3/4 flex flex-col bg-white rounded-xl shadow-lg border border-gray-100">
      {/* Header */}
      <div className="space-y-3 p-4 mt-3 border-b bg-white sticky top-0 z-10">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <ClockIcon className="h-6 w-6 text-blue-600" />
          <span>History</span>
        </h2>

        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by item name, code, or transaction ID..."
              className="pl-10 pr-10 py-2 text-sm bg-gray-50 border-gray-200 focus:bg-white focus:ring-2 focus:ring-blue-300"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              className={`flex items-center gap-1 px-3 py-2 ${
                selectedStatus !== "All" ? "border-blue-500 text-blue-600" : ""
              }`}
            >
              <Filter className="h-4 w-4" />
              <span className="capitalize">
                {selectedStatus === "All" ? "All Status" : selectedStatus}
              </span>
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              className="flex items-center gap-1 px-3 py-2"
            >
              <Calendar className="h-4 w-4" />
              {sortOrder === "asc" ? (
                <ArrowUpWideNarrow className="h-4 w-4" />
              ) : (
                <ArrowDownWideNarrow className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">Sort by Date</span>
            </Button>
          </div>
        </div>

        {/* Status Filter Pills */}
        <AnimatePresence>
          {showFilterMenu && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap gap-2 mt-2"
            >
              {["All", "Approved", "Pending", "Rejected"].map((status) => (
                <Button
                  key={status}
                  variant={selectedStatus === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    setSelectedStatus(status as TransactionStatus | "All");
                    setShowFilterMenu(false);
                  }}
                  className={`capitalize ${
                    selectedStatus === status ? "bg-blue-500 text-white" : ""
                  }`}
                >
                  {status}
                </Button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Transaction Cards */}
      <ScrollArea className="flex-1 p-4 h-[calc(100vh-280px)]">
        <div className="space-y-6 max-w-7xl mx-auto">
          {filteredTransactions.length === 0 ? (
            <div className="text-center py-16 bg-gray-50 rounded-xl">
              <FileText className="h-12 w-12 mx-auto text-gray-400 mb-3" />
              <h3 className="text-xl font-semibold text-gray-700">
                No transactions found
              </h3>
              <p className="text-gray-500 mt-2">
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : (
            <AnimatePresence>
              <div className="grid grid-cols-1 gap-5">
                {filteredTransactions.map((item, index) => {
                  const statusInfo = getStatusStyle(item.status);
                  const isExpanded = expandedCard === item.transactionId;

                  return (
                    <motion.div
                      key={item.transactionId}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      onClick={() => toggleCardExpansion(item.transactionId)}
                      className="cursor-pointer"
                    >
                      <Card
                        className={`overflow-hidden transition-all duration-300 ${
                          isExpanded
                            ? "ring-2 ring-blue-300"
                            : "hover:shadow-md hover:border-blue-200"
                        }`}
                      >
                        <div className="flex flex-col">
                          <div className="flex flex-col md:flex-row md:items-center gap-4 p-5">
                            <div className="relative w-full md:w-40 h-32 overflow-hidden rounded-xl flex-shrink-0">
                              <ImageWithFallback
                                src={item.image || "/placeholder.svg"}
                                alt={item.itemName}
                                fill
                                className="object-cover"
                              />
                            </div>

                            <div className="flex flex-col flex-1 space-y-3">
                              <div className="flex justify-between items-start gap-3 flex-wrap">
                                <div>
                                  <h3 className="text-xl font-semibold text-gray-800">
                                    {item.itemName}
                                  </h3>
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className="text-gray-500 text-sm">
                                      {item.transactionId}
                                    </span>
                                    <span className="h-1 w-1 rounded-full bg-gray-300"></span>
                                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                                      <Calendar className="h-3.5 w-3.5" />
                                      {formatDate(item.transactionDate)}
                                    </div>
                                  </div>
                                </div>

                                <span
                                  className={clsx(
                                    "px-3 py-1.5 text-sm font-medium rounded-full flex items-center gap-2",
                                    statusInfo.badge
                                  )}
                                >
                                  {statusInfo.icon}
                                  {item.status}
                                </span>
                              </div>

                              <div className="flex flex-wrap gap-3">
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg">
                                  <FileText className="h-4 w-4 text-gray-500" />
                                  <span className="text-sm text-gray-700">
                                    {item.itemCode}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg">
                                  <Package className="h-4 w-4 text-gray-500" />
                                  <span className="text-sm text-gray-700">
                                    Qty: {item.itemQuantity}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg">
                                  <Truck className="h-4 w-4 text-gray-500" />
                                  <span className="text-sm text-gray-700">
                                    {item.usedFor}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Expandable Details */}
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="border-t border-gray-100 bg-gray-50 p-5"
                              >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div>
                                    <h4 className="font-medium text-gray-700 mb-3">
                                      Transaction Details
                                    </h4>
                                    <div className="space-y-2">
                                      <div className="flex justify-between">
                                        <span className="text-gray-500">
                                          Transaction ID:
                                        </span>
                                        <span className="font-medium">
                                          {item.transactionId}
                                        </span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-500">
                                          Date:
                                        </span>
                                        <span className="font-medium">
                                          {formatDate(item.transactionDate)}
                                        </span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-500">
                                          Status:
                                        </span>
                                        <span
                                          className={`font-medium ${
                                            item.status === "Approved"
                                              ? "text-green-600"
                                              : item.status === "Pending"
                                              ? "text-amber-600"
                                              : "text-red-600"
                                          }`}
                                        >
                                          {item.status}
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  <div>
                                    <h4 className="font-medium text-gray-700 mb-3">
                                      Item Information
                                    </h4>
                                    <div className="space-y-2">
                                      <div className="flex justify-between">
                                        <span className="text-gray-500">
                                          Item Name:
                                        </span>
                                        <span className="font-medium">
                                          {item.itemName}
                                        </span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-500">
                                          Item Code:
                                        </span>
                                        <span className="font-medium">
                                          {item.itemCode}
                                        </span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-500">
                                          Quantity:
                                        </span>
                                        <span className="font-medium">
                                          {item.itemQuantity}
                                        </span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-500">
                                          Used For:
                                        </span>
                                        <span className="font-medium">
                                          {item.usedFor}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div className="mt-4 flex justify-end">
                                  <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
                                    <Download className="h-4 w-4" />
                                    Download Invoice
                                  </Button>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </AnimatePresence>
          )}

          {filteredTransactions.length > 0 && (
            <div className="text-center text-sm text-gray-500 py-4">
              Showing {filteredTransactions.length} of{" "}
              {demoMachineryTransactions.length} transactions
            </div>
          )}
        </div>
      </ScrollArea>
    </Card>
  );
}
