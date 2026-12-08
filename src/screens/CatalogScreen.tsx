import { useScrollToTop } from '@react-navigation/native';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import type { Category, Product } from '../api/types';
import { AppText } from '../components/AppText';
import { TextField } from '../components/TextField';
import { ProductCard } from '../features/catalog/ProductCard';
import { catalogApi } from '../features/catalog/api';
import { radius, spacing, useTheme } from '../theme';

/**
 * Лаб 6-ийн хайлт, ангилал, эрэмбийг backend-тэй холбосон хувилбар.
 * Шүүлтийг одоо СЕРВЕР хийнэ: name, categoryId, sort-ийг query болгож илгээнэ.
 * (Лаб 9-д hook болгож, хайлтад debounce нэмнэ.)
 */
export function CatalogScreen() {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState<number>();
  const [sort, setSort] = useState<'asc' | 'desc'>();

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Татахыг дахин эхлүүлэх тоолуур (pull-to-refresh)
  const [reloadKey, setReloadKey] = useState(0);

  const listRef = useRef<FlatList<Product>>(null);
  useScrollToTop(listRef);

  // Ангиллууд: анх нэг удаа
  useEffect(() => {
    catalogApi
      .categories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  // Бүтээгдэхүүн: хайлт, ангилал, эрэмбэ өөрчлөгдөх бүрт дахин татна
  useEffect(() => {
    // Хуучин хүсэлтийн хариу шинийхийн дараа ирвэл үл тооно
    let ignore = false;
    setLoading(true);
    setError(null);
    catalogApi
      .products({
        name: search.trim() || undefined,
        categoryId,
        sort: sort ? `price,${sort}` : 'id,desc',
        page: 0,
        size: 20,
      })
      .then(page => {
        if (!ignore) {
          setProducts(page.content);
          setTotal(page.totalElements);
        }
      })
      .catch((e: Error) => {
        if (!ignore) {
          setError(e.message);
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
          setRefreshing(false);
        }
      });
    return () => {
      ignore = true;
    };
  }, [search, categoryId, sort, reloadKey]);

  // Дарах бүрт: эрэмбэгүй → өсөх → буурах → эрэмбэгүй
  const toggleSort = () =>
    setSort(s => (s === undefined ? 'asc' : s === 'asc' ? 'desc' : undefined));
  const sortLabel =
    sort === 'asc' ? 'Үнэ ↑' : sort === 'desc' ? 'Үнэ ↓' : 'Үнэ ↕';

  const onRefresh = () => {
    setRefreshing(true);
    setReloadKey(k => k + 1);
  };

  // Ачаалж байх үед ч хайлтын талбар үлдэнэ (гар хаагдахгүй),
  // тиймээс spinner, алдааг жагсаалтын «хоосон» хэсэгт харуулна.
  const emptyContent = loading ? (
    <ActivityIndicator style={styles.state} />
  ) : error ? (
    <AppText tone="danger" style={styles.state}>
      {error}
    </AppText>
  ) : (
    <AppText tone="muted" style={styles.state}>
      Бүтээгдэхүүн олдсонгүй
    </AppText>
  );

  return (
    <FlatList
      ref={listRef}
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.list}
      keyboardShouldPersistTaps="handled"
      data={loading || error ? [] : products}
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
            {categories.map(c => (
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
          {!loading && !error && (
            <AppText variant="caption" tone="muted">
              {total} бүтээгдэхүүн
            </AppText>
          )}
        </View>
      }
      ListEmptyComponent={emptyContent}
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
  state: { marginTop: spacing.lg, textAlign: 'center' },
});
