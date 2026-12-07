import { ActivityIndicator, StyleSheet, View } from 'react-native';
 
import { spacing, useTheme } from '../theme';
import { AppText } from './AppText';
 
type StateMessageProps =
  | { kind: 'loading' }
  | { kind: 'empty'; message: string };
 
/** Түр хувилбар. Лаб 9-д алдаа ба «Дахин оролдох» товч нэмэгдэнэ. */
export function StateMessage(props: StateMessageProps) {
  const theme = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {props.kind === 'loading' ? (
        <ActivityIndicator />
      ) : (
        <AppText tone="muted">{props.message}</AppText>
      )}
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg },
});
