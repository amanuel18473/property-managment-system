"use client";
import dynamic from "next/dynamic";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Download,
  Home,
  ShoppingBag,
  Calendar,
  Truck,
  Share2,
  Printer,
  CheckCircle,
  Mail,
  Phone,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import successAnimation from "../../public/animations/animation.json";
import { UserOrdersResponse } from "@/types/transaction.type";

const Lottie = dynamic(() => import("lottie-react"), {
  ssr: false,
});

export default function SuccessModal({
  open,
  onOpenChange,
  orderResponseData,
}: {
  open: boolean;
  onOpenChange: (val: boolean) => void;
  orderResponseData: UserOrdersResponse;
}) {
  const router = useRouter();

  return (
    <AnimatePresence>
      {open && (
        <Dialog open={open} onOpenChange={onOpenChange}>
          <DialogContent className="z-[9999] max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border border-green-100 dark:border-green-900">
            {/* Background Gradient Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-green-900/20 dark:via-emerald-900/20 dark:to-teal-900/20"
            />

            {/* Content */}
            <div className="relative z-10 p-6 sm:p-8 text-center space-y-6">
              {/* Success Animation */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: 0.2,
                }}
                className="mx-auto w-24 h-24 flex items-center justify-center"
              >
                <Lottie animationData={successAnimation} loop={false} />
              </motion.div>

              {/* Title & Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="space-y-2"
              >
                <DialogTitle className="text-3xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent dark:from-green-400 dark:to-emerald-400">
                  Payment Successful!
                </DialogTitle>
                <DialogDescription className="text-muted-foreground text-sm leading-relaxed">
                  Your order has been placed successfully and is currently being
                  processed. We&apos;ll notify you once confirmed.
                </DialogDescription>
              </motion.div>

              {/* Order Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="bg-white/70 dark:bg-gray-800/70 rounded-xl p-5 shadow-md border border-green-100 dark:border-green-800/40 backdrop-blur-sm"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold flex items-center gap-2 text-green-700 dark:text-green-300">
                    <Calendar className="h-4 w-4" /> Order ID
                  </span>
                  <span className="font-mono font-bold text-green-600 dark:text-green-400">
                    #ORD-
                    {orderResponseData?.data.order?.orderNumber || "123456"}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold flex items-center gap-2 text-green-700 dark:text-green-300">
                    <Truck className="h-4 w-4" /> Estimated Delivery
                  </span>
                  <span className="text-muted-foreground">
                    3–5 Business Days
                  </span>
                </div>
              </motion.div>

              {/* Summary Box */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border border-green-100 dark:border-green-800/30"
              >
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-semibold">
                    ${orderResponseData.data.order?.subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between mt-1">
                  <span>Tax:</span>
                  <span className="font-semibold">
                    ${orderResponseData.data.order?.tax.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between mt-2 pt-2 border-t border-green-200 dark:border-green-700">
                  <span className="font-bold">Total:</span>
                  <span className="font-bold text-green-700 dark:text-green-300">
                    ${orderResponseData.data.order?.total.toFixed(2)}
                  </span>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="grid grid-cols-2 gap-3 mt-4"
              >
                <Button
                  variant="outline"
                  onClick={() => {
                    onOpenChange(false);
                    router.push("/");
                  }}
                  className="gap-2 hover:bg-green-50 hover:text-green-700 hover:border-green-200 dark:hover:bg-green-900/30 transition-all"
                >
                  <Home className="h-4 w-4" /> Home
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    onOpenChange(false);
                    router.push("/orders");
                  }}
                  className="gap-2 hover:bg-green-50 hover:text-green-700 hover:border-green-200 dark:hover:bg-green-900/30 transition-all"
                >
                  <ShoppingBag className="h-4 w-4" /> View Orders
                </Button>
              </motion.div>

              {/* Secondary Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="flex justify-center gap-3 mt-2"
              >
                <Button
                  variant="ghost"
                  className="gap-2 text-muted-foreground hover:text-green-700 hover:bg-green-50/50 transition-all"
                  onClick={() => alert("Download receipt")}
                >
                  <Download className="h-4 w-4" /> Download
                </Button>
                <Button
                  variant="ghost"
                  className="gap-2 text-muted-foreground hover:text-green-700 hover:bg-green-50/50 transition-all"
                  onClick={() => window.print()}
                >
                  <Printer className="h-4 w-4" /> Print
                </Button>
                <Button
                  variant="ghost"
                  className="gap-2 text-muted-foreground hover:text-green-700 hover:bg-green-50/50 transition-all"
                  onClick={() =>
                    navigator.share?.({
                      title: "Order",
                      url: window.location.href,
                    })
                  }
                >
                  <Share2 className="h-4 w-4" /> Share
                </Button>
              </motion.div>

              {/* Support Info */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="text-xs text-muted-foreground mt-4"
              >
                Need help? Contact support at{" "}
                <a
                  href="mailto:support@example.com"
                  className="underline hover:text-green-600"
                >
                  support@example.com
                </a>
              </motion.p>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </AnimatePresence>
  );
}
