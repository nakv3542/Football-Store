import Link from "next/link";
import { ShoppingBag, Truck, Shield, RotateCcw } from "lucide-react";

const categories = [
  {
    name: "Jerseys",
    slug: "jersey",
    image: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=400",
    description: "Official club & national team jerseys",
    count: "200+ items",
  },
  {
    name: "Football Shoes",
    slug: "shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    description: "Boots for every surface",
    count: "150+ items",
  },
  {
    name: "Accessories",
    slug: "accessories",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400",
    description: "Gloves, balls, shin guards & more",
    count: "300+ items",
  },
];

const featuredProducts = [
  {
    id: "1",
    name: "FC Barcelona Home Jersey 2025/26",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400",
    category: "Jersey",
    badge: "New",
  },
  {
    id: "2",
    name: "Nike Mercurial Superfly 10",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    category: "Shoes",
    badge: "Best Seller",
  },
  {
    id: "3",
    name: "Real Madrid Away Jersey 2025/26",
    price: 84.99,
    image: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=400",
    category: "Jersey",
    badge: "Hot",
  },
  {
    id: "4",
    name: "Adidas Predator Elite FG",
    price: 219.99,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400",
    category: "Shoes",
    badge: "Sale",
  },
];

const features = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over $50" },
  { icon: Shield, title: "100% Authentic", desc: "Official licensed products" },
  { icon: RotateCcw, title: "Easy Returns", desc: "30-day return policy" },
  { icon: ShoppingBag, title: "Secure Payment", desc: "SSL encrypted checkout" },
];

export default function HomePage() {
  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="relative bg-gradient-to-br from-green-800 via-green-700 to-green-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1508098682722-e99c643e7f0d?w=1200')", backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="relative max-w-7xl mx-auto px-4 py-24 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 text-center md:text-left">
            <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              New Season 2025/26
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold mt-4 mb-6 leading-tight">
              Gear Up For <br />
              <span className="text-yellow-400">The Beautiful Game</span>
            </h1>
            <p className="text-lg text-green-100 mb-8 max-w-md">
              Shop official jerseys, boots, and accessories from the world's top clubs and brands.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/products"
                className="bg-yellow-400 text-black font-bold px-8 py-3 rounded-full hover:bg-yellow-300 transition text-center">
                Shop Now
              </Link>
              <Link href="/categories/jersey"
                className="border-2 border-white text-white font-bold px-8 py-3 rounded-full hover:bg-white hover:text-green-700 transition text-center">
                View Jerseys
              </Link>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500"
              alt="Football gear"
              className="w-80 h-80 object-cover rounded-full border-8 border-green-500 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* ===== FEATURES BAR ===== */}
      <section className="bg-gray-900 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f) => (
            <div key={f.title} className="flex items-center gap-3 p-3">
              <f.icon size={28} className="text-green-400 shrink-0" />
              <div>
                <p className="font-semibold text-sm">{f.title}</p>
                <p className="text-xs text-gray-400">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-gray-900">Shop by Category</h2>
          <p className="text-gray-500 mt-2">Everything you need for the beautiful game</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/categories/${cat.slug}`}
              className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <span className="text-xs bg-green-500 px-2 py-0.5 rounded-full">{cat.count}</span>
                <h3 className="text-2xl font-bold mt-1">{cat.name}</h3>
                <p className="text-sm text-gray-300">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-4xl font-extrabold text-gray-900">Featured Products</h2>
              <p className="text-gray-500 mt-1">Handpicked for the season</p>
            </div>
            <Link href="/products"
              className="text-green-700 font-semibold hover:underline hidden md:block">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}
                className="bg-white rounded-2xl shadow hover:shadow-lg transition group overflow-hidden">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {product.badge}
                  </span>
                </div>
                <div className="p-4">
                  <span className="text-xs text-gray-400 uppercase">{product.category}</span>
                  <h3 className="font-semibold text-gray-800 mt-1 text-sm leading-tight">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-green-700 font-bold text-lg">
                      ${product.price}
                    </span>
                    <button className="bg-green-700 text-white text-xs px-3 py-1.5 rounded-full hover:bg-green-600 transition">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Link href="/products" className="text-green-700 font-semibold hover:underline">
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== PROMO BANNER ===== */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-green-700 to-green-900 rounded-3xl p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-green-300 font-semibold uppercase tracking-widest text-sm">Limited Time Offer</p>
            <h2 className="text-4xl font-extrabold mt-1">Get 20% OFF</h2>
            <p className="text-green-200 mt-2">On all jerseys this week. Use code <span className="font-bold text-yellow-400">GOAL20</span></p>
          </div>
          <Link href="/categories/jersey"
            className="bg-yellow-400 text-black font-bold px-8 py-3 rounded-full hover:bg-yellow-300 transition whitespace-nowrap">
            Claim Offer
          </Link>
        </div>
      </section>
    </div>
  );
}
