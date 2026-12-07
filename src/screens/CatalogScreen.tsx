import { useScrollToTop } from '@react-navigation/native';
import { useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { AppText } from '../components/AppText';
import { TextField } from '../components/TextField';
import type { Product } from '../api/types';
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from '../data/mock-products';
import { ProductCard } from '../features/catalog/ProductCard';
import { radius, spacing, useTheme } from '../theme';

export function CatalogScreen() {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState<number>();
  const [refreshing, setRefreshing] = useState(false);
  // Нэмэлт: үнээр эрэмбэлэх. undefined = эрэмбэлэхгүй
  const [sort, setSort] = useState<'asc' | 'desc'>();

  // Нэмэлт: идэвхтэй байгаа «Дэлгүүр» табыг дахин дарахад жагсаалт дээшээ гүйлгэгдэнэ
  const listRef = useRef<FlatList<Product>>(null);
  useScrollToTop(listRef);

  // Клиент талд шүүнэ (Лаб 8-аас эхлэн сервер шүүнэ)
  const term = search.trim().toLowerCase();
  const filtered = MOCK_PRODUCTS.filter(
    p =>
      p.name.toLowerCase().includes(term) &&
      (categoryId === undefined || p.category.id === categoryId),
  );
  // sort() анхны массивыг өөрчилдөг тул [...] хуулбар дээр эрэмбэлнэ
  const items =
    sort === undefined
      ? filtered
      : [...filtered].sort((a, b) =>
          sort === 'asc' ? a.price - b.price : b.price - a.price,
        );

  // Дарах бүрт: эрэмбэгүй → өсөх → буурах → эрэмбэгүй
  const toggleSort = () =>
    setSort(s => (s === undefined ? 'asc' : s === 'asc' ? 'desc' : undefined));
  const sortLabel =
    sort === 'asc' ? 'Үнэ ↑' : sort === 'desc' ? 'Үнэ ↓' : 'Үнэ ↕';

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800); // сүлжээний хүсэлтийг дуурайна
  };

  return (
    <FlatList
      ref={listRef}
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.list}
      keyboardShouldPersistTaps="handled"
      data={items}
      keyExtractor={product => String(product.id)}
      renderItem={({ item }) => <ProductCard product={item} />}
      ListHeaderComponent={
        <View style={styles.header}>
          <TextField
            placeholder="Бүтээгдэхүүн хайх"
            value={search}
            onChangeText={setSearch}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}
          >
            <Chip
              label="Бүгд"
              selected={categoryId === undefined}
              onPress={() => setCategoryId(undefined)}
            />
            {MOCK_CATEGORIES.map(c => (
              <Chip
                key={c.id}
                label={c.name}
                selected={categoryId === c.id}
                onPress={() => setCategoryId(c.id)}
              />
            ))}
            <Chip
              label={sortLabel}
              selected={sort !== undefined}
              onPress={toggleSort}
            />
          </ScrollView>
          <AppText variant="caption" tone="muted">
            {items.length} бүтээгдэхүүн
          </AppText>
        </View>
      }
      ListEmptyComponent={
        <AppText tone="muted">Бүтээгдэхүүн олдсонгүй</AppText>
      }
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
}

type ChipProps = { label: string; selected: boolean; onPress: () => void };

function Chip({ label, selected, onPress }: ChipProps) {
  const theme = useTheme();
  const backgroundColor = selected ? theme.primary : theme.card;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[styles.chip, { backgroundColor }]}
    >
      <AppText
        variant="caption"
        tone={selected ? undefined : 'muted'}
        style={selected && styles.selectedText}
      >
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  list: { padding: spacing.md, gap: spacing.sm, flexGrow: 1 },
  header: { gap: spacing.md, paddingBottom: spacing.sm },
  chips: { gap: spacing.sm },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
  },
  selectedText: { color: '#FFFFFF' },
});
