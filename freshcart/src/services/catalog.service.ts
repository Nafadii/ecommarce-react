import { apiFetch } from "@/lib/api";
import {
  Brand,
  Category,
  PaginatedResponse,
  Product,
  SingleResponse,
  Subcategory,
} from "@/types/catalog";

export const catalogService = {
  // 1. Products
  getProducts: (queryString: string = "") =>
    apiFetch<PaginatedResponse<Product>>(
      `/products${queryString ? `?${queryString}` : ""}`
    ),

  getProductById: (id: string) =>
    apiFetch<SingleResponse<Product>>(`/products/${id}`),

  // 2. Categories & Subcategories
  getCategories: () => apiFetch<PaginatedResponse<Category>>("/categories"),

  getCategoryById: (id: string) =>
    apiFetch<SingleResponse<Category>>(`/categories/${id}`),

  getSubcategoriesByCategory: (categoryId: string) =>
    apiFetch<PaginatedResponse<Subcategory>>(
      `/categories/${categoryId}/subcategories`
    ),

  // 3. Brands
  getBrands: () => apiFetch<PaginatedResponse<Brand>>("/brands"),

  getBrandById: (id: string) =>
    apiFetch<SingleResponse<Brand>>(`/brands/${id}`),
};