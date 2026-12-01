import { apiFetch } from "@/lib/api";
import {
  CashOrderResponse,
  CheckoutSessionResponse,
  Order,
  ShippingAddress,
} from "@/types/order";

export const orderService = {
  createCashOrder: (cartId: string, shippingAddress: ShippingAddress) =>
    apiFetch<CashOrderResponse>(`/orders/${cartId}`, {
      method: "POST",
      body: JSON.stringify({ shippingAddress }),
      requiresAuth: true,
    }),

  createOnlineSession: (
    cartId: string,
    shippingAddress: ShippingAddress,
    returnUrl: string,
  ) =>
    apiFetch<CheckoutSessionResponse>(
      `/orders/checkout-session/${cartId}?url=${encodeURIComponent(returnUrl)}`,
      {
        method: "POST",
        body: JSON.stringify({ shippingAddress }),
        requiresAuth: true,
      },
    ),

  getUserOrders: (userId: string) =>
    apiFetch<Order[]>(`/orders/user/${userId}`),
};
