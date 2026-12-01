import { getCookie } from "cookies-next";

const BASE_URL = "https://ecommerce.routemisr.com/api/v1";

interface FetchOptions extends RequestInit {
  requiresAuth?: boolean;
}

export async function apiFetch<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { requiresAuth = false, headers, ...restOptions } = options;

  const requestHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...(headers as Record<string, string>),
  };

  if (requiresAuth) {
    const token = getCookie("userToken");
    if (token) {
      requestHeaders["token"] = token as string;
    }
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: requestHeaders,
    ...restOptions,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}