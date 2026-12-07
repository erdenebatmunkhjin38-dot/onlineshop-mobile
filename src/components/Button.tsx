import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
 
import { radius, spacing, useTheme } from '../theme';
 
type ButtonProps = {
  title: string;
  onPress: () => void;
  /** primary — гол үйлдэл, secondary — туслах, danger — устгах/цуцлах */
  variant?: 'primary' | 'secondary' | 'danger';
  loading?: boolean;
  disabled?: boolean;
};
 
export function Button({
  title,
  onPress,
  variant = 'primary',
  loading,
  disabled,
}: ButtonProps) {
  const theme = useTheme();
  const isDisabled = disabled || loading;
 
  const backgroundColor = {
    primary: theme.primary,
    secondary: theme.card,
    danger: theme.card,
  }[variant];
  const color = {
    primary: '#FFFFFF',
    secondary: theme.text,
    danger: theme.danger,
  }[variant];
 
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor },
        (pressed || isDisabled) && styles.dimmed,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={color} />
      ) : (
        <Text style={[styles.title, { color }]}>{title}</Text>
      )}
    </Pressable>
  );
}
 
const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 16, fontWeight: '600' },
  dimmed: { opacity: 0.6 },
});
