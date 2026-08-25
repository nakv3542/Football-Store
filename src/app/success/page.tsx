"use client";
import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import Link from "next/link";
import { CheckCircle, ShoppingCart, Truck, Package } from "lucide-react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const clearCart = useCartStore((s) => s.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-2xl mx-auto">
      <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-8" />
      
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
        Thank You! 🎉
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Your payment was successful. Order #{sessionId?.slice(-8) || "N/A"} has been placed.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="flex flex-col items-center p-6 bg-green-50 rounded-2xl">
          <ShoppingCart className="w-12 h-12 text-green-600 mb-3" />
          <h3 className="font-bold text-lg mb-1">Payment Confirmed</h3>
          <p className="text-sm text-green-700">Charged successfully</p>
        </div>

        <div className="flex flex-col items-center p-6 bg-blue-50 rounded-2xl">
          <Package className="w-12 h-12 text-blue-600 mb-3" />
          <h3 className="font-bold text-lg mb-1">Order Processing</h3>
          <p className="text-sm text-blue-700">Preparing your items</p>
        </div>

        <div className="flex flex-col items-center p-6 bg-yellow-50 rounded-2xl">
          <Truck className="w-12 h-12 text-yellow-600 mb-3" />
          <h3 className="font-bold text-lg mb-1">Shipping Soon</h3>
          <p className="text-sm text-yellow-700">Ships in 2-3 days</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/products"
          className="bg-green-700 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-green-600 transition flex-1 flex items-center justify-center gap-2"
        >
          Continue Shopping
        </Link>
        <Link
          href="/orders"
          className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition flex-1 flex items-center justify-center gap-2"
        >
          Track Order
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <Suspense fallback={<div className="text-center p-12">Loading order confirmation...</div>}>
          <SuccessContent />
        </Suspense>
      </div>
    </div>
  );
}

