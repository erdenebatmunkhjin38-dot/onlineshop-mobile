import type { NativeStackScreenProps } from '@react-navigation/native-stack';
 
import { AppText } from '../components/AppText';
import { ProductImage } from '../components/ProductImage';
import { Screen } from '../components/Screen';
import { StateMessage } from '../components/StateMessage';
import { MOCK_PRODUCTS } from '../data/mock-products';
import { formatMoney } from '../lib/format';
import type { RootStackParamList } from '../navigation/types';
 
type Props = NativeStackScreenProps<RootStackParamList, 'Product'>;
 
export function ProductScreen({ route }: Props) {
  // Параметрээс зөвхөн id авна. Өгөгдлийг дэлгэц өөрөө олно (Лаб 8-аас API-аас).
  const p = MOCK_PRODUCTS.find(item => item.id === route.params.id);
 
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
