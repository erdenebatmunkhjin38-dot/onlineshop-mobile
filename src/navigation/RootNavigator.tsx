import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
 
import { StateMessage } from '../components/StateMessage';
import { CatalogScreen } from '../screens/CatalogScreen';
import { ProductScreen } from '../screens/ProductScreen';
import type { RootStackParamList, TabParamList } from './types';
 
const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();
 
// Таб-ын дүрс: render дотор бус гадна нь тодорхойлно
const CatalogIcon = () => <Text>🛍️</Text>;
const CartIcon = () => <Text>🛒</Text>;
const OrdersIcon = () => <Text>📦</Text>;
const ProfileIcon = () => <Text>👤</Text>;
 
// Түр дэлгэц: Лаб 11–14-т жинхэнэ дэлгэцээр солигдоно
const Soon = () => <StateMessage kind="empty" message="Удахгүй…" />;
 
function Tabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Catalog" component={CatalogScreen}
        options={{ title: 'Дэлгүүр', tabBarIcon: CatalogIcon }} />
      <Tab.Screen name="Cart" component={Soon}
        options={{ title: 'Сагс', tabBarIcon: CartIcon }} />
      <Tab.Screen name="Orders" component={Soon}
        options={{ title: 'Захиалга', tabBarIcon: OrdersIcon }} />
      <Tab.Screen name="Profile" component={Soon}
        options={{ title: 'Профайл', tabBarIcon: ProfileIcon }} />
    </Tab.Navigator>
  );
}
 
export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerBackTitle: 'Буцах' }}>
      <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
      <Stack.Screen
        name="Product"
        component={ProductScreen}
        options={({ route }) => ({ title: route.params.name })}
      />
    </Stack.Navigator>
  );
}
