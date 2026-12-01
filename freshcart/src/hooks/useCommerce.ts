"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { commerceService } from "@/services/commerce.service";
import { getCookie } from "cookies-next";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";

const subscribeToAuth = (onChange: () => void) => {
  window.addEventListener("auth-change", onChange);
  return () => window.removeEventListener("auth-change", onChange);
};
const getTokenSnapshot = () => !!getCookie("userToken");
const getServerTokenSnapshot = () => false;

export function useCart() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const hasToken = useSyncExternalStore(
    subscribeToAuth,
    getTokenSnapshot,
    getServerTokenSnapshot,
  );

  const cartQuery = useQuery({
    queryKey: ["cart"],
    queryFn: commerceService.getCart,
    enabled: hasToken,
    retry: false,
  });

  const addMutation = useMutation({
    mutationFn: (productId: string) => {
      if (!getCookie("userToken")) {
        router.push("/login");
        throw new Error("Please log in first");
      }
      return commerceService.addToCart(productId);
    },
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      const total = res.data.products.reduce(
        (sum, item) => sum + item.count,
        0,
      );
      toast.success(`Added to cart (${total} items)`);
    },
    onError: (err: unknown) => {
      toast.error(err instanceof Error ? err.message : "Failed to add to cart");
    },
  });

  const updateCountMutation = useMutation({
    mutationFn: ({ productId, count }: { productId: string; count: number }) =>
      commerceService.updateCartItemCount(productId, count),
    onSuccess: (res) => {
      queryClient.setQueryData(["cart"], res);
      toast.success("Quantity updated");
    },
    onError: (err: unknown) => {
      toast.error(
        err instanceof Error ? err.message : "Failed to update quantity",
      );
    },
  });

  const removeMutation = useMutation({
    mutationFn: (productId: string) =>
      commerceService.removeCartItem(productId),
    onSuccess: (res) => {
      queryClient.setQueryData(["cart"], res);
      toast.success("Item removed from cart");
    },
    onError: (err: unknown) => {
      toast.error(err instanceof Error ? err.message : "Failed to remove item");
    },
  });

  const clearMutation = useMutation({
    mutationFn: commerceService.clearCart,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Cart cleared");
    },
  });

  const totalItemsCount =
    cartQuery.data?.data?.products.reduce((sum, item) => sum + item.count, 0) ||
    0;

  return {
    cart: cartQuery.data?.data,
    cartId: cartQuery.data?.cartId || cartQuery.data?.data?._id,
    numOfCartItems: totalItemsCount,
    isLoading: cartQuery.isLoading,
    addToCart: addMutation.mutate,
    isAdding: addMutation.isPending,
    updateCount: updateCountMutation.mutate,
    removeItem: removeMutation.mutate,
    clearCart: clearMutation.mutate,
  };
}

export function useWishlist() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const hasToken = useSyncExternalStore(subscribeToAuth, getTokenSnapshot, getServerTokenSnapshot);
  
  const wishlistQuery = useQuery({
    queryKey: ["wishlist"],
    queryFn: commerceService.getWishlist,
    enabled: hasToken,
    retry: false,
  });

  const wishlistIds = wishlistQuery.data?.data?.map((item) => item._id) || [];

  const toggleMutation = useMutation({
    mutationFn: async (productId: string) => {
      if (!getCookie("userToken")) {
        router.push("/login");
        throw new Error("Please log in first");
      }
      const isCurrentlyWishlisted = wishlistIds.includes(productId);
      return isCurrentlyWishlisted
        ? commerceService.removeFromWishlist(productId)
        : commerceService.addToWishlist(productId);
    },
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
      toast.success(res.message || "Wishlist updated");
    },
    onError: (err: unknown) => {
      toast.error(err instanceof Error ? err.message : "Action failed");
    },
  });

  return {
    wishlistItems: wishlistQuery.data?.data || [],
    wishlistCount: wishlistQuery.data?.count || 0,
    wishlistIds,
    isLoading: wishlistQuery.isLoading,
    toggleWishlist: toggleMutation.mutate,
  };
}
