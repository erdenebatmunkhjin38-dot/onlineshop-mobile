import { StyleSheet, Text, type TextProps } from 'react-native';
 
import { useTheme } from '../theme';
 
type Variant = 'title' | 'subtitle' | 'body' | 'caption';
type Tone = 'default' | 'muted' | 'primary' | 'danger' | 'success';
 
type AppTextProps = TextProps & {
  /** Хэмжээ, жин: title > subtitle > body > caption */
  variant?: Variant;
  /** Өнгө: theme-ээс авна, тиймээс бараан горимд автоматаар тохирно */
  tone?: Tone;
};
 
/**
 * Апп-ын бүх текст энэ компонентоор дамжина.
 * Ингэснээр өнгө, хэмжээг дэлгэц бүрт давтан бичихгүй.
 */
export function AppText({
  variant = 'body',
  tone = 'default',
  style,
  ...rest
}: AppTextProps) {
  const theme = useTheme();
  const color = {
    default: theme.text,
    muted: theme.textSecondary,
    primary: theme.primary,
    danger: theme.danger,
    success: theme.success,
  }[tone];
 
  return <Text style={[styles[variant], { color }, style]} {...rest} />;
}
 
const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700' },
  subtitle: { fontSize: 18, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 22 },
  caption: { fontSize: 14 },
});
