import { SafeAreaView, ScrollView, StyleSheet, Text } from 'react-native';

import { QuantityPicker } from './src/components/QuantityPicker';
import { MOCK_PRODUCTS } from './src/data/mock-products';
import { ProductCard } from './src/features/catalog/ProductCard';
import { formatMoney } from './src/lib/format';

// reduce: массивыг нэг утга болгож "хураана". sum нь хуримтлагдсан дүн, 0 нь эхлэх утга.
const totalCount = MOCK_PRODUCTS.reduce(sum => sum + 1, 0);
const totalPrice = MOCK_PRODUCTS.reduce((sum, p) => sum + p.price, 0);

function App() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.list}>
        <Text style={styles.title}>Дэлгүүр</Text>
        <Text style={styles.summary}>
          Нийт {totalCount} бүтээгдэхүүн · {formatMoney(totalPrice)}
        </Text>
        {/* Массив → компонентуудын жагсаалт. key заавал! */}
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
  list: { padding: 16, gap: 8 },
  title: { fontSize: 24, fontWeight: '700' },
  summary: { fontSize: 14, color: '#60646C' },
});

export default App;
