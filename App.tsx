import { SafeAreaView, StyleSheet } from 'react-native';

import { CatalogScreen } from './src/screens/CatalogScreen';

function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <CatalogScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ safe: { flex: 1 } });

export default App;
