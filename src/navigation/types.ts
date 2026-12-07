import type { NavigatorScreenParams } from '@react-navigation/native';
 
/** Доод цэсний 4 таб (undefined = параметргүй) */
export type TabParamList = {
  Catalog: undefined;
  Cart: undefined;
  Orders: undefined;
  Profile: undefined;
};
 
/** Таб-уудын дээр нээгдэх дэлгэцүүд. Лаб бүрт шинэ дэлгэц нэмэгдэнэ. */
export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>;
  Product: { id: number; name: string };
};
 
// useNavigation()-ийг хаана ч дуудсан төрөлтэй болгоно
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
