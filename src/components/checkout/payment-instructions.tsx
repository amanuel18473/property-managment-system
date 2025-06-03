import { Info } from "lucide-react";

interface PaymentInstructionsProps {
  type: "bank" | "telebirr";
}

export function PaymentInstructions({ type }: PaymentInstructionsProps) {
  const instructions = {
    bank: [
      "Transfer the exact amount to the account number shown above",
      "Include your name as the reference",
      "Enter the transaction ID from your receipt below",
      "Submit to complete your order",
    ],
    telebirr: [
      "Open TeleBirr app and scan the QR code",
      "Follow the payment instructions in the app",
      "Copy the transaction ID after payment",
      "Paste the ID below and submit",
    ],
  };

  return (
    <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-xl border border-blue-200/50 dark:border-blue-800/50">
      <div className="flex items-start gap-3">
        <div className="bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-800 dark:to-indigo-800 p-2.5 rounded-full shadow-sm">
          <Info className="h-4 w-4 text-blue-600 dark:text-blue-300" />
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-blue-700 dark:text-blue-300 mb-2">
            Payment Instructions
          </h4>
          <ol className="text-xs text-blue-600 dark:text-blue-400 space-y-1.5">
            {instructions[type].map((instruction, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="flex-shrink-0 w-5 h-5 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center text-[10px] font-bold text-blue-600 dark:text-blue-300 mt-0.5">
                  {index + 1}
                </span>
                <span>{instruction}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
