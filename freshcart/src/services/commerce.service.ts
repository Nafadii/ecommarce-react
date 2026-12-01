import { apiFetch } from "@/lib/api";
import {
  CartResponse,
  WishlistMutationResponse,
  WishlistResponse,
} from "@/types/commerce";

export const commerceService = {
  // === Cart Operations ===
  getCart: () =>
    apiFetch<CartResponse>("/cart", {
      requiresAuth: true,
    }),

  addToCart: (productId: string) =>
    apiFetch<CartResponse>("/cart", {
      method: "POST",
      body: JSON.stringify({ productId }),
      requiresAuth: true,
    }),

  updateCartItemCount: (productId: string, count: number) =>
    apiFetch<CartResponse>(`/cart/${productId}`, {
      method: "PUT",
      body: JSON.stringify({ count }),
      requiresAuth: true,
    }),

  removeCartItem: (productId: string) =>
    apiFetch<CartResponse>(`/cart/${productId}`, {
      method: "DELETE",
      requiresAuth: true,
    }),

  clearCart: () =>
    apiFetch<{ message: string }>("/cart", {
      method: "DELETE",
      requiresAuth: true,
    }),

  // === Wishlist Operations ===
  getWishlist: () =>
    apiFetch<WishlistResponse>("/wishlist", {
      requiresAuth: true,
    }),

  addToWishlist: (productId: string) =>
    apiFetch<WishlistMutationResponse>("/wishlist", {
      method: "POST",
      body: JSON.stringify({ productId }),
      requiresAuth: true,
    }),

  removeFromWishlist: (productId: string) =>
    apiFetch<WishlistMutationResponse>(`/wishlist/${productId}`, {
      method: "DELETE",
      requiresAuth: true,
    }),
};