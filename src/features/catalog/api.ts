import type {
  Category,
  PageResponse,
  Product,
  ProductQuery,
} from '../../api/types';
import { request } from '../../lib/api-client';
 
export const catalogApi = {
  products: (query: ProductQuery) =>
    request<PageResponse<Product>>('/products', { query }),
  product: (id: number) => request<Product>(`/products/${id}`),
  categories: () => request<Category[]>('/categories'),
};
