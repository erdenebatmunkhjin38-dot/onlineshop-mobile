import { StyleSheet, Text, View } from 'react-native';

import type { Product } from '../../api/types';
import { formatMoney } from '../../lib/format';

// Props-ийн хэлбэрийг төрлөөр тодорхойлно
type ProductCardProps = {
  product: Product;
};

/** Нэг бүтээгдэхүүний карт (статик). Лаб 4-д Flexbox, theme нэмнэ. */
export function ProductCard({ product }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{product.name}</Text>
      <Text>{product.category.name}</Text>
      <Text style={styles.price}>{formatMoney(product.price)}</Text>
      {/* Нөхцөлт render: нөөц дууссан үед л харагдана */}
      {!product.inStock && <Text style={styles.soldOut}>Дууссан</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, backgroundColor: '#F0F0F3' },
  name: { fontSize: 16, fontWeight: '600' },
  price: { fontWeight: '700' },
  soldOut: { color: '#DC3E42' },
});
