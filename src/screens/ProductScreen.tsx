import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useLayoutEffect, useState } from 'react';
import { Pressable, Share } from 'react-native';

import { AppText } from '../components/AppText';
import { ProductImage } from '../components/ProductImage';
import { Screen } from '../components/Screen';
import { StateMessage } from '../components/StateMessage';
import { catalogApi } from '../features/catalog/api';
import type { Product } from '../api/types';
import { formatMoney } from '../lib/format';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Product'>;

export function ProductScreen({ route, navigation }: Props) {
  // Параметрээс зөвхөн id авна. Өгөгдлийг дэлгэц өөрөө олно (Лаб 8-аас API-аас).
  const [p, setP] = useState<Product | null>(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);
  useEffect(() => {
  catalogApi
    .product(route.params.id)
    .then(product => setP(product))
    .catch((e: Error) => setError(e.message))
    .finally(() => setLoading(false));
}, [route.params.id]);
// Нэмэлт: header-ийн баруун талд «Хуваалцах» товч.
  // useLayoutEffect: дэлгэц зурагдахаас өмнө header-ийг тохируулна (анивчихгүй).
  // Hook-ийг заавал доорх `if (!p) return`-аас өмнө дуудна.
  useLayoutEffect(() => {
    if (p) {
      navigation.setOptions({
        headerRight: shareHeader(`${p.name} — ${formatMoney(p.price)}`),
      });
    }
  }, [navigation, p]);
if (loading) {
  return <StateMessage kind="loading" />;
}
if (error) {
  return <StateMessage kind="empty" message={error} />;
}
  if (!p) {
    return <StateMessage kind="empty" message="Бүтээгдэхүүн олдсонгүй" />;
  }

  return (
    <Screen>
      <ProductImage url={p.imageUrl} size="full" />
      <AppText variant="caption" tone="muted">{p.category.name}</AppText>
      <AppText variant="title">{p.name}</AppText>
      <AppText variant="title" tone="primary">{formatMoney(p.price)}</AppText>
      <AppText tone="muted">{p.description}</AppText>
      <AppText tone={p.inStock ? 'muted' : 'danger'}>
        {p.inStock ? `Үлдэгдэл: ${p.stockQuantity}` : 'Дууссан'}
      </AppText>
    </Screen>
  );
}

/**
 * headerRight-д өгөх функцийг дэлгэцийн ГАДНА үүсгэнэ
 * (дэлгэц дотор `() => <ShareButton />` бичвэл ESLint анхааруулна).
 */
const shareHeader = (message: string) => () => <ShareButton message={message} />;

/** Утасны системийн «Хуваалцах» цонхыг нээнэ (Messenger, Gmail, ...). */
function ShareButton({ message }: { message: string }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Хуваалцах"
      hitSlop={8}
      onPress={() => Share.share({ message })}
    >
      <AppText tone="primary">Хуваалцах</AppText>
    </Pressable>
  );
}
