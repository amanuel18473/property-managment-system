import { Cart } from "@/types/cart.type";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { differenceInHours } from "date-fns";

interface OrderSummaryProps {
  cartData: Cart;
  formatCurrency: (amount: number) => string;
}

export function OrderSummary({ cartData, formatCurrency }: OrderSummaryProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <Label className="text-sm font-medium flex items-center gap-2">
          <span className="h-2 w-2 bg-primary rounded-full"></span>
          Order Items
        </Label>
        <div className="space-y-3">
          {cartData.items.map((item) => (
            <div
              key={item.id}
              className="bg-gradient-to-r from-muted/30 to-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/20 transition-colors"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">
                        {item.machinery.name.charAt(0)}
                      </span>
                    </div>
                    <p className="text-sm font-semibold">
                      {item.machinery.name}
                    </p>
                  </div>
                  {item.startDate && item.endDate && (
                    <div className="bg-accent/50 px-2 py-1 rounded text-xs text-muted-foreground inline-block">
                      {new Date(item.startDate).toLocaleDateString()} -{" "}
                      {new Date(item.endDate).toLocaleDateString()}
                    </div>
                  )}
                </div>
                <div className="text-right space-y-1">
                  <p className="text-lg font-bold text-primary">
                    {formatCurrency(item.totalPrice)} ETB
                  </p>
                  <p className="text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded">
                    {item.quantity} ×{" "}
                    {formatCurrency(parseFloat(item.machinery.price))} ETB
                    <br />
                    {differenceInHours(
                      new Date(item.endDate!),
                      new Date(item.startDate!)
                    )}{" "}
                    hours
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Separator className="my-4" />

      <div className="space-y-3 bg-accent/30 p-4 rounded-xl">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">Subtotal</span>
          <span className="text-sm font-mono">
            {formatCurrency(cartData.subtotal)} ETB
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">VAT (15%)</span>
          <span className="text-sm font-mono">
            {formatCurrency(cartData.tax)} ETB
          </span>
        </div>
        <Separator />
        <div className="flex justify-between items-center text-lg font-bold">
          <span>Total Amount</span>
          <span className="text-primary bg-primary/10 px-3 py-1 rounded-lg">
            {formatCurrency(cartData.total)} ETB
          </span>
        </div>
      </div>
    </div>
  );
}
