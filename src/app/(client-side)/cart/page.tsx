"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CheckoutModal from "@/components/checkout-modal";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { useCartItems } from "@/hooks/useCart";
import { toast } from "sonner";
import { differenceInHours } from "date-fns";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import CartSkeleton from "@/components/cart/cart-skeleton";
import EmptyCart from "@/components/cart/empty-cart";
import CartHeader from "@/components/cart/cart-header";
import CartItemComponent from "@/components/cart/cart-item";
import CartSummary from "@/components/cart/cart-summary";

export default function CartPage() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);

  const {
    data: cartData,
    isLoading: isLoadingCartItems,
    isFetching: isFetchingCartItems,
    error: cartError,
  } = useCartItems();

  // Handle error state
  if (cartError) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            {cartError instanceof Error
              ? cartError.message
              : "Failed to load cart items. Please try again later."}
          </AlertDescription>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => router.refresh()}
          >
            Try Again
          </Button>
        </Alert>
      </div>
    );
  }

  const subtotal = cartData?.data?.subtotal || 0;
  const tax = cartData?.data?.tax || 0;
  const total = cartData?.data?.total || 0;

  const handleCheckout = () => {
    const valid = cartData?.data?.items.some((item) => {
      if (item.machinery.availabilityType === "Rent") {
        if (!item.startDate || !item.endDate) {
          toast.warning("Please select a valid rental dates", {
            description:
              "Please select rental dates for all rental items. The minimum rental period is 100 hours.",
          });
          return true;
        }

        const hours = differenceInHours(item.endDate, item.startDate);
        if (hours < 100) {
          toast.warning("Minimum rental period is 100 hours", {
            description:
              "Please select rental dates for all rental items. The minimum rental period is 100 hours.",
          });
          return true;
        }
      }

      return false;
    });

    if (!valid) {
      setShowModal(true);
    }
  };

  if (isLoadingCartItems) {
    return <CartSkeleton />;
  }

  if (
    !isFetchingCartItems &&
    !isLoadingCartItems &&
    cartData?.data?.items.length === 0
  ) {
    return <EmptyCart />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <CartHeader
          itemCount={cartData?.data?.items.length || 0}
          onGoBack={() => router.back()}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Card className="overflow-hidden border-2 border-primary/10 shadow-lg rounded-xl">
              <CardHeader className="bg-primary/5 py-4">
                <div className="grid grid-cols-12 items-center font-medium text-muted-foreground">
                  <div className="col-span-6 sm:col-span-5">
                    Product Details
                  </div>
                  <div className="col-span-2 text-center hidden sm:block">
                    Quantity
                  </div>
                  <div className="col-span-2 text-center hidden sm:block">
                    Price
                  </div>
                  <div className="col-span-6 sm:col-span-3 text-right sm:text-center">
                    Total
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-0">
                <AnimatePresence>
                  {cartData?.data?.items.map((item) => (
                    <CartItemComponent key={item.id} item={item} />
                  ))}
                </AnimatePresence>
              </CardContent>

              <CardFooter className="justify-between border-t p-4 bg-primary/5">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => router.replace("/machinery")}
                  className="gap-1 hover:bg-primary/10"
                >
                  <span className="i-lucide-plus h-4 w-4" />
                  <span>Add Items</span>
                </Button>
              </CardFooter>
            </Card>

            {cartData?.data?.items.some(
              (item) => item.machinery.availabilityType === "Rent"
            ) && (
              <Alert className="mt-4 bg-amber-50 border-amber-200">
                <AlertCircle className="h-4 w-4 text-amber-600" />
                <AlertTitle>Rental items require date selection</AlertTitle>
                <AlertDescription>
                  Please select rental dates for all rental items. The minimum
                  rental period is 100 hours.
                </AlertDescription>
              </Alert>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <CartSummary
              itemCount={cartData?.data?.items.length || 0}
              subtotal={subtotal}
              tax={tax}
              total={total}
              onCheckout={handleCheckout}
            />
          </motion.div>
        </div>
      </div>

      <CheckoutModal
        cartData={cartData!.data!}
        key="checkout-modal"
        open={!!cartData && showModal}
        onOpenChange={setShowModal}
      />
    </div>
  );
}
