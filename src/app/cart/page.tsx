"use client";
import { useCartStore } from "@/store/cartStore";
import Link from "next/link";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  Tag,
} from "lucide-react";
import { useState } from "react";

const PROMO_CODES: Record<string, number> = {
  GOAL20: 20,
  FOOTBALL10: 10,
  ZONE15: 15,
};

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice, totalItems } =
    useCartStore();
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");

  const discount = appliedPromo ? PROMO_CODES[appliedPromo] : 0;
  const subtotal = totalPrice();
  const shipping = subtotal >= 50 ? 0 : 5;
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal - discountAmount + shipping;

  const handlePromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError("");
    } else {
      setPromoError("Invalid promo code. Try GOAL20");
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-gray-400 gap-4 px-4">
        <ShoppingBag size={80} className="text-gray-200" />
        <h2 className="text-2xl font-bold text-gray-700">Your cart is empty</h2>
        <p className="text-gray-400">Add some products to get started!</p>
        <Link
          href="/products"
          className="bg-green-700 text-white px-8 py-3 rounded-full font-bold hover:bg-green-600 transition mt-2"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">Shopping Cart</h1>
          <p className="text-gray-500 mt-1">{totalItems()} items in your cart</p>
        </div>
        <Link
          href="/products"
          className="flex items-center gap-2 text-green-700 hover:underline text-sm font-semibold"
        >
          <ArrowLeft size={16} /> Continue Shopping
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* LEFT — Cart Items */}
        <div className="flex-1 space-y-4">
          {/* Clear Cart */}
          <div className="flex justify-end">
            <button
              onClick={clearCart}
              className="text-red-400 text-sm hover:text-red-600 flex items-center gap-1"
            >
              <Trash2 size={14} /> Clear All
            </button>
          </div>

          {items.map((item) => (
            <div
              key={`${item.id}-${item.size}`}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex gap-5"
            >
              {/* Image */}
              <Link href={`/products/${item.id}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-cover rounded-xl hover:opacity-90 transition"
                />
              </Link>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-400 font-medium">{item.brand}</p>
                <Link href={`/products/${item.id}`}>
                  <h3 className="font-bold text-gray-800 text-sm leading-snug hover:text-green-700 transition mt-0.5">
                    {item.name}
                  </h3>
                </Link>
                <p className="text-xs text-gray-500 mt-1">
                  Size: <span className="font-semibold bg-gray-100 px-2 py-0.5 rounded-md">{item.size}</span>
                </p>

                <div className="flex items-center justify-between mt-4">
                  {/* Quantity */}
                  <div className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                      className="text-gray-500 hover:text-green-700 transition"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-bold w-5 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                      className="text-gray-500 hover:text-green-700 transition"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Price + Delete */}
                  <div className="flex items-center gap-4">
                    <span className="text-green-700 font-extrabold text-lg">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <button
                      onClick={() => removeItem(item.id, item.size)}
                      className="text-gray-300 hover:text-red-500 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT — Order Summary */}
        <div className="lg:w-96 shrink-0">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h2 className="text-xl font-extrabold text-gray-900 mb-5">Order Summary</h2>

            {/* Promo Code */}
            <div className="mb-5">
              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                <Tag size={14} className="inline mr-1" /> Promo Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. GOAL20"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  disabled={!!appliedPromo}
                  className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-50"
                />
                {appliedPromo ? (
                  <button
                    onClick={() => { setAppliedPromo(null); setPromoCode(""); }}
                    className="text-sm text-red-500 px-3 hover:text-red-700"
                  >
                    Remove
                  </button>
                ) : (
                  <button
                    onClick={handlePromo}
                    className="bg-gray-900 text-white text-sm px-4 rounded-xl hover:bg-gray-700 transition"
                  >
                    Apply
                  </button>
                )}
              </div>
              {promoError && <p className="text-red-500 text-xs mt-1">{promoError}</p>}
              {appliedPromo && (
                <p className="text-green-600 text-xs mt-1 font-semibold">
                  ✅ {appliedPromo} applied — {discount}% off!
                </p>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="space-y-3 text-sm border-t pt-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({totalItems()} items)</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount ({discount}%)</span>
                  <span className="font-semibold">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className={shipping === 0 ? "text-green-600 font-semibold" : "font-semibold"}>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-gray-400">
                  Add ${(50 - subtotal).toFixed(2)} more for free shipping
                </p>
              )}
            </div>

            <div className="flex justify-between text-xl font-extrabold text-gray-900 border-t mt-4 pt-4">
              <span>Total</span>
              <span className="text-green-700">${total.toFixed(2)}</span>
            </div>

            <Link
              href="/checkout"
              className="block w-full bg-green-700 text-white text-center py-4 rounded-2xl font-bold text-lg hover:bg-green-600 transition mt-5"
            >
              Proceed to Checkout →
            </Link>

            {/* Payment Icons */}
            <div className="flex items-center justify-center gap-3 mt-4">
              <span className="text-xs text-gray-400">We accept:</span>
              <span className="text-xs font-bold bg-blue-600 text-white px-2 py-0.5 rounded">VISA</span>
              <span className="text-xs font-bold bg-red-500 text-white px-2 py-0.5 rounded">MC</span>
              <span className="text-xs font-bold bg-blue-400 text-white px-2 py-0.5 rounded">PayPal</span>
              <span className="text-xs font-bold bg-gray-800 text-white px-2 py-0.5 rounded">Stripe</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
