import { StyleSheet, View } from 'react-native';
 
import type { Product } from '../../api/types';
import { AppText } from '../../components/AppText';
import { ProductImage } from '../../components/ProductImage';
import { formatMoney } from '../../lib/format';
import { radius, spacing, useTheme } from '../../theme';
 
/** Зураг | мэдээлэл — Flexbox row. Лаб 7-д дарахад бүтээгдэхүүний дэлгэц нээгддэг болно. */
export function ProductCard({ product }: { product: Product }) {
  const theme = useTheme();
 
  return (
    <View style={[styles.row, { backgroundColor: theme.card }]}>
      <ProductImage url={product.imageUrl} size={72} />
      <View style={styles.info}>
        <AppText numberOfLines={2}>{product.name}</AppText>
        <AppText variant="caption" tone="muted" numberOfLines={1}>
          {product.category.name}
        </AppText>
        <View style={styles.priceRow}>
          <AppText variant="subtitle">{formatMoney(product.price)}</AppText>
          {!product.inStock && (
            <AppText variant="caption" tone="danger">
              Дууссан
            </AppText>
          )}
        </View>
      </View>
    </View>
  );
}
 
const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', // зураг | мэдээлэл
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
  },
  info: { flex: 1, gap: 2 }, // үлдсэн өргөнийг эзэлнэ
  priceRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
});
