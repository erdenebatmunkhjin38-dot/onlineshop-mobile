import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
 
import { radius, spacing, useTheme } from '../theme';
import { AppText } from './AppText';
 
type TextFieldProps = TextInputProps & {
  label?: string;
  /** Backend-ийн fieldErrors-оос ирсэн алдааны текст */
  error?: string;
};
 
export function TextField({ label, error, style, ...rest }: TextFieldProps) {
  const theme = useTheme();
 
  return (
    <View style={styles.wrapper}>
      {label && (
        <AppText variant="caption" tone="muted">
          {label}
        </AppText>
      )}
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={theme.textSecondary}
        style={[
          styles.input,
          {
            backgroundColor: theme.card,
            color: theme.text,
            borderColor: error ? theme.danger : theme.card,
          },
          style,
        ]}
        {...rest}
      />
      {error && (
        <AppText variant="caption" tone="danger">
          {error}
        </AppText>
      )}
    </View>
  );
}
 
const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs },
  input: {
    minHeight: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    fontSize: 16,
  },
});
