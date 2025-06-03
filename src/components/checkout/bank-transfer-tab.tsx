import { motion } from "framer-motion";
import Image from "next/image";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Cart } from "@/types/cart.type";
import { OrderSummary } from "./order-summary";
import { CopyableField } from "./copieble-textfiled";
import { PaymentInstructions } from "./payment-instructions";


interface BankTransferTabProps {
  cartData: Cart;
  formatCurrency: (amount: number) => string;
  selectedBank: string;
  setSelectedBank: (bank: string) => void;
  paymentMethods: any[];
  selectedBankDetails: any;
}

export function BankTransferTab({
  cartData,
  formatCurrency,
  selectedBank,
  setSelectedBank,
  paymentMethods,
  selectedBankDetails,
}: BankTransferTabProps) {
  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0, y: 10 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.95, opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="space-y-6"
    >
      <div className="flex justify-center mb-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-xl"></div>
          <Image
            src="/checkout.svg"
            width={120}
            height={120}
            alt="Checkout"
            className="object-contain relative z-10"
          />
        </motion.div>
      </div>

      <OrderSummary cartData={cartData} formatCurrency={formatCurrency} />

      <div className="space-y-4">
        <div className="space-y-2">
          <Label
            htmlFor="bank"
            className="text-sm font-medium flex items-center gap-2"
          >
            <span className="h-2 w-2 bg-primary rounded-full"></span>
            Select Bank
          </Label>
          <Select value={selectedBank} onValueChange={setSelectedBank}>
            <SelectTrigger className="border-2 border-border/50 hover:border-primary/50 focus:border-primary transition-colors">
              <SelectValue placeholder="Choose your preferred bank" />
            </SelectTrigger>
            <SelectContent>
              {paymentMethods.map((bank) => (
                <SelectItem
                  key={bank._id}
                  value={bank.name}
                  className="cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-primary rounded-full"></div>
                    {bank.name}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedBankDetails && (
          <CopyableField
            label="Account Number"
            value={selectedBankDetails.accountNumber.toString()}
          />
        )}
      </div>

      <PaymentInstructions type="bank" />
    </motion.div>
  );
}
