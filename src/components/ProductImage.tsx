import { Image, StyleSheet, View } from 'react-native';
 
import { radius, useTheme } from '../theme';
 
type ProductImageProps = {
  /** Одоогоор бүтэн хаяг. Лаб 8-д backend-ийн /uploads/... хаягийг imageUri()-ээр хувиргана. */
  url: string | null;
  size: number | 'full';
};
 
/** Бүтээгдэхүүний зураг. Зураггүй бол саарал дөрвөлжин. */
export function ProductImage({ url, size }: ProductImageProps) {
  const theme = useTheme();
  const sizeStyle = size === 'full' ? styles.full : { width: size, height: size };
 
  return (
    <View style={[styles.image, sizeStyle, { backgroundColor: theme.border }]}>
      {url && (
        <Image source={{ uri: url }} style={StyleSheet.absoluteFill} resizeMode="cover" />
      )}
    </View>
  );
}
 
const styles = StyleSheet.create({
  image: { borderRadius: radius.sm, overflow: 'hidden' },
  full: { width: '100%', aspectRatio: 1 },
});

