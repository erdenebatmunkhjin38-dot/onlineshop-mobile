import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

/** State-ийн жишээ: товч дарах бүрт тоо өөрчлөгдөж компонент дахин render хийгдэнэ. */
export function QuantityPicker() {
  const [quantity, setQuantity] = useState(1);

  return (
    <View style={styles.row}>
      <Button
        title="−"
        disabled={quantity <= 1}
        onPress={() => setQuantity(q => q - 1)}
      />
      <Text style={styles.value}>{quantity}</Text>
      <Button title="+" onPress={() => setQuantity(q => q + 1)} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  value: { fontSize: 18, minWidth: 24, textAlign: 'center' },
});
