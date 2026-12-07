import { SafeAreaView, StyleSheet, Text } from 'react-native';
 
import type { Product } from './src/api/types';
import { formatDate, formatMoney, formatRelative } from './src/lib/format';

 
// Түр жишээ өгөгдөл: Product төрөлтэй тул буруу талбар бичвэл TS алдаа өгнө
const sample: Pick<Product, 'name' | 'price' | 'createdAt'> = {
  name: 'ThinkPad X1 Carbon',
  price: 3299000,
  createdAt: '2026-11-17T10:30:00',
};
 
function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{sample.name}</Text>
      <Text>{formatMoney(sample.price)}</Text>
      <Text>{formatDate(sample.createdAt)}</Text>
            <Text>{formatMoney(-5000)}</Text>
      <Text>{formatRelative(new Date(Date.now() - 5 * 60000).toISOString())}</Text>
      <Text>{formatRelative(new Date(Date.now() - 26 * 3600000).toISOString())}</Text>
    </SafeAreaView>
  );
}
 
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4 },
  title: { fontSize: 20, fontWeight: '700' },
});
 
export default App;
