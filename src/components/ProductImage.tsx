import { Image, StyleSheet, View } from 'react-native';
 
import { imageUri } from '../lib/api-client';
import { radius, useTheme } from '../theme';
 
type ProductImageProps = {
  url: string | null;
  /** Тоо бол дөрвөлжин (px), 'full' бол дэлгэцийн өргөнөөр */
  size: number | 'full';
};
 
/** Бүтээгдэхүүний зураг. Зураггүй бол саарал дөрвөлжин харагдана. */
export function ProductImage({ url, size }: ProductImageProps) {
  const theme = useTheme();
  const uri = imageUri(url);
  const sizeStyle =
    size === 'full' ? styles.full : { width: size, height: size };
 
  return (
    <View style={[styles.image, sizeStyle, { backgroundColor: theme.border }]}>
      {uri && (
        <Image
          source={{ uri }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
        />
      )}
    </View>
  );
}
 
const styles = StyleSheet.create({
  image: { borderRadius: radius.sm, overflow: 'hidden' },
  full: { width: '100%', aspectRatio: 1 },
});
