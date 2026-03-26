"use client";
import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import Link from "next/link";
import { loadStripe } from "@stripe/stripe-js";
import { CheckCircle, Lock, ArrowLeft, CreditCard } from "lucide-react";

type CheckoutFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
};

const initialForm: CheckoutFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  country: "",
  postalCode: "",
  cardName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
};

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const [form, setForm] = useState<CheckoutFormData>(initialForm);
  const [errors, setErrors] = useState<Partial<CheckoutFormData>>({});
  const [step, setStep] = useState<"form" | "success">("form");
  const [loading, setLoading] = useState(false);
  const subtotal = totalPrice();
  const shipping = subtotal >= 50 ? 0 : 5;
  const total = subtotal + shipping;

  const validate = () => {
    const newErrors: Partial<CheckoutFormData> = {};
    if (!form.firstName) newErrors.firstName = "Required";
    if (!form.lastName) newErrors.lastName = "Required";
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Valid email required";
    if (!form.phone) newErrors.phone = "Required";
    if (!form.address) newErrors.address = "Required";
    if (!form.city) newErrors.city = "Required";
    if (!form.country) newErrors.country = "Required";
    if (!form.postalCode) newErrors.postalCode = "Required";
    if (!form.cardName) newErrors.cardName = "Required";
    if (!form.cardNumber || form.cardNumber.replace(/\s/g, "").length !== 16)
      newErrors.cardNumber = "Valid 16-digit card required";
    if (!form.expiry || !/^\d{2}\/\d{2}$/.test(form.expiry))
      newErrors.expiry = "Format: MM/YY";
    if (!form.cvv || form.cvv.length < 3) newErrors.cvv = "3-4 digits";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // (Removed invalid Stripe server code. Checkout logic is handled in handleSubmit for demo.)
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    let value = e.target.value;
    const name = e.target.name;
    if (name === "cardNumber") {
      value = value
        .replace(/\D/g, "")
        .slice(0, 16)
        .replace(/(.{4})/g, "$1 ")
        .trim();
    }
    if (name === "expiry") {
      value = value.replace(/\D/g, "").slice(0, 4);
      if (value.length >= 2) value = value.slice(0, 2) + "/" + value.slice(2);
    }
    if (name === "cvv") value = value.replace(/\D/g, "").slice(0, 4);
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((res) => setTimeout(res, 2000));
    clearCart();
    setStep("success");
    setLoading(false);
  };

  const InputField = ({
    label,
    name,
    placeholder,
    type = "text",
    half = false,
  }: {
    label: string;
    name: keyof CheckoutFormData;
    placeholder: string;
    type?: string;
    half?: boolean;
  }) => (
    <div className={half ? "col-span-1" : "col-span-2"}>
      <label className="text-xs font-semibold text-gray-600 block mb-1">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
          errors[name] ? "border-red-400 bg-red-50" : "border-gray-200"
        }`}
      />
      {errors[name] && (
        <p className="text-red-500 text-xs mt-1">{errors[name]}</p>
      )}
    </div>
  );

  if (step === "success") {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <div className="bg-white rounded-3xl shadow-lg p-12 max-w-md w-full">
          <CheckCircle size={72} className="text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
            Order Placed! 🎉
          </h1>
          <p className="text-gray-500 mb-2">
            Thank you,{" "}
            <strong>
              {form.firstName} {form.lastName}
            </strong>
            !
          </p>
          <p className="text-gray-500 text-sm mb-6">
            A confirmation will be sent to <strong>{form.email}</strong>
          </p>
          <div className="bg-green-50 rounded-2xl p-4 mb-6 text-left">
            <p className="text-sm text-gray-600">Order Total</p>
            <p className="text-3xl font-extrabold text-green-700">
              ${total.toFixed(2)}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Shipping to: {form.address}, {form.city}, {form.country}
            </p>
          </div>
          <Link
            href="/"
            className="block w-full bg-green-700 text-white py-3 rounded-2xl font-bold hover:bg-green-600 transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <p className="text-gray-500 text-lg">No items to checkout.</p>
        <Link
          href="/products"
          className="text-green-700 hover:underline font-semibold"
        >
          ← Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/cart"
          className="text-green-700 hover:underline flex items-center gap-1 text-sm"
        >
          <ArrowLeft size={16} /> Back to Cart
        </Link>
        <h1 className="text-3xl font-extrabold text-gray-900">Checkout</h1>
        <div className="flex items-center gap-1 text-green-600 text-sm ml-auto">
          <Lock size={14} /> Secure Checkout
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* LEFT — Form */}
          <div className="flex-1 space-y-6">
            {/* Shipping */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-extrabold text-gray-900 mb-5 flex items-center gap-2">
                📦 Shipping Information
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="First Name"
                  name="firstName"
                  placeholder="John"
                  half
                />
                <InputField
                  label="Last Name"
                  name="lastName"
                  placeholder="Doe"
                  half
                />
                <InputField
                  label="Email Address"
                  name="email"
                  placeholder="john@example.com"
                  type="email"
                />
                <InputField
                  label="Phone Number"
                  name="phone"
                  placeholder="+855 12 345 678"
                />
                <InputField
                  label="Street Address"
                  name="address"
                  placeholder="123 Football Street"
                />
                <InputField
                  label="City"
                  name="city"
                  placeholder="Phnom Penh"
                  half
                />
                <div className="col-span-1">
                  <label className="text-xs font-semibold text-gray-600 block mb-1">
                    Country
                  </label>
                  <select
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 ${
                      errors.country
                        ? "border-red-400 bg-red-50"
                        : "border-gray-200"
                    }`}
                  >
                    <option value="">Select Country</option>
                    <option value="Cambodia">Cambodia</option>
                    <option value="Thailand">Thailand</option>
                    <option value="Vietnam">Vietnam</option>
                    <option value="Singapore">Singapore</option>
                    <option value="USA">USA</option>
                    <option value="UK">United Kingdom</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.country && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.country}
                    </p>
                  )}
                </div>
                <InputField
                  label="Postal Code"
                  name="postalCode"
                  placeholder="12000"
                  half
                />
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-extrabold text-gray-900 mb-5 flex items-center gap-2">
                <CreditCard size={20} className="text-green-700" /> Payment
                Details
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="Name on Card"
                  name="cardName"
                  placeholder="John Doe"
                />
                <InputField
                  label="Card Number"
                  name="cardNumber"
                  placeholder="1234 5678 9012 3456"
                />
                <InputField
                  label="Expiry Date"
                  name="expiry"
                  placeholder="MM/YY"
                  half
                />
                <InputField
                  label="CVV"
                  name="cvv"
                  placeholder="123"
                  type="password"
                  half
                />
              </div>
              <div className="flex items-center gap-2 mt-4 text-xs text-gray-400">
                <Lock size={12} />
                Your payment info is encrypted and secure
              </div>
            </div>
          </div>

          {/* RIGHT — Summary */}
          <div className="lg:w-96 shrink-0">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
              <h2 className="text-lg font-extrabold text-gray-900 mb-4">
                Order Summary
              </h2>

              <div className="space-y-3 max-h-60 overflow-y-auto mb-4">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex gap-3 items-center"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 object-cover rounded-xl shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-800 line-clamp-1">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-400">
                        Size: {item.size} · Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-green-700 shrink-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span
                    className={
                      shipping === 0 ? "text-green-600 font-semibold" : ""
                    }
                  >
                    {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
              </div>

              <div className="flex justify-between text-xl font-extrabold text-gray-900 border-t mt-3 pt-3">
                <span>Total</span>
                <span className="text-green-700">${total.toFixed(2)}</span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-700 text-white py-4 rounded-2xl font-bold text-lg hover:bg-green-600 transition mt-5 flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                      />
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    <Lock size={18} /> Place Order
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
