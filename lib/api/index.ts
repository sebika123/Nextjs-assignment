import { ApiResponse, ApiError, Product, SortOrder } from "@/lib/types";

const BASE_URL = "https://fakestoreapi.com";

interface FetchOptions extends RequestInit {
  params?: Record<string, string>;
}

/**
 * Reusable API interceptor wrapper.
 * Uses native fetch only — no Axios.
 */
async function apiInterceptor<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<ApiResponse<T>> {
  const { params, ...fetchOptions } = options;

  const url = new URL(`${BASE_URL}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });
  }

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...fetchOptions.headers,
  };

  try {
    const response = await fetch(url.toString(), {
      ...fetchOptions,
      headers,
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      const error: ApiError = {
        message: getErrorMessage(response.status),
        status: response.status,
      };
      return { data: null, error };
    }

    const data: T = await response.json();
    return { data, error: null };
  } catch (err) {
    const error: ApiError = {
      message:
        err instanceof TypeError
          ? "Network error. Please check your connection."
          : "An unexpected error occurred.",
    };
    return { data: null, error };
  }
}

function getErrorMessage(status: number): string {
  if (status === 401) return "Unauthorized. Please log in again.";
  if (status === 404) return "Resource not found.";
  if (status >= 500) return "Server error. Please try again later.";
  return `Request failed with status ${status}.`;
}

// ============================================================
// PRODUCT ENDPOINTS
// ============================================================

export async function getAllProducts(sort?: SortOrder) {
  return apiInterceptor<Product[]>("/products", {
    params: sort ? { sort } : undefined,
  });
}

export async function getProductById(id: number) {
  return apiInterceptor<Product>(`/products/${id}`);
}

export async function getAllCategories() {
  return apiInterceptor<string[]>("/products/categories");
}

export async function loginUser(username: string, password: string) {
  return apiInterceptor<{ token: string }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
    cache: "no-store",
  });
}
