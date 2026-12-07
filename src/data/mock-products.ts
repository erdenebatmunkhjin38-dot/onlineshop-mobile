import type { Category, Product } from '../api/types';

const books: Category = { id: 3, name: 'Ном', description: null };
const laptops: Category = {
  id: 2,
  name: 'Зөөврийн компьютер',
  description: null,
};
const food: Category = { id: 4, name: 'Хүнс', description: null };

/** Backend-гүйгээр UI бүтээх түр өгөгдөл. Лаб 8-д бодит API-гаар солигдоно. */
function product(
  id: number,
  name: string,
  price: number,
  stock: number,
  category: Category,
): Product {
  return {
    id,
    name,
    description: `${name} — жишээ тайлбар`,
    price,
    stockQuantity: stock,
    inStock: stock > 0,
    imageUrl: null,
    active: true,
    category,
    createdAt: '2026-11-01T10:00:00',
    updatedAt: '2026-11-01T10:00:00',
  };
}

export const MOCK_CATEGORIES = [books, laptops, food];

export const MOCK_PRODUCTS: Product[] = [
  product(1, 'Clean Code', 89000, 30, books),
  product(2, 'Spring in Action', 120000, 12, books),
 product(3, 'ThinkPad X1 Carbon Gen 12 Intel Core Ultra 7 32GB RAM 1TB SSD', 5200000, 4, laptops),
  product(4, 'Цэвэр сүү 1л', 4500, 100, food),
  product(5, 'Алим 1кг', 7500, 0, food),
];
