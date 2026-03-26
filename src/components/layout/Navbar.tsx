"use client";
import Link from "next/link";
import { useState } from "react";
import { ShoppingCart, Menu, X, Search } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import CartDrawer from "@/components/cart/CartDrawer";
import { useSession, signOut } from "next-auth/react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Jerseys", href: "/categories/jersey" },
  { label: "Shoes", href: "/categories/shoes" },
  { label: "Accessories", href: "/categories/accessories" },
  { label: "All Products", href: "/products" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems);
  const { data: session } = useSession();
  return (
    <>
    
      <nav className="bg-green-700 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="text-2xl font-extrabold tracking-tight">
            ⚽ FootballZone
          </Link>
          <ul className="hidden md:flex gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-green-200 transition">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <Link href="/search" className="hover:text-green-200">
              <Search size={20} />
            </Link>
              {session ? (
    <div className="flex items-center gap-3">
      <span className="text-sm font-semibold bg-white text-green-700 px-3 py-1.5 rounded-full">
        {session.user.role === "admin" ? "Admin" : "Hi, " + session.user.name}
      </span>
      <button
        onClick={() => signOut({ callbackUrl: "/" })}
        className="bg-red-500 text-white font-semibold text-sm px-4 py-1.5 rounded-full hover:bg-red-600 transition"
      >
        Logout
      </button>
    </div>
  ) : (
    <Link
      href="/login"
      className="hidden md:block bg-white text-green-700 font-semibold text-sm px-4 py-1.5 rounded-full hover:bg-green-100 transition"
    >
      Login
    </Link>
  )}
            <button
              onClick={() => setCartOpen(true)}
              className="relative hover:text-green-200"
            >
              <ShoppingCart size={22} />
              {totalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {totalItems()}
                </span>
              )}
            </button>
            <Link
              href="/login"
              className="hidden md:block bg-white text-green-700 font-semibold text-sm px-4 py-1.5 rounded-full hover:bg-green-100 transition"
            >
              Login
            </Link>
            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        
        {menuOpen && (
          <div className="md:hidden bg-green-800 px-4 pb-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 text-sm hover:text-green-200"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/login" className="block py-2 text-sm hover:text-green-200">
              Login
            </Link>
          </div>
        )}
      </nav>
      

      {/* Cart Drawer */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
    
  );
  
}
