"use client";
import { ChevronLeft, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function CartPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#F7F7F7] px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-black font-medium"
        >
          <ChevronLeft className="h-5 w-5" /> Go Back
        </button>
        <h1 className="text-2xl font-bold text-center flex-1 -ml-16">Cart</h1>
        <div className="w-24" />
        {/* Spacer for symmetry */}
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1">
          <div className="border-2 border-blue-500 rounded-lg bg-white p-4">
            <div className="grid grid-cols-12 items-center font-semibold text-gray-700 mb-4">
              <div className="col-span-5">Product Detail</div>
              <div className="col-span-2 text-center">Quantity Detail</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-3 text-center">Total</div>
            </div>
            {/* Cart Item */}
            <div className="grid grid-cols-12 items-center bg-[#FAFAFA] rounded-lg p-3">
              {/* Product Image */}
              <div className="col-span-1 ">
                <Image
                  width={160}
                  height={160}
                  src="/images/excavator.png"
                  alt="CAT Generator"
                />
              </div>
              {/* Product Info */}
              <div className="col-span-4">
                <div className="font-bold">CAT Generator</div>
                <div className="text-xs text-gray-600">
                  Fuel Type: Diesel <br />
                  Capacity: 110 liters <br />
                  Hertz: 60
                </div>
              </div>
              {/* Quantity */}
              <div className="col-span-2 flex items-center justify-center gap-2">
                <Button variant="outline" size="icon" className="h-7 w-7">
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="font-semibold text-lg">1</span>
                <Button variant="outline" size="icon" className="h-7 w-7">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {/* Price */}
              <div className="col-span-2 text-center font-semibold">
                2,000,000Birr
              </div>
              {/* Total */}
              <div className="col-span-3 text-center font-semibold">
                2,000,000Birr
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full md:w-80">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="font-bold text-lg mb-4">Total</div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-700">Item Quantity</span>
              <span>1</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-700">Sub-Total</span>
              <span>2,000,000 Birr</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-700">VAT(15%)</span>
              <span>300,000Birr</span>
            </div>
            <div className="flex justify-between font-bold border-t pt-3 mb-4">
              <span>Total Net Pay</span>
              <span>2,300,000 Birr</span>
            </div>
            <Button className="w-full bg-[#FFC107] hover:bg-[#FFD54F] text-black font-semibold mb-4">
              Check Out
            </Button>
            <div>
              <div className="text-sm text-gray-700 mb-2">We Accept</div>
              <div className="flex items-center gap-2">
                <Image
                  src="/images/payment/telebirr.png"
                  alt="Telebirr"
                  width={80}
                  height={80}
                  className="object-contain"
                />
                <Image
                  src="/images/payment/cbe.png"
                  alt="CBE"
                  width={80}
                  height={80}
                  className="object-contain"
                />
                <Image
                  src="/images/payment/bank-of-abyssinia.png"
                  alt="BOA"
                  width={80}
                  height={80}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
