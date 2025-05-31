// components/cart/cart-header.jsx
import { ChevronLeft, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function CartHeader({ itemCount, onGoBack }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex items-center mb-8"
    >
      <Button
        variant="ghost"
        onClick={onGoBack}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="hidden sm:inline">Go Back</span>
      </Button>

      <div className="flex-1 flex justify-center">
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
          <ShoppingBag className="h-6 w-6" />
          <span>Your Cart</span>
          {itemCount > 0 && (
            <Badge variant="outline" className="ml-2 bg-primary/10">
              {itemCount} item{itemCount > 1 ? "s" : ""}
            </Badge>
          )}
        </h1>
      </div>

      <div className="w-20 sm:w-24" />
    </motion.div>
  );
}
