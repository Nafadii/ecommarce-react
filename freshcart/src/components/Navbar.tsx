"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { deleteCookie, getCookie } from "cookies-next";
import { useState, useSyncExternalStore } from "react";
import {
  ShoppingCart,
  Heart,
  User,
  LogOut,
  Menu,
  X,
  ShoppingBag,
} from "lucide-react";
import { toast } from "sonner";
import { useCart, useWishlist } from "@/hooks/useCommerce";

const subscribeToAuthChanges = (onChange: () => void) => {
  window.addEventListener("auth-change", onChange);
  return () => window.removeEventListener("auth-change", onChange);
};

const getLoggedInSnapshot = () => !!getCookie("userToken");
const getLoggedInServerSnapshot = () => false;

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isLoggedIn = useSyncExternalStore(
    subscribeToAuthChanges,
    getLoggedInSnapshot,
    getLoggedInServerSnapshot,
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const { numOfCartItems } = useCart();
  const { wishlistCount } = useWishlist();

  const handleLogout = () => {
    deleteCookie("userToken");
    window.dispatchEvent(new Event("auth-change"));
    toast.success("Logged out successfully");
    router.push("/login");
    router.refresh();
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/categories", label: "Categories" },
    { href: "/brands", label: "Brands" },
    ...(isLoggedIn ? [{ href: "/allorders", label: "Orders" }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-xl text-gray-900"
        >
          <ShoppingBag className="w-7 h-7 text-green-600" />
          <span>FreshCart</span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition ${
                  active
                    ? "text-green-600"
                    : "text-gray-600 hover:text-green-600"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <Link
                href="/wishlist"
                className="p-2 text-gray-600 hover:text-red-500 transition relative"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link
                href="/cart"
                className="p-2 text-gray-600 hover:text-green-600 transition relative"
              >
                <ShoppingCart className="w-5 h-5" />
                {numOfCartItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-green-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {numOfCartItems}
                  </span>
                )}
              </Link>
              <Link
                href="/profile"
                className="p-2 text-gray-600 hover:text-green-600 transition"
                title="Profile & Security"
              >
                <User className="w-5 h-5" />
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-sm font-medium text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="text-sm font-medium text-gray-700 hover:text-green-600"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="text-sm font-medium bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-gray-700"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-gray-700 hover:text-green-600"
            >
              {link.label}
            </Link>
          ))}
          <hr />
          {isLoggedIn ? (
            <div className="flex items-center justify-between pt-1">
              <div className="flex gap-4">
                <Link href="/wishlist" onClick={() => setMobileOpen(false)}>
                  Wishlist
                </Link>
                <Link href="/cart" onClick={() => setMobileOpen(false)}>
                  Cart
                </Link>
                <Link href="/profile" onClick={() => setMobileOpen(false)}>
                  Profile
                </Link>
              </div>
              <button
                onClick={handleLogout}
                className="text-sm text-red-600 font-medium"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-4">
              <Link href="/login" onClick={() => setMobileOpen(false)}>
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="text-green-600 font-medium"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
