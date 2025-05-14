"use client";

import { ChevronLeft, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import CheckoutModal from "@/components/checkout-modal";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";

export default function CartPage() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [showCartItems, setShowCartItems] = useState(true);

  const unitPrice = 2000000;
  const vatRate = 0.15;
  const subtotal = unitPrice * quantity;
  const vat = subtotal * vatRate;
  const total = subtotal + vat;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-ET", {
      style: "decimal",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const removeItem = () => {
    setShowCartItems(false);
    setTimeout(() => setQuantity(0), 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 ">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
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
              {quantity > 0 && (
                <Badge variant="outline" className="ml-2 bg-primary/10">
                  {quantity} item{quantity > 1 ? "s" : ""}
                </Badge>
              )}
            </h1>
          </div>

          <div className="w-20 sm:w-24" />
        </motion.div>

        {quantity > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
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
                    {showCartItems && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="p-4"
                      >
                        <div className="flex flex-col sm:grid sm:grid-cols-12 gap-4 sm:gap-2 items-center rounded-xl bg-card p-4 hover:bg-accent/5 transition-colors border border-transparent hover:border-primary/20">
                          <div className="w-full sm:col-span-1 flex justify-center">
                            <div className="relative h-16 w-16 sm:h-20 sm:w-20 bg-primary/5 rounded-lg p-2 flex items-center justify-center overflow-hidden group">
                              <Image
                                width={160}
                                height={160}
                                src="/images/excavator.png"
                                alt="CAT Generator"
                                className="object-contain transition-transform group-hover:scale-110"
                              />
                            </div>
                          </div>

                          <div className="w-full sm:col-span-4 text-center sm:text-left">
                            <h3 className="font-bold text-lg">CAT Generator</h3>
                            <div className="text-xs text-muted-foreground mt-1 space-y-1">
                              <div className="flex items-center justify-center sm:justify-start gap-1 flex-wrap">
                                <Badge
                                  variant="outline"
                                  className="px-1 py-0 text-[10px]"
                                >
                                  Diesel
                                </Badge>
                                <Badge
                                  variant="outline"
                                  className="px-1 py-0 text-[10px]"
                                >
                                  110L
                                </Badge>
                                <Badge
                                  variant="outline"
                                  className="px-1 py-0 text-[10px]"
                                >
                                  60Hz
                                </Badge>
                              </div>
                              <p className="text-xs">
                                Heavy Duty Industrial Equipment
                              </p>
                            </div>
                          </div>

                          <div className="w-full sm:col-span-2 flex items-center justify-center">
                            <div className="flex items-center justify-between border rounded-lg overflow-hidden w-32 hover:border-primary/50 transition-colors">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={decreaseQuantity}
                                className="h-8 w-8 rounded-none"
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="font-medium text-center w-12">
                                {quantity}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={increaseQuantity}
                                className="h-8 w-8 rounded-none"
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>

                          <div className="sm:col-span-2 text-center font-medium text-muted-foreground hidden sm:block">
                            {formatCurrency(unitPrice)} Birr
                          </div>

                          <div className="w-full sm:col-span-3 text-center font-bold text-primary">
                            {formatCurrency(subtotal)} Birr
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>

                <CardFooter className="justify-between border-t p-4 bg-primary/5">
                  <Button
                    variant="destructive"
                    size="sm"
                    className="gap-1 hover:bg-destructive/90"
                    onClick={removeItem}
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="hidden sm:inline">Remove</span>
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => router.push("/products")}
                    className="gap-1 hover:bg-primary/10"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Items</span>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <Card className="border-2 border-primary/10 shadow-lg sticky top-4 rounded-xl overflow-hidden">
                <CardHeader className="pb-2 bg-primary/5">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <span className="inline-block w-1 h-5 bg-primary rounded-full"></span>
                    Order Summary
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4 py-4">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm items-center">
                      <span className="text-muted-foreground">Items</span>
                      <Badge
                        variant="outline"
                        className="px-2 py-0 rounded-full"
                      >
                        {quantity}
                      </Badge>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Sub-Total</span>
                      <span>{formatCurrency(subtotal)} Birr</span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">VAT (15%)</span>
                      <span>{formatCurrency(vat)} Birr</span>
                    </div>

                    <Separator className="my-2" />

                    <div className="flex justify-between font-bold">
                      <span>Total</span>
                      <span className="text-primary">
                        {formatCurrency(total)} Birr
                      </span>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-white font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98]"
                    onClick={() => setShowModal(true)}
                    size="lg"
                  >
                    Proceed to Checkout
                  </Button>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">We Accept:</p>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex items-center justify-center bg-white rounded-md p-2 shadow-sm border hover:border-primary/50 transition-colors group cursor-pointer">
                        <Image
                          src="/images/payment/telebirr.png"
                          alt="Telebirr"
                          width={60}
                          height={30}
                          className="object-contain h-8 transition-transform group-hover:scale-110"
                        />
                      </div>
                      <div className="flex items-center justify-center bg-white rounded-md p-2 shadow-sm border hover:border-primary/50 transition-colors group cursor-pointer">
                        <Image
                          src="/images/payment/cbe.png"
                          alt="CBE"
                          width={60}
                          height={30}
                          className="object-contain h-8 transition-transform group-hover:scale-110"
                        />
                      </div>
                      <div className="flex items-center justify-center bg-white rounded-md p-2 shadow-sm border hover:border-primary/50 transition-colors group cursor-pointer">
                        <Image
                          src="/images/payment/bank-of-abyssinia.png"
                          alt="BOA"
                          width={60}
                          height={30}
                          className="object-contain h-8 transition-transform group-hover:scale-110"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center justify-center py-16"
          >
            <Image
              src="/empty-cart.svg" // You'll need to add this image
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
              onClick={() => router.push("/products")}
              className="gap-2 bg-primary hover:bg-primary/90 transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <ShoppingBag className="h-4 w-4" />
              Browse Products
            </Button>
          </motion.div>
        )}
      </div>

      {/* Modal */}
      <CheckoutModal
        key="checkout-modal"
        open={showModal}
        onOpenChange={setShowModal}
      />
    </div>
  );
}
