"use client";

import { useState } from "react";
import Image from "next/image";
import { Product } from "@/types/catalog";
import {
  Heart,
  ShoppingCart,
  Star,
  ShieldCheck,
  Truck,
  Plus,
  Minus,
} from "lucide-react";
import { useCart, useWishlist } from "@/hooks/useCommerce";
import { commerceService } from "@/services/commerce.service";
import { useQueryClient } from "@tanstack/react-query";
import { getCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function ProductDetailsView({ product }: { product: Product }) {
  const allImages = [product.imageCover, ...(product.images || [])];
  const [selectedImage, setSelectedImage] = useState(allImages[0]);
  const [quantity, setQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { cart } = useCart();
  const { wishlistIds, toggleWishlist } = useWishlist();
  const isWishlisted = wishlistIds.includes(product._id);

  const queryClient = useQueryClient();
  const router = useRouter();

  const handleAddWithQuantity = async () => {
    if (!getCookie("userToken")) {
      toast.error("Please log in first");
      router.push("/login");
      return;
    }

    setIsSubmitting(true);
    try {
      const addRes = await commerceService.addToCart(product._id);

      const existingItem = cart?.products.find(
        (i) => i.product._id === product._id,
      );
      const targetCount = existingItem
        ? existingItem.count + quantity
        : quantity;

      if (targetCount > 1) {
        const updatedRes = await commerceService.updateCartItemCount(
          product._id,
          targetCount,
        );
        queryClient.setQueryData(["cart"], updatedRes);
      } else {
        queryClient.setQueryData(["cart"], addRes);
      }

      toast.success(`Added ${quantity} item(s) to cart`);
      setQuantity(1); // نرجع العداد لـ 1 بعد الإضافة
    } catch (error: unknown) {
      toast.error(
        error instanceof Error ? error.message : "Failed to add to cart",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
      {/* Images Gallery */}
      <div className="md:col-span-5 flex flex-col gap-3">
        <div className="relative w-full h-96 bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
          <Image
            src={selectedImage}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-contain p-4"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {allImages.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedImage(img)}
              className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 shrink-0 ${
                selectedImage === img ? "border-green-600" : "border-gray-200"
              }`}
            >
              <Image
                src={img}
                alt="thumbnail"
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="md:col-span-7 flex flex-col justify-center">
        <div className="flex items-center gap-2 text-xs font-semibold text-green-600 mb-2">
          <span>{product.category?.name}</span>
          <span>•</span>
          <span>{product.brand?.name}</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
          {product.title}
        </h1>

        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1 text-sm font-semibold text-gray-800">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>{product.ratingsAverage}</span>
            <span className="text-gray-400 font-normal">
              ({product.ratingsQuantity} reviews)
            </span>
          </div>
          <span className="text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-full font-medium">
            In Stock ({product.quantity})
          </span>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          {product.description}
        </p>

        <div className="flex items-baseline gap-3 mb-6">
          {product.priceAfterDiscount ? (
            <>
              <span className="text-3xl font-bold text-gray-900">
                {product.priceAfterDiscount} EGP
              </span>
              <span className="text-lg text-gray-400 line-through">
                {product.price} EGP
              </span>
            </>
          ) : (
            <span className="text-3xl font-bold text-gray-900">
              {product.price} EGP
            </span>
          )}
        </div>

        {/* Standard Quantity Selector + Add to Cart + Wishlist */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          {/* Quantity Counter [- 1 +] */}
          <div className="flex items-center border border-gray-300 rounded-xl h-12">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="px-3.5 h-full text-gray-600 hover:text-green-600 disabled:opacity-40 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-4 font-bold text-gray-900 select-none">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() =>
                setQuantity((q) => Math.min(product.quantity, q + 1))
              }
              disabled={quantity >= product.quantity}
              className="px-3.5 h-full text-gray-600 hover:text-green-600 disabled:opacity-40 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddWithQuantity}
            disabled={isSubmitting}
            type="button"
            className="flex-1 min-w-[180px] h-12 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>{isSubmitting ? "Adding..." : "Add to Cart"}</span>
          </button>

          {/* Wishlist Button */}
          <button
            onClick={() => toggleWishlist(product._id)}
            type="button"
            className="h-12 w-12 flex items-center justify-center border border-gray-300 hover:border-red-500 hover:text-red-500 rounded-xl transition cursor-pointer"
            title="Add to Wishlist"
          >
            <Heart
              className={`w-5 h-5 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`}
            />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-100 text-xs text-gray-600">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-green-600" />
            <span>Fast Delivery Nationwide</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            <span>100% Authentic Products</span>
          </div>
        </div>
      </div>
    </div>
  );
}
