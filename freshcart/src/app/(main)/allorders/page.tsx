"use client";

import { useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCookie } from "cookies-next";
import { orderService } from "@/services/order.service";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Clock, Loader2, Package } from "lucide-react";

const subscribe = () => () => {};

function getClientUserId(): string | null {
  try {
    const token = getCookie("userToken");
    if (!token || typeof token !== "string") return null;
    const payloadBase64 = token.split(".")[1];
    const decoded = JSON.parse(atob(payloadBase64));
    return decoded.id || null;
  } catch {
    return null;
  }
}

export default function AllOrdersPage() {
  const userId = useSyncExternalStore(subscribe, getClientUserId, () => null);

  const { data: orders, isLoading } = useQuery({
    queryKey: ["orders", userId],
    queryFn: () => orderService.getUserOrders(userId!),
    enabled: !!userId,
  });

  if (!userId || isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-green-600" />
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="max-w-xl mx-auto text-center py-20 px-4">
        <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">No Orders Yet</h1>
        <p className="text-sm text-gray-500 mb-6">
          You haven&apos;t placed any orders yet. Start shopping now!
        </p>
        <Link
          href="/products"
          className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2.5 rounded-lg transition"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  const sortedOrders = [...orders].reverse();

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">
          My Orders ({orders.length})
        </h1>
      </div>

      <div className="space-y-5">
        {sortedOrders.map((order) => (
          <div
            key={order._id}
            className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm space-y-4"
          >
            {/* Order Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-3">
              <div>
                <span className="text-xs text-gray-500">Order ID</span>
                <p className="font-bold text-gray-900">#{order.id}</p>
              </div>

              <div>
                <span className="text-xs text-gray-500">Date</span>
                <p className="text-sm font-medium text-gray-800">
                  {new Date(order.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                    order.isPaid
                      ? "bg-green-50 text-green-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {order.isPaid ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" /> Paid (
                      {order.paymentMethodType})
                    </>
                  ) : (
                    <>
                      <Clock className="w-3.5 h-3.5" /> Unpaid (
                      {order.paymentMethodType})
                    </>
                  )}
                </span>

                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">
                  {order.isDelivered ? "Delivered" : "Processing"}
                </span>
              </div>
            </div>

            {/* Order Items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {order.cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-gray-50"
                >
                  <div className="relative w-14 h-14 rounded-lg bg-white overflow-hidden shrink-0">
                    <Image
                      src={item.product.imageCover}
                      alt={item.product.title}
                      fill
                      sizes="56px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-gray-900 line-clamp-1">
                      {item.product.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Qty: {item.count} × {item.price} EGP
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-sm">
              {order.shippingAddress && (
                <p className="text-xs text-gray-500">
                  Deliver to:{" "}
                  <span className="text-gray-700 font-medium">
                    {order.shippingAddress.city}
                  </span>{" "}
                  — {order.shippingAddress.details}
                </p>
              )}
              <p className="font-bold text-gray-900 ml-auto">
                Total:{" "}
                <span className="text-green-600">
                  {order.totalOrderPrice} EGP
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
