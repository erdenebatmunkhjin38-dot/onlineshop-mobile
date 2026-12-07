import { SafeAreaView, ScrollView, StyleSheet, Text } from 'react-native';

import { QuantityPicker } from './src/components/QuantityPicker';
import { MOCK_PRODUCTS } from './src/data/mock-products';
import { ProductCard } from './src/features/catalog/ProductCard';

function App() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.list}>
        <Text style={styles.title}>Дэлгүүр</Text>
        {/* Массив → компонентуудын жагсаалт. key заавал! */}
        {MOCK_PRODUCTS.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
        <QuantityPicker />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  list: { padding: 16, gap: 8 },
  title: { fontSize: 24, fontWeight: '700' },
});

export default App;
