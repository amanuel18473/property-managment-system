// components/cart/cart-summary.jsx
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-ET", {
    style: "decimal",
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function CartSummary({
  itemCount,
  subtotal,
  tax,
  total,
  onCheckout,
}) {
  return (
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
            <Badge variant="outline" className="px-2 py-0 rounded-full">
              {itemCount}
            </Badge>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Sub-Total</span>
            <span>{formatCurrency(subtotal)} Birr</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">VAT (15%)</span>
            <span>{formatCurrency(tax)} Birr</span>
          </div>

          <Separator className="my-2" />

          <div className="flex justify-between font-bold">
            <span>Total</span>
            <span className="text-primary">{formatCurrency(total)} Birr</span>
          </div>
        </div>

        <Button
          className="w-full bg-primary hover:bg-primary/90 text-white font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98]"
          onClick={onCheckout}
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
  );
}
