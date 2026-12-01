"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCart } from "@/hooks/useCommerce";
import { orderService } from "@/services/order.service";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Banknote, CreditCard, Loader2, MapPin } from "lucide-react";

const checkoutSchema = z.object({
  details: z.string().min(5, "Please enter full street address & building"),
  phone: z
    .string()
    .regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number"),
  city: z.string().min(2, "City is required"),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { cart, cartId, isLoading: cartLoading } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const queryClient = useQueryClient();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = async (shippingAddress: CheckoutForm) => {
    if (!cartId) {
      toast.error("Your cart is empty");
      return;
    }

    setIsSubmitting(true);
    try {
      if (paymentMethod === "cash") {
        await orderService.createCashOrder(cartId, shippingAddress);
        queryClient.invalidateQueries({ queryKey: ["cart"] });
        toast.success("Order placed successfully!");
        router.push("/allorders");
      } else {
        const res = await orderService.createOnlineSession(
          cartId,
          shippingAddress,
          window.location.origin,
        );
        if (res.session?.url) {
          window.location.assign(res.session.url);
        }
      }
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "Checkout failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-green-600" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Shipping Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="md:col-span-7 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-5"
        >
          <div className="flex items-center gap-2 text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
            <MapPin className="w-5 h-5 text-green-600" />
            <h2>Shipping Address</h2>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              City
            </label>
            <input
              {...register("city")}
              placeholder="e.g. Cairo, Giza, Alexandria"
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
            {errors.city && (
              <p className="text-xs text-red-500 mt-1">{errors.city.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              {...register("phone")}
              placeholder="01012345678"
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
            {errors.phone && (
              <p className="text-xs text-red-500 mt-1">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address Details
            </label>
            <textarea
              {...register("details")}
              rows={3}
              placeholder="Street name, building number, floor, apartment..."
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
            {errors.details && (
              <p className="text-xs text-red-500 mt-1">
                {errors.details.message}
              </p>
            )}
          </div>

          {/* Payment Method Selection */}
          <div className="pt-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Payment Method
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("cash")}
                className={`p-3.5 rounded-xl border-2 flex items-center gap-2.5 text-sm font-semibold transition cursor-pointer ${
                  paymentMethod === "cash"
                    ? "border-green-600 bg-green-50 text-green-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                <Banknote className="w-5 h-5" />
                <span>Cash on Delivery</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`p-3.5 rounded-xl border-2 flex items-center gap-2.5 text-sm font-semibold transition cursor-pointer ${
                  paymentMethod === "card"
                    ? "border-green-600 bg-green-50 text-green-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                <CreditCard className="w-5 h-5" />
                <span>Online (Stripe)</span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !cartId}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : paymentMethod === "cash" ? (
              "Confirm Cash Order"
            ) : (
              "Proceed to Stripe Payment"
            )}
          </button>
        </form>

        {/* Mini Order Summary */}
        <div className="md:col-span-5">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Your Order</h2>
            <div className="divide-y divide-gray-100 max-h-64 overflow-y-auto pr-1">
              {cart?.products.map((item) => (
                <div
                  key={item._id}
                  className="py-2.5 flex justify-between text-sm"
                >
                  <span className="text-gray-700 line-clamp-1 max-w-[70%]">
                    {item.count}x {item.product.title}
                  </span>
                  <span className="font-semibold text-gray-900">
                    {item.price * item.count} EGP
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-3 flex justify-between text-base font-bold text-gray-900">
              <span>Total to Pay</span>
              <span className="text-green-600">
                {cart?.totalCartPrice || 0} EGP
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
