"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/catalog";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useCart, useWishlist } from "@/hooks/useCommerce";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { addToCart } = useCart();
  const { wishlistIds, toggleWishlist } = useWishlist();
  const isWishlisted = wishlistIds.includes(product._id);

  const hasDiscount =
    product.priceAfterDiscount && product.priceAfterDiscount < product.price;

  return (
    <div className="group bg-white border border-gray-100 rounded-xl p-3 shadow-sm hover:shadow-md hover:border-green-200 transition flex flex-col justify-between relative">
      {/* Wishlist Button */}
      <button
        type="button"
        onClick={() => toggleWishlist(product._id)}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 shadow-sm hover:scale-110 transition cursor-pointer"
        title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
      >
        <Heart
          className={`w-4 h-4 ${
            isWishlisted ? "fill-red-500 text-red-500" : "text-gray-500"
          }`}
        />
      </button>

      {/* Product Image & Link */}
      <Link href={`/products/${product._id}`} className="block">
        <div className="relative w-full h-52 mb-3 overflow-hidden rounded-lg bg-gray-50">
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            loading={priority ? "eager" : "lazy"}
            className="object-contain group-hover:scale-105 transition duration-300"
          />
        </div>

        <span className="text-xs font-medium text-green-600">
          {product.category?.name}
        </span>

        <h3
          className="text-sm font-semibold text-gray-900 line-clamp-1 mt-0.5 group-hover:text-green-600 transition"
          title={product.title}
        >
          {product.title}
        </h3>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1.5">
            {hasDiscount ? (
              <>
                <span className="font-bold text-gray-900 text-sm">
                  {product.priceAfterDiscount} EGP
                </span>
                <span className="text-xs text-gray-400 line-through">
                  {product.price}
                </span>
              </>
            ) : (
              <span className="font-bold text-gray-900 text-sm">
                {product.price} EGP
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-xs font-medium text-gray-700">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>{product.ratingsAverage}</span>
          </div>
        </div>
      </Link>

      {/* Add to Cart Button */}
      <button
        type="button"
        onClick={() => addToCart(product._id)}
        className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white text-xs font-semibold py-2.5 rounded-lg flex items-center justify-center gap-1.5 opacity-95 group-hover:opacity-100 transition cursor-pointer"
      >
        <ShoppingCart className="w-4 h-4" />
        <span>Add to Cart</span>
      </button>
    </div>
  );
}
