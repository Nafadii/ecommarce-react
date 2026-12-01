"use client";

import { useCart } from "@/hooks/useCommerce";
import Image from "next/image";
import Link from "next/link";
import {
  Loader2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  ArrowRight,
} from "lucide-react";

export default function CartPage() {
  const {
    cart,
    numOfCartItems,
    isLoading,
    updateCount,
    removeItem,
    clearCart,
  } = useCart();

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-green-600" />
      </div>
    );
  }

  if (!cart || cart.products.length === 0) {
    return (
      <div className="max-w-xl mx-auto text-center py-20 px-4">
        <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Your Cart is Empty
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          Looks like you haven&apos;t added anything to your cart yet.
        </p>
        <Link
          href="/products"
          className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2.5 rounded-lg transition"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
          <p className="text-sm text-gray-500">
            {numOfCartItems} items in your cart
          </p>
        </div>

        <button
          onClick={() => clearCart()}
          className="text-sm text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg font-medium flex items-center gap-1.5 transition cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {cart.products.map((item) => (
            <div
              key={item._id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-lg bg-gray-50 overflow-hidden shrink-0">
                  <Image
                    src={item.product.imageCover}
                    alt={item.product.title}
                    fill
                    sizes="80px"
                    className="object-contain p-1"
                  />
                </div>
                <div>
                  <Link
                    href={`/products/${item.product._id}`}
                    className="font-semibold text-gray-900 hover:text-green-600 line-clamp-1"
                  >
                    {item.product.title}
                  </Link>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {item.product.category?.name}
                  </p>
                  <p className="text-sm font-bold text-green-600 mt-1">
                    {item.price} EGP
                  </p>
                </div>
              </div>

              {/* Quantity Controls & Remove */}
              <div className="flex items-center justify-between sm:justify-end gap-4">
                <div className="flex items-center border border-gray-200 rounded-lg">
                  <button
                    onClick={() =>
                      item.count > 1
                        ? updateCount({
                            productId: item.product._id,
                            count: item.count - 1,
                          })
                        : removeItem(item.product._id)
                    }
                    className="p-2 text-gray-600 hover:text-green-600 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-sm font-semibold">
                    {item.count}
                  </span>
                  <button
                    onClick={() =>
                      updateCount({
                        productId: item.product._id,
                        count: item.count + 1,
                      })
                    }
                    className="p-2 text-gray-600 hover:text-green-600 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => removeItem(item.product._id)}
                  className="p-2 text-gray-400 hover:text-red-500 transition cursor-pointer"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Order Summary
            </h2>
            <div className="space-y-2 text-sm border-b border-gray-100 pb-4 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{cart.totalCartPrice} EGP</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
            </div>
            <div className="flex justify-between text-base font-bold text-gray-900 mb-6">
              <span>Total</span>
              <span>{cart.totalCartPrice} EGP</span>
            </div>

            <Link
              href="/checkout"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
