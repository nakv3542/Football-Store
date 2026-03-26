"use client";
import { use } from "react";
import { products } from "@/lib/products-data";
import ProductCard from "@/components/products/ProductCard";
import Link from "next/link";

const categoryMeta: Record<string, { title: string; description: string; emoji: string }> = {
  jersey: { title: "Football Jerseys", description: "Official club and national team jerseys", emoji: "👕" },
  shoes: { title: "Football Shoes", description: "Boots for every surface and style", emoji: "👟" },
  accessories: { title: "Accessories", description: "Balls, gloves, shin guards & more", emoji: "🧤" },
};

export default function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = use(params);
  const meta = categoryMeta[category] || { title: "Products", description: "", emoji: "⚽" };
  const filtered = products.filter((p) => p.category === category);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-400 mb-6">
        <Link href="/" className="hover:text-green-700">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-700 font-medium">{meta.title}</span>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-900 text-white rounded-2xl p-8 mb-10 flex items-center gap-6">
        <span className="text-6xl">{meta.emoji}</span>
        <div>
          <h1 className="text-4xl font-extrabold">{meta.title}</h1>
          <p className="text-green-200 mt-1">{meta.description} · {filtered.length} items</p>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <p className="text-center text-gray-400 py-20">No products in this category yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
