// ============================================================
// PRODUCT TYPES
// ============================================================
export interface ProductRating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRating;
}

export type SortOrder = 'asc' | 'desc';

export interface ProductsPageSearchParams {
  sort?: SortOrder;
  page?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  search?: string;
}

// ============================================================
// CART TYPES
// ============================================================
export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

// ============================================================
// AUTH TYPES
// ============================================================
export interface AuthState {
  token: string | null;
  user: { username: string } | null;
  isLoading: boolean;
  error: string | null;
}

// ============================================================
// API TYPES
// ============================================================
export interface ApiError {
  message: string;
  status?: number;
}

export interface ApiResponse<T> {
  data: T | null;
  error: ApiError | null;
}
