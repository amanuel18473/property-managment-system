import { HelpCircle, Info } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface TransactionIdInputProps {
  value: string;
  onChange: (value: string) => void;
  paymentMethod: "bank" | "telebirr";
}

export function TransactionIdInput({
  value,
  onChange,
  paymentMethod,
}: TransactionIdInputProps) {
  const placeholder =
    paymentMethod === "bank" ? "e.g., FT234456789" : "e.g., TB123456789";
  const helpText =
    paymentMethod === "bank"
      ? "Enter the transaction ID you received after completing your bank transfer. You can find this in your bank receipt or mobile banking history."
      : "After completing payment with TeleBirr, you'll receive a transaction ID. Enter it here to verify your payment.";

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <Label
          htmlFor="transactionId"
          className="text-sm font-medium flex items-center gap-2"
        >
          <span className="h-2 w-2 bg-primary rounded-full"></span>
          Transaction ID
        </Label>
        <button className="flex items-center text-xs text-muted-foreground hover:text-primary transition-colors group">
          <HelpCircle className="h-3 w-3 mr-1 group-hover:scale-110 transition-transform" />
          Where to find?
        </button>
      </div>

      <div className="relative">
        <Input
          id="transactionId"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="border-2 border-border/50 focus:border-primary font-mono text-sm pr-10 transition-all duration-200"
        />
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          <div className="h-2 w-2 bg-primary/30 rounded-full animate-pulse"></div>
        </div>
      </div>

      <div className="flex items-start gap-2 text-xs text-muted-foreground p-3 bg-muted/30 rounded-lg border border-border/30">
        <Info className="h-3 w-3 mt-0.5 text-primary/60" />
        <p>{helpText}</p>
      </div>
    </div>
  );
}
