// components/cart/empty-cart.jsx
import { Button } from "@/components/ui/button";
import { ShoppingBag, ChevronLeft } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function EmptyCart() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center mb-8"
        >
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Go Back</span>
          </Button>

          <div className="flex-1 flex justify-center">
            <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
              <ShoppingBag className="h-6 w-6" />
              <span>Your Cart</span>
            </h1>
          </div>
          <div className="relative">
            <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-xs text-white font-medium">0</span>
            </div>
          </div>

          <div className="w-20 sm:w-24" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center justify-center py-16"
        >
          <Image
            src="/empty-cart.svg"
            width={200}
            height={200}
            alt="Empty cart"
            className="mb-6 opacity-70"
          />
          <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">
            Add items to your cart to continue shopping
          </p>
          <Button
            onClick={() => router.push("/machinery")}
            className="gap-2 bg-primary hover:bg-primary/90 transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <ShoppingBag className="h-4 w-4" />
            Browse Machineries
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
