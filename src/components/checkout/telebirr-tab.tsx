import { motion } from "framer-motion";
import Image from "next/image";
import { Cart } from "@/types/cart.type";
import { CopyableField } from "./copieble-textfiled";
import { OrderSummary } from "./order-summary";
import { PaymentInstructions } from "./payment-instructions";

interface TeleBirrTabProps {
  cartData: Cart;
  formatCurrency: (amount: number) => string;
  selectedBankDetails: any;
}

export function TeleBirrTab({
  cartData,
  formatCurrency,
  selectedBankDetails,
}: TeleBirrTabProps) {
  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0, y: 10 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.95, opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="space-y-6"
    >
      <div className="flex flex-col items-center mb-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-gradient-to-br from-accent/40 to-primary/10 p-6 rounded-2xl max-w-sm w-full border-2 border-primary/20 shadow-lg"
        >
          <div className="flex justify-center mb-4">
            <Image
              src="/images/payment/telebirr.png"
              width={120}
              height={48}
              alt="TeleBirr"
              className="object-contain"
            />
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-xl"></div>
            <div className="flex justify-center relative z-10 p-4">
              <div className="h-40 w-40 bg-white dark:bg-gray-100 rounded-xl flex items-center justify-center p-3 shadow-inner border-2 border-gray-200">
                <Image
                  src="/qr-code.png"
                  width={150}
                  height={150}
                  alt="QR Code"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <div className="text-center relative z-10 mt-2">
              <p className="text-xs text-muted-foreground">
                Scan to pay:{" "}
                <span className="font-bold text-primary text-sm">
                  {formatCurrency(cartData.total)} ETB
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <CopyableField
        label="TeleBirr Phone Number"
        value={selectedBankDetails?.phoneNumber || "09123456789"}
      />

      <OrderSummary cartData={cartData} formatCurrency={formatCurrency} />

      <PaymentInstructions type="telebirr" />
    </motion.div>
  );
}
