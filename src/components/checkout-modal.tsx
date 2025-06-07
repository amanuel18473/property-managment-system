"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  CreditCard,
  HelpCircle,
  Info,
  ClipboardCopy,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import SuccessModal from "./success-modal";
import { Cart } from "@/types/cart.type";
import { useGetPaymentMethods } from "@/hooks/payment-methods/usePaymentMethods";
import { useCreateOrder } from "@/hooks/useOrder";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { differenceInHours } from "date-fns";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { formatCurrency } from "@/lib/utils";
import { UserOrdersResponse } from "@/types/transaction.type";
import { useQueryClient } from "@tanstack/react-query";

interface CheckoutModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cartData: Cart;
}

export default function CheckoutModal({
  cartData,
  open,
  onOpenChange,
}: CheckoutModalProps) {
  const [transactionId, setTransactionId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("bank");
  const [selectedBank, setSelectedBank] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const dialogContentRef = useRef<HTMLDivElement>(null);
  const [orderResponseData, setOrderResponseData] =
    useState<UserOrdersResponse>();

  const queryClient = useQueryClient();

  const { copy: copyAccountNumber, copied: copiedAccountNumber } =
    useCopyToClipboard();
  const { copy: copyPhoneNumber, copied: copiedPhoneNumber } =
    useCopyToClipboard();

  const { data: paymentMethods = [] } = useGetPaymentMethods();
  const {
    mutateAsync: createOrder,
    isPending: isCreatingOrder,
    isSuccess: isOrderSuccess,
    isError: isOrderError,
  } = useCreateOrder();

  const handleSubmit = async () => {
    if (!transactionId.trim()) {
      toast.error("Transaction ID is required");
      return;
    }

    if (paymentMethod === "bank" && !selectedBank) {
      toast.error("Please select a bank");
      return;
    }

    try {
      console.log("selectedBankDetails", selectedBankDetails?.id);
      console.log("transactionId", transactionId);

      const response = await createOrder({
        bank: selectedBankDetails?.id || "",
        transactionId,
      });
      setOrderResponseData(response);
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    } catch {
      toast.error("Failed to create order");
    }
  };

  useEffect(() => {
    if (isOrderSuccess && orderResponseData) {
      setShowSuccess(true);
      onOpenChange(false);
    }
  }, [isOrderSuccess, orderResponseData, onOpenChange]);

  useEffect(() => {
    if (isOrderError) {
      toast.error("Failed to create order");
    }
  }, [isOrderError]);

  useEffect(() => {
    if (copiedAccountNumber) {
      toast.success("Account number copied to clipboard");
    }
  }, [copiedAccountNumber]);

  useEffect(() => {
    if (copiedPhoneNumber) {
      toast.success("Phone number copied to clipboard");
    }
  }, [copiedPhoneNumber]);

  const selectedBankDetails = paymentMethods.find(
    (bank) => bank.name === selectedBank
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-md sm:max-w-lg w-full p-0 overflow-hidden max-h-[90vh] flex flex-col"
        ref={dialogContentRef}
      >
        <DialogHeader className="p-6 pb-2 border-b sticky top-0 bg-background z-10">
          <DialogTitle className="text-xl font-bold text-center flex items-center justify-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            Complete Your Order
          </DialogTitle>
          <DialogDescription className="text-center">
            Please confirm your order details and complete payment
          </DialogDescription>
        </DialogHeader>

        <div className="p-6 pt-2 overflow-y-auto flex-1">
          <Tabs
            defaultValue="bank"
            onValueChange={(value) => setPaymentMethod(value)}
            className="w-full"
          >
            <TabsList className="grid grid-cols-2 mb-4">
              <TabsTrigger
                value="bank"
                key="bank-trigger"
                className="data-[state=active]:bg-primary data-[state=active]:text-white"
              >
                Bank Transfer
              </TabsTrigger>
              <TabsTrigger
                value="telebirr"
                key="telebirr-trigger"
                className="data-[state=active]:bg-primary data-[state=active]:text-white"
              >
                TeleBirr
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <TabsContent
                value="bank"
                key="bank-content"
                className="space-y-4 mt-2"
              >
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex justify-center mb-4">
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                      className="relative h-24 w-auto"
                    >
                      <Image
                        src="/checkout.svg"
                        width={120}
                        height={120}
                        alt="Checkout"
                        className="object-contain h-full"
                      />
                    </motion.div>
                  </div>

                  <div className="space-y-4">
                    <OrderItems cartData={cartData} />

                    <div className="space-y-3">
                      <Label
                        htmlFor="bank"
                        className="text-sm font-medium flex items-center gap-2"
                      >
                        <CreditCard className="h-4 w-4 text-primary" />
                        Select Bank
                      </Label>
                      <Select
                        value={selectedBank}
                        onValueChange={setSelectedBank}
                      >
                        <SelectTrigger className="bg-muted/30 border-primary/20 hover:bg-muted/50 transition-colors">
                          <SelectValue placeholder="Choose your preferred bank" />
                        </SelectTrigger>
                        <SelectContent>
                          {paymentMethods.map((bank) => (
                            <SelectItem
                              key={bank._id}
                              value={bank.name}
                              className="hover:bg-primary/10 cursor-pointer"
                            >
                              {bank.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {selectedBankDetails && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-3 p-4 bg-accent/40 rounded-lg border border-primary/10"
                      >
                        <div className="flex items-center justify-between">
                          <Label className="text-sm font-medium flex items-center gap-2">
                            <ShieldCheck className="h-4 w-4 text-primary" />
                            Account Details
                          </Label>
                          <span className="text-xs text-muted-foreground">
                            Verified Account
                          </span>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-muted-foreground">
                              Account Name
                            </span>
                            <span className="font-medium">
                              {selectedBankDetails.createdBy.fullName}
                            </span>
                          </div>

                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">
                              Account Number
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-mono bg-background px-3 py-1 rounded-md border border-primary/20">
                                {selectedBankDetails.accountNumber}
                              </span>
                              <button
                                onClick={() =>
                                  copyAccountNumber(
                                    selectedBankDetails.accountNumber.toString()
                                  )
                                }
                                className="bg-primary/10 hover:bg-primary/20 p-1.5 rounded-md transition-colors"
                                title="Copy to clipboard"
                              >
                                {copiedAccountNumber ? (
                                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                                ) : (
                                  <ClipboardCopy className="h-4 w-4 text-primary" />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    <Separator />

                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Price</span>
                      <span className="text-sm">
                        {formatCurrency(cartData.subtotal)} ETB
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">VAT (15%)</span>
                      <span className="text-sm">
                        {formatCurrency(cartData.tax)} ETB
                      </span>
                    </div>

                    <div className="flex justify-between items-center font-bold pt-1">
                      <span>Total</span>
                      <span className="text-primary">
                        {formatCurrency(cartData.total)} ETB
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-100 dark:border-blue-800">
                    <div className="flex items-start gap-3">
                      <div className="bg-blue-100 dark:bg-blue-800 p-2 rounded-full">
                        <Info className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-1">
                          Payment Instructions
                        </h4>
                        <ol className="text-xs text-blue-600 dark:text-blue-400 space-y-1 list-decimal ml-4">
                          <li>
                            Transfer the exact amount to the account number
                            shown above
                          </li>
                          <li>
                            Enter the transaction ID from your receipt below
                          </li>
                          <li>Submit to complete your order</li>
                        </ol>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2">
                    <div className="flex justify-between">
                      <Label
                        htmlFor="transactionId"
                        className="text-sm font-medium"
                      >
                        Transaction ID
                      </Label>
                      <button className="flex items-center text-xs text-muted-foreground hover:text-primary transition-colors">
                        <HelpCircle className="h-3 w-3 mr-1" />
                        Where to find?
                      </button>
                    </div>

                    <Input
                      id="transactionId"
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      placeholder="e.g., FT234456789"
                      className="border-primary/20 focus:border-primary font-mono"
                    />

                    <div className="flex items-start gap-2 text-xs text-muted-foreground mt-1">
                      <Info className="h-3 w-3 mt-0.5" />
                      <p>
                        Enter the transaction ID you received after completing
                        your bank transfer. You can find this in your bank
                        receipt or mobile banking history.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent
                value="telebirr"
                key="telebirr-content"
                className="space-y-4 mt-2"
              >
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex flex-col items-center mb-4">
                    <div className="bg-accent/40 p-4 rounded-xl max-w-sm w-full border border-primary/10">
                      <div className="flex justify-center mb-4">
                        <Image
                          src="/images/payment/telebirr.png"
                          width={100}
                          height={40}
                          alt="TeleBirr"
                          className="object-contain"
                        />
                      </div>

                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-50"></div>

                        <div className="flex justify-center relative z-10">
                          <div className="h-40 w-40 bg-white rounded-md flex items-center justify-center p-2 shadow-inner">
                            <Image
                              src="/qr-code.png"
                              width={150}
                              height={150}
                              alt="QR Code"
                              className="w-full h-full object-contain"
                            />
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground relative z-10">
                          Amount:{" "}
                          <span className="font-bold text-primary">
                            {formatCurrency(cartData.total)} ETB
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Phone Number</Label>
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-mono bg-muted px-2 py-1 rounded">
                        {"09123456789"}
                      </span>
                      <button
                        onClick={() => copyPhoneNumber("09123456789")}
                        className="text-primary hover:text-primary/80 transition-colors"
                        title="Copy to clipboard"
                      >
                        {copiedPhoneNumber ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <ClipboardCopy className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <OrderItems cartData={cartData} />

                    <Separator />

                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Price</span>
                      <span className="text-sm">
                        {formatCurrency(cartData.subtotal)} ETB
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">VAT (15%)</span>
                      <span className="text-sm">
                        {formatCurrency(cartData.tax)} ETB
                      </span>
                    </div>

                    <div className="flex justify-between items-center font-bold pt-1">
                      <span>Total</span>
                      <span className="text-primary">
                        {formatCurrency(cartData.total)} ETB
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-100 dark:border-blue-800">
                    <div className="flex items-start gap-3">
                      <div className="bg-blue-100 dark:bg-blue-800 p-2 rounded-full">
                        <Info className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-1">
                          Payment Instructions
                        </h4>
                        <ol className="text-xs text-blue-600 dark:text-blue-400 space-y-1 list-decimal ml-4">
                          <li>Open TeleBirr app and scan the QR code</li>
                          <li>Follow the payment instructions in the app</li>
                          <li>Copy the transaction ID after payment</li>
                          <li>Paste the ID below and submit</li>
                        </ol>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2">
                    <Label
                      htmlFor="telebirr-transactionId"
                      className="text-sm font-medium"
                    >
                      TeleBirr Transaction ID
                    </Label>
                    <Input
                      id="telebirr-transactionId"
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      placeholder="e.g., TB123456789"
                      className="border-primary/20 focus:border-primary font-mono"
                    />

                    <div className="flex items-start gap-2 text-xs text-muted-foreground mt-1">
                      <Info className="h-3 w-3 mt-0.5" />
                      <p>
                        After completing payment with TeleBirr, you&apos;ll
                        receive a transaction ID. Enter it here to verify your
                        payment.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </div>

        <div className="p-4 border-t sticky bottom-0 bg-background z-10">
          <div className="flex items-center justify-center mb-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-3 w-3 mr-1" />
            <span>Your payment information is secure and encrypted</span>
          </div>

          <Button
            className="w-full gap-2 bg-primary hover:bg-primary/90 text-white"
            onClick={handleSubmit}
            disabled={isCreatingOrder}
          >
            {isCreatingOrder ? (
              <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
            ) : (
              <ArrowRight className="h-4 w-4" />
            )}
            {isCreatingOrder ? "Processing..." : "Confirm Payment"}
          </Button>
        </div>
      </DialogContent>

      {showSuccess && (
        <SuccessModal
          open={showSuccess}
          onOpenChange={setShowSuccess}
          orderResponseData={orderResponseData!}
        />
      )}
    </Dialog>
  );
}
const OrderItems = ({ cartData }: { cartData: Cart }) => {
  return (
    <div className="space-y-2 pt-2">
      <Label className="text-xs font-medium">Order Items</Label>
      <div className="space-y-2">
        {cartData.items.map((item) => (
          <div key={item.id} className="bg-muted/50 rounded-md p-2 space-y-1">
            <div className="flex justify-between items-start">
              <div className="space-y-0.5">
                <p className="text-xs font-medium">{item.machinery.name}</p>
                {item.startDate && item.endDate && (
                  <p className="text-xs text-muted-foreground">
                    {new Date(item.startDate).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                    })}{" "}
                    –{" "}
                    {new Date(item.endDate).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                )}
              </div>
              <div className="text-right space-y-1">
                <p className="text-sm font-semibold text-primary">
                  {formatCurrency(item.totalPrice)} ETB
                </p>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-end gap-1 text-xs bg-muted/30 px-2 py-1 rounded-md">
                    <span className="font-medium bg-primary/10 px-1 py-0.5 rounded-full">
                      {item.quantity}
                    </span>
                    <span className="text-muted-foreground">×</span>
                    <span className="font-semibold text-primary/90">
                      {formatCurrency(item.unitPrice)} ETB
                    </span>
                  </div>
                  <div className="flex items-center justify-end gap-1 text-xs">
                    <div className="flex items-center gap-1 bg-blue-50 dark:bg-blue-950/30 px-2 py-1 rounded border border-blue-100 dark:border-blue-800">
                      <span className="font-medium text-blue-700 dark:text-blue-300">
                        {differenceInHours(
                          new Date(item.endDate!),
                          new Date(item.startDate!)
                        )}{" "}
                        hrs
                      </span>
                      <span className="text-blue-400">•</span>
                      <span className="font-medium text-blue-600 dark:text-blue-400">
                        R: {item.machinery.price} ETB /100 hr
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
