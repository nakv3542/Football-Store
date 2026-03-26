"use client";
import { useCartStore } from "@/store/cartStore";
import { X, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function CartDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCartStore();

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
            <ShoppingBag size={22} className="text-green-700" />
            My Cart
            {totalItems() > 0 && (
              <span className="bg-green-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                {totalItems()}
              </span>
            )}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition">
            <X size={22} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-4">
              <ShoppingBag size={60} className="text-gray-200" />
              <p className="font-semibold text-lg">Your cart is empty</p>
              <Link
                href="/products"
                onClick={onClose}
                className="bg-green-700 text-white px-6 py-2 rounded-full text-sm hover:bg-green-600 transition"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.id}-${item.size}`} className="flex gap-4 bg-gray-50 p-3 rounded-2xl">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-xl shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-400">{item.brand}</p>
                  <p className="text-sm font-semibold text-gray-800 leading-tight line-clamp-2">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">Size: <span className="font-semibold">{item.size}</span></p>
                  <div className="flex items-center justify-between mt-2">
                    {/* Quantity */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                        className="w-7 h-7 rounded-full bg-white border flex items-center justify-center hover:border-green-500 transition"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-bold w-5 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                        className="w-7 h-7 rounded-full bg-white border flex items-center justify-center hover:border-green-500 transition"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <p className="text-green-700 font-bold text-sm">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id, item.size)}
                  className="text-gray-300 hover:text-red-500 transition self-start mt-1"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t px-5 py-4 space-y-3">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Subtotal ({totalItems()} items)</span>
              <span className="font-semibold text-gray-800">${totalPrice().toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>Shipping</span>
              <span className="text-green-600 font-semibold">
                {totalPrice() >= 50 ? "FREE" : "$5.00"}
              </span>
            </div>
            <div className="flex justify-between text-lg font-extrabold text-gray-900 border-t pt-3">
              <span>Total</span>
              <span className="text-green-700">
                ${(totalPrice() + (totalPrice() >= 50 ? 0 : 5)).toFixed(2)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={onClose}
              className="block w-full bg-green-700 text-white text-center py-4 rounded-2xl font-bold text-lg hover:bg-green-600 transition"
            >
              Checkout →
            </Link>
            <button
              onClick={onClose}
              className="block w-full text-center text-gray-500 text-sm hover:text-gray-700"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
