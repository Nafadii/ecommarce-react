"use client";

import { useWishlist } from "@/hooks/useCommerce";
import ProductCard from "@/components/ProductCard";
import { Heart, Loader2 } from "lucide-react";
import Link from "next/link";

export default function WishlistPage() {
  const { wishlistItems, isLoading } = useWishlist();

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-green-600" />
      </div>
    );
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto text-center py-20 px-4">
        <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Your Wishlist is Empty
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          Save items you love here to review or buy them later.
        </p>
        <Link
          href="/products"
          className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2.5 rounded-lg transition"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        My Wishlist ({wishlistItems.length})
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {wishlistItems.map((product, index) => (
          <ProductCard
            key={product._id}
            product={product}
            priority={index < 4}
          />
        ))}
      </div>
    </div>
  );
}
