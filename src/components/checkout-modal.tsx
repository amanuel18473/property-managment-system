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

interface CheckoutModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CheckoutModal({
  open,
  onOpenChange,
}: CheckoutModalProps) {
  const [transactionId, setTransactionId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("bank");
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const accountNumberRef = useRef<HTMLSpanElement>(null);
  const dialogContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && dialogContentRef.current) {
      dialogContentRef.current.scrollTop = 0;
    }
  }, [open, paymentMethod]);

  const copyToClipboard = () => {
    if (accountNumberRef.current) {
      const text = accountNumberRef.current.innerText;
      navigator.clipboard.writeText(text).then(
        () => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        },
        (err) => {
          console.error("Could not copy text: ", err);
        }
      );
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true); // First show success modal
      setTimeout(() => {
        onOpenChange(false); // Then close checkout modal after a brief delay
      }, 100);
    }, 1500);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-ET", {
      style: "decimal",
      maximumFractionDigits: 0,
    }).format(amount);
  };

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
            onValueChange={setPaymentMethod}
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

            <AnimatePresence mode="wait" key="tab-checkout">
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
                        src="/images/checkout-confirm.png"
                        width={120}
                        height={120}
                        alt="Checkout"
                        className="object-contain h-full"
                      />
                    </motion.div>
                  </div>

                  <div className="bg-accent/40 rounded-xl p-4 space-y-3 border border-primary/10">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Item</span>
                      <span className="text-sm">CAT Generator</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Quantity</span>
                      <span className="text-sm">1</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Bank</span>
                      <span className="text-sm flex items-center gap-1">
                        <Image
                          src="/images/payment/bank-of-abyssinia.png"
                          width={16}
                          height={16}
                          alt="Bank Of Abyssinia"
                          className="object-contain"
                        />
                        Bank Of Abyssinia
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Account No.</span>
                      <div className="flex items-center gap-1">
                        <span
                          className="text-sm font-mono"
                          ref={accountNumberRef}
                        >
                          567890123
                        </span>
                        <button
                          onClick={copyToClipboard}
                          className="text-primary hover:text-primary/80 transition-colors"
                          title="Copy to clipboard"
                        >
                          {copied ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <ClipboardCopy className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <Separator />

                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Price</span>
                      <span className="text-sm">
                        {formatCurrency(2000000)} ETB
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">VAT (15%)</span>
                      <span className="text-sm">
                        {formatCurrency(300000)} ETB
                      </span>
                    </div>

                    <div className="flex justify-between items-center font-bold pt-1">
                      <span>Total</span>
                      <span className="text-primary">
                        {formatCurrency(2300000)} ETB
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
                          <li>Include your name as the reference</li>
                          <li>
                            Enter the transaction ID from your receipt below
                          </li>
                          <li>Submit to complete your order</li>
                        </ol>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mt-6">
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

                      <div className="bg-white rounded-lg p-4 text-center space-y-2 border relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-50"></div>
                        <p className="text-sm font-medium relative z-10">
                          Scan QR Code to Pay
                        </p>
                        <div className="flex justify-center relative z-10">
                          <div className="h-40 w-40 bg-white rounded-md flex items-center justify-center p-2 shadow-inner">
                            {/* Replace with an actual QR code */}
                            <Image
                              src="/images/qr-code-placeholder.png"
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
                            {formatCurrency(2300000)} ETB
                          </span>
                        </p>
                      </div>

                      <div className="mt-5 space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Item</span>
                          <span className="text-sm">CAT Generator</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Quantity</span>
                          <span className="text-sm">1</span>
                        </div>

                        <Separator />

                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Price</span>
                          <span className="text-sm">
                            {formatCurrency(2000000)} ETB
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">VAT (15%)</span>
                          <span className="text-sm">
                            {formatCurrency(300000)} ETB
                          </span>
                        </div>

                        <div className="flex justify-between items-center font-bold pt-1">
                          <span>Total</span>
                          <span className="text-primary">
                            {formatCurrency(2300000)} ETB
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-100 dark:border-blue-800 w-full">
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
                  </div>

                  <div className="space-y-2">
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
                        After completing payment with TeleBirr, you'll receive a
                        transaction ID. Enter it here to verify your payment.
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
          >
            {isSubmitting ? (
              <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
            ) : (
              <ArrowRight className="h-4 w-4" />
            )}
            {isSubmitting ? "Processing..." : "Confirm Payment"}
          </Button>
        </div>
      </DialogContent>

      {/* Add this at the bottom of your return statement, outside the Dialog component */}
      {showSuccess && (
        <SuccessModal open={showSuccess} onOpenChange={setShowSuccess} />
      )}
    </Dialog>
  );
}
