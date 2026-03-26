import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 mt-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-white text-xl font-bold mb-3">⚽ FootballZone</h2>
          <p className="text-sm text-gray-400">
            The best place to shop official football jerseys, boots, and gear.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h3 className="text-white font-semibold mb-3">Shop</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/categories/jersey" className="hover:text-white">Jerseys</Link></li>
            <li><Link href="/categories/shoes" className="hover:text-white">Shoes</Link></li>
            <li><Link href="/categories/accessories" className="hover:text-white">Accessories</Link></li>
            <li><Link href="/products" className="hover:text-white">All Products</Link></li>
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="text-white font-semibold mb-3">Account</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/login" className="hover:text-white">Login</Link></li>
            <li><Link href="/register" className="hover:text-white">Register</Link></li>
            <li><Link href="/orders" className="hover:text-white">My Orders</Link></li>
            <li><Link href="/cart" className="hover:text-white">Cart</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>📍 Phnom Penh, Cambodia</li>
            <li>📧 support@footballzone.com</li>
            <li>📞 +855 12 345 678</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-gray-700 text-center text-sm text-gray-500">
        © 2026 FootballZone. All rights reserved.
      </div>
    </footer>
  );
}
