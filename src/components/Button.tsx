import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { radius, spacing, useTheme } from '../theme';

type ButtonProps = {
  title: string;
  onPress: () => void;
  /** primary — гол үйлдэл, secondary — туслах, danger — устгах/цуцлах */
  variant?: 'primary' | 'secondary' | 'danger';
  /** sm — жижиг (картан дотор), md — энгийн */
  size?: 'sm' | 'md';
  loading?: boolean;
  disabled?: boolean;
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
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
        styles[size],
        { backgroundColor },
        (pressed || isDisabled) && styles.dimmed,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={color} />
      ) : (
        <Text style={[styles.title, size === 'sm' && styles.titleSm, { color }]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sm: { minHeight: 36, paddingHorizontal: spacing.md },
  md: { minHeight: 48, paddingHorizontal: spacing.lg },
  title: { fontSize: 16, fontWeight: '600' },
  titleSm: { fontSize: 14 },
  dimmed: { opacity: 0.6 },
});
