/**
 * Backend-ийн DTO-уудын TypeScript хувилбар (mn.onlineshop.dto.*).
 * Backend-ийн record өөрчлөгдвөл энд мөн өөрчилнө.
 * OpenAPI-аас автоматаар үүсгэх боломжтой: npx openapi-typescript http://localhost:8080/v3/api-docs
 */

export type PageResponse<T> = {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
};

/** Backend-ийн нэгдсэн алдааны хариу (exception/ApiError.java). */
export type ApiErrorBody = {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  fieldErrors?: Record<string, string>;
};

// ---------- Auth ----------

export type LoginRequest = { username: string; password: string };

export type RegisterRequest = {
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
};

export type TokenResponse = {
  accessToken: string;
  tokenType: 'Bearer';
  expiresIn: number;
  refreshToken: string;
  refreshExpiresIn: number;
};

export type User = {
  id: number;
  username: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  enabled: boolean;
  roles: string[];
  createdAt: string;
};

export type CustomerProfile = {
  id: number;
  userId: number | null;
  fullName: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
};

export type CustomerProfileRequest = Omit<CustomerProfile, 'id' | 'userId'>;

// ---------- Каталог ----------

export type Category = { id: number; name: string; description: string | null };

export type Product = {
  id: number;
  name: string;
  description: string;
  /** BigDecimal → JSON тоо */
  price: number;
  stockQuantity: number;
  inStock: boolean;
  /** `/uploads/...` (энэ сервер) эсвэл `https://...` (гадаад). imageUri()-ээр бүтэн хаяг болгоно. */
  imageUrl: string | null;
  active: boolean;
  category: Category;
  createdAt: string;
  updatedAt: string;
};

export type ProductQuery = {
  name?: string;
  categoryId?: number;
  page?: number;
  size?: number;
  sort?: string;
};

// ---------- Сагс ----------

export type CartItem = {
  productId: number;
  productName: string;
  imageUrl: string | null;
  unitPrice: number;
  quantity: number;
  subtotal: number;
  stockQuantity: number;
  /** false бол худалдаанаас хасагдсан эсвэл нөөц хүрэлцэхгүй */
  available: boolean;
};

export type Cart = {
  items: CartItem[];
  totalQuantity: number;
  totalAmount: number;
  checkoutReady: boolean;
};

export type CheckoutRequest = {
  shippingAddress?: string;
  shippingCity?: string;
  phone?: string;
};

// ---------- Захиалга ----------

/** PENDING → PAID → SHIPPED → DELIVERED; PENDING/PAID → CANCELLED */
export type OrderStatus =
  | 'PENDING'
  | 'PAID'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED';

export type OrderItem = {
  productId: number;
  productName: string;
  /** Захиалах үеийн үнэ (хожим бүтээгдэхүүний үнэ өөрчлөгдсөн ч энэ хэвээр) */
  unitPrice: number;
  quantity: number;
  subtotal: number;
};

export type Order = {
  id: number;
  /** ж: ORD-20261116-K7Q2MX */
  orderNumber: string;
  status: OrderStatus;
  totalAmount: number;
  customerId: number;
  customerName: string;
  shippingAddress: string;
  shippingCity: string | null;
  phone: string;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
};
