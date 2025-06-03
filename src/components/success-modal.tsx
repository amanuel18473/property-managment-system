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
} from "lucide-react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import successAnimation from "../../public/animations/animation.json";

const Lottie = dynamic(() => import("lottie-react"), {
  ssr: false,
});

export default function SuccessModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (val: boolean) => void;
}) {
  const router = useRouter();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="z-50 max-w-md w-full text-center p-6 sm:p-8 rounded-xl shadow-xl"
        style={{ opacity: 1, transform: "scale(1)" }}
      >
        {" "}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 z-0"
        />
        <div className="relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.2,
            }}
            className="mb-4 mx-auto w-20 h-20 rounded-full bg-green-100 dark:bg-green-800/50 flex items-center justify-center"
          >
            <Lottie animationData={successAnimation} loop={false} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <DialogTitle className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">
              Payment Successfully Recorded!
            </DialogTitle>

            <DialogDescription className="mt-2 text-sm text-muted-foreground">
              Your order has been placed and is awaiting confirmation.
              We&apos;ll send you an email and SMS notification once your
              payment is verified.
            </DialogDescription>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-6 p-4 bg-white dark:bg-gray-800/50 rounded-xl text-sm shadow-sm border border-green-100 dark:border-green-800/50"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium flex items-center gap-1">
                <Calendar className="h-3 w-3" /> Order Number:
              </span>
              <span className="font-mono text-green-600 dark:text-green-400">
                #ORD-{Math.floor(Math.random() * 1000000)}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="font-medium flex items-center gap-1">
                <Truck className="h-3 w-3" /> Estimated Delivery:
              </span>
              <span>Within 3-5 business days</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-6 grid grid-cols-2 gap-4"
          >
            <Button
              variant="outline"
              className="gap-2 hover:bg-accent/50 hover:border-primary/30 transition-all"
              onClick={() => {
                onOpenChange(false);
                router.push("/");
              }}
            >
              <Home className="h-4 w-4" />
              Home
            </Button>

            <Button
              variant="outline"
              className="gap-2 hover:bg-accent/50 hover:border-primary/30 transition-all"
              onClick={() => {
                onOpenChange(false);
                router.push("/orders");
              }}
            >
              <ShoppingBag className="h-4 w-4" />
              My Orders
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-6 flex justify-between gap-2"
          >
            <Button
              variant="ghost"
              className="flex-1 text-muted-foreground gap-2 hover:text-primary hover:bg-primary/5"
              onClick={() => {
                // Download receipt logic
              }}
            >
              <Download className="h-4 w-4" />
              Download
            </Button>

            <Button
              variant="ghost"
              className="flex-1 text-muted-foreground gap-2 hover:text-primary hover:bg-primary/5"
              onClick={() => {
                // Print receipt logic
              }}
            >
              <Printer className="h-4 w-4" />
              Print
            </Button>

            <Button
              variant="ghost"
              className="flex-1 text-muted-foreground gap-2 hover:text-primary hover:bg-primary/5"
              onClick={() => {
                // Share receipt logic
              }}
            >
              <Share2 className="h-4 w-4" />
              Share
            </Button>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
