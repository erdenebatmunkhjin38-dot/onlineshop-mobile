import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';

import { AppText } from './src/components/AppText';
import { QuantityPicker } from './src/components/QuantityPicker';
import { MOCK_PRODUCTS } from './src/data/mock-products';
import { ProductCard } from './src/features/catalog/ProductCard';
import { formatMoney } from './src/lib/format';
import { spacing, useTheme } from './src/theme';

const totalCount = MOCK_PRODUCTS.reduce(sum => sum + 1, 0);
const totalPrice = MOCK_PRODUCTS.reduce((sum, p) => sum + p.price, 0);

function App() {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.list}>
        <AppText variant="title">Дэлгүүр</AppText>
        <AppText variant="caption" tone="muted">
          Нийт {totalCount} бүтээгдэхүүн · {formatMoney(totalPrice)}
        </AppText>
        {MOCK_PRODUCTS.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
        <QuantityPicker max={5} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  list: { padding: spacing.md, gap: spacing.sm },
});

export default App;