import { useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
 
import { AppText } from './src/components/AppText';
import { Button } from './src/components/Button';
import { QuantityStepper } from './src/components/QuantityStepper';
import { Screen } from './src/components/Screen';
import { TextField } from './src/components/TextField';
 
function App() {
  const [search, setSearch] = useState('');
  const [quantity, setQuantity] = useState(1);
 
  return (
    <SafeAreaView style={styles.safe}>
      <Screen>
        <TextField
          label="Хайлт"
          placeholder="Бүтээгдэхүүн хайх"
          value={search}
          onChangeText={setSearch}
          autoCorrect={false}
          returnKeyType="search"
        />
        <AppText tone="muted">Та бичсэн: «{search}»</AppText>
 
        {/* Controlled: утга нь App-ийн state-д, Stepper зөвхөн мэдэгдэнэ */}
        <QuantityStepper value={quantity} max={5} onChange={setQuantity} />
 
        <TextField label="Утас" keyboardType="phone-pad" error="Утасны дугаар буруу байна" />
        <Button title="Цэвэрлэх" variant="secondary" onPress={() => setSearch('')} />
      </Screen>
    </SafeAreaView>
  );
}
 
const styles = StyleSheet.create({ safe: { flex: 1 } });
 
export default App;
