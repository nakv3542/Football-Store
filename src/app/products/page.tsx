"use client";
import { useState, useMemo } from "react";
import { products } from "@/lib/products-data";
import ProductCard from "@/components/products/ProductCard";
import { Search, SlidersHorizontal, X } from "lucide-react";

const brands = ["All", "Nike", "Adidas", "Puma"];
const categories = [
  { label: "All", value: "all" },
  { label: "Jerseys", value: "jersey" },
  { label: "Shoes", value: "shoes" },
  { label: "Accessories", value: "accessories" },
];
const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Best Rating", value: "rating" },
];

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [maxPrice, setMaxPrice] = useState(300);
  const [showFilter, setShowFilter] = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];

    if (search) result = result.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    if (selectedCategory !== "all") result = result.filter((p) => p.category === selectedCategory);
    if (selectedBrand !== "All") result = result.filter((p) => p.brand === selectedBrand);
    result = result.filter((p) => p.price <= maxPrice);

    if (sortBy === "price_asc") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "price_desc") result.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [search, selectedCategory, selectedBrand, sortBy, maxPrice]);

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="font-bold text-gray-700 mb-3">Category</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                selectedCategory === cat.value
                  ? "bg-green-700 text-white font-semibold"
                  : "hover:bg-gray-100 text-gray-700"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <h3 className="font-bold text-gray-700 mb-3">Brand</h3>
        <div className="space-y-2">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                selectedBrand === brand
                  ? "bg-green-700 text-white font-semibold"
                  : "hover:bg-gray-100 text-gray-700"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-bold text-gray-700 mb-3">Max Price: <span className="text-green-700">${maxPrice}</span></h3>
        <input
          type="range"
          min={10}
          max={300}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-green-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>$10</span>
          <span>$300</span>
        </div>
      </div>

      {/* Reset */}
      <button
        onClick={() => { setSelectedCategory("all"); setSelectedBrand("All"); setMaxPrice(300); setSearch(""); }}
        className="w-full border border-red-400 text-red-500 py-2 rounded-lg text-sm hover:bg-red-50 transition"
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900">All Products</h1>
        <p className="text-gray-500 mt-1">{filtered.length} products found</p>
      </div>

      {/* Search + Sort Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search jerseys, shoes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <X size={16} />
            </button>
          )}
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <button
          onClick={() => setShowFilter(!showFilter)}
          className="md:hidden flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3 text-sm"
        >
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filter - Desktop */}
        <aside className="hidden md:block w-56 shrink-0">
          <FilterPanel />
        </aside>

        {/* Mobile Filter */}
        {showFilter && (
          <div className="md:hidden fixed inset-0 z-50 bg-black/40" onClick={() => setShowFilter(false)}>
            <div className="absolute right-0 top-0 bottom-0 w-72 bg-white p-6 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-bold text-lg">Filters</h2>
                <button onClick={() => setShowFilter(false)}><X size={20} /></button>
              </div>
              <FilterPanel />
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-5xl mb-4">😔</p>
              <p className="text-lg font-semibold">No products found</p>
              <p className="text-sm">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
