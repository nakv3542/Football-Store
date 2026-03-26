"use client";
import Link from "next/link";
import { ShoppingCart, Star } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  brand: string;
  badge?: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  sizes: string[];
};

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: product.sizes[0],
      quantity: 1,
      brand: product.brand,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col">
      <Link href={`/products/${product.id}`} className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-red-500 text-white font-bold px-4 py-2 rounded-full">Out of Stock</span>
          </div>
        )}
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-gray-400 uppercase font-medium">{product.brand} · {product.category}</span>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-gray-800 mt-1 text-sm leading-tight hover:text-green-700 transition line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mt-2">
          <Star size={13} className="text-yellow-400 fill-yellow-400" />
          <span className="text-xs text-gray-600">{product.rating} ({product.reviews})</span>
        </div>
        <div className="flex items-center justify-between mt-auto pt-3">
          <div>
            <span className="text-green-700 font-bold text-lg">${product.price}</span>
            {product.originalPrice && (
              <span className="text-gray-400 text-xs line-through ml-2">${product.originalPrice}</span>
            )}
          </div>
          <button
            onClick={handleAdd}
            disabled={!product.inStock}
            className={`text-white text-xs px-3 py-2 rounded-full transition flex items-center gap-1 disabled:bg-gray-300 disabled:cursor-not-allowed ${
              added ? "bg-green-500" : "bg-green-700 hover:bg-green-600"
            }`}
          >
            <ShoppingCart size={13} />
            {added ? "Added!" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
