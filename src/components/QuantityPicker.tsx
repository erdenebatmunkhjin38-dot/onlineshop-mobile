import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

type QuantityPickerProps = {
  /** Дээд хязгаар. Өгөхгүй бол хязгааргүй. */
  max?: number;
};

/** State-ийн жишээ: товч дарах бүрт тоо өөрчлөгдөж компонент дахин render хийгдэнэ. */
export function QuantityPicker({ max = Infinity }: QuantityPickerProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <View style={styles.row}>
      <Button
        title="−"
        disabled={quantity <= 1}
        onPress={() => setQuantity(q => q - 1)}
      />
      <Text style={styles.value}>{quantity}</Text>
      <Button
        title="+"
        disabled={quantity >= max}
        onPress={() => setQuantity(q => Math.min(q + 1, max))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  value: { fontSize: 18, minWidth: 24, textAlign: 'center' },
});
