"use client";
import { use, useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { products } from "@/lib/products-data";
import Link from "next/link";
import {
  ShoppingCart,
  Star,
  Truck,
  Shield,
  RotateCcw,
  Heart,
  ChevronRight,
  Minus,
  Plus,
  CheckCircle,
} from "lucide-react";
import ProductCard from "@/components/products/ProductCard";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const addItem = useCartStore((s) => s.addItem);
  const { id } = use(params);
  const product = products.find((p) => p.id === id);

  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [wishlist, setWishlist] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-gray-500">
        <p className="text-6xl mb-4">😕</p>
        <h2 className="text-2xl font-bold mb-2">Product Not Found</h2>
        <Link href="/products" className="text-green-700 hover:underline mt-2">
          ← Back to Products
        </Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

 const handleAddToCart = () => {
  if (!selectedSize) {
    setSizeError(true);
    return;
  }
  setSizeError(false);
  addItem({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    size: selectedSize,
    quantity,
    brand: product.brand,
  });
  setAddedToCart(true);
  setTimeout(() => setAddedToCart(false), 3000);
};


  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <Link href="/" className="hover:text-green-700">Home</Link>
        <ChevronRight size={14} />
        <Link href="/products" className="hover:text-green-700">Products</Link>
        <ChevronRight size={14} />
        <Link href={`/categories/${product.category}`} className="hover:text-green-700 capitalize">
          {product.category}
        </Link>
        <ChevronRight size={14} />
        <span className="text-gray-700 font-medium truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* LEFT — Image */}
        <div className="relative">
          <div className="relative rounded-2xl overflow-hidden bg-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[480px] object-cover"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-green-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                {product.badge}
              </span>
            )}
            {discount && (
              <span className="absolute top-4 right-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                -{discount}%
              </span>
            )}
          </div>
          {/* Wishlist Button */}
          <button
            onClick={() => setWishlist(!wishlist)}
            className="absolute bottom-4 right-4 bg-white rounded-full p-3 shadow-lg hover:scale-110 transition"
          >
            <Heart
              size={22}
              className={wishlist ? "fill-red-500 text-red-500" : "text-gray-400"}
            />
          </button>
        </div>

        {/* RIGHT — Details */}
        <div className="flex flex-col">
          {/* Brand + Category */}
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full uppercase">
              {product.brand}
            </span>
            <span className="text-gray-400 text-xs capitalize">{product.category}</span>
          </div>

          {/* Name */}
          <h1 className="text-3xl font-extrabold text-gray-900 leading-tight mb-3">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={18}
                  className={
                    star <= Math.round(product.rating)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-200 fill-gray-200"
                  }
                />
              ))}
            </div>
            <span className="text-sm text-gray-600 font-medium">{product.rating}</span>
            <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-5">
            <span className="text-4xl font-extrabold text-green-700">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xl text-gray-400 line-through">${product.originalPrice}</span>
            )}
            {discount && (
              <span className="bg-red-100 text-red-600 text-sm font-bold px-2 py-0.5 rounded-lg">
                Save {discount}%
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          <hr className="mb-6" />

          {/* Size Selector */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-800">Select Size</h3>
              <button className="text-xs text-green-700 underline">Size Guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => { setSelectedSize(size); setSizeError(false); }}
                  className={`px-4 py-2 rounded-xl border-2 text-sm font-semibold transition ${
                    selectedSize === size
                      ? "border-green-600 bg-green-600 text-white"
                      : "border-gray-200 text-gray-700 hover:border-green-400"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            {sizeError && (
              <p className="text-red-500 text-xs mt-2">⚠️ Please select a size before adding to cart.</p>
            )}
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-3">Quantity</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-green-500 transition"
              >
                <Minus size={16} />
              </button>
              <span className="text-xl font-bold w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-green-500 transition"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <button
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-lg transition ${
                addedToCart
                  ? "bg-green-500 text-white"
                  : "bg-green-700 text-white hover:bg-green-600"
              }`}
            >
              {addedToCart ? (
                <>
                  <CheckCircle size={20} /> Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingCart size={20} /> Add to Cart
                </>
              )}
            </button>
            <button className="flex-1 py-4 rounded-2xl font-bold text-lg border-2 border-green-700 text-green-700 hover:bg-green-50 transition">
              Buy Now
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center text-center p-3 bg-gray-50 rounded-xl">
              <Truck size={20} className="text-green-600 mb-1" />
              <span className="text-xs text-gray-600 font-medium">Free Shipping</span>
              <span className="text-xs text-gray-400">Over $50</span>
            </div>
            <div className="flex flex-col items-center text-center p-3 bg-gray-50 rounded-xl">
              <Shield size={20} className="text-green-600 mb-1" />
              <span className="text-xs text-gray-600 font-medium">Authentic</span>
              <span className="text-xs text-gray-400">100% Official</span>
            </div>
            <div className="flex flex-col items-center text-center p-3 bg-gray-50 rounded-xl">
              <RotateCcw size={20} className="text-green-600 mb-1" />
              <span className="text-xs text-gray-600 font-medium">Easy Return</span>
              <span className="text-xs text-gray-400">30 Days</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
