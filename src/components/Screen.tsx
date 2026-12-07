import type { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
 
import { spacing, useTheme } from '../theme';
 
/**
 * Гүйлгэдэг дэлгэцийн суурь: дэвсгэр өнгө, padding, гар (keyboard)-ын зохицуулалт.
 * Форм болон дэлгэрэнгүй мэдээллийн дэлгэцүүд үүнийг ашиглана.
 * (Урт жагсаалтад ScrollView биш FlatList ашиглана.)
 */
export function Screen({ children }: { children: ReactNode }) {
  const theme = useTheme();
  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled" // гар нээлттэй үед товч дарагдана
      automaticallyAdjustKeyboardInsets // iOS: гар талбарыг далдлахгүй
    >
      {children}
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: spacing.md, gap: spacing.md },
});
