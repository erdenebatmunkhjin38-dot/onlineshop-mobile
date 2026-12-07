import { Pressable, StyleSheet, View } from 'react-native';
 
import { radius, spacing, useTheme } from '../theme';
import { AppText } from './AppText';
 
type QuantityStepperProps = {
  value: number;
  /** Нөөцийн үлдэгдэл: үүнээс их сонгуулахгүй */
  max: number;
  onChange: (next: number) => void;
  disabled?: boolean;
};
 
/** [ − ] 2 [ + ] — тоо ширхэг сонгох. Хамгийн бага нь 1. */
export function QuantityStepper({
  value,
  max,
  onChange,
  disabled,
}: QuantityStepperProps) {
  return (
    <View style={styles.row}>
      <StepButton
        label="−"
        accessibilityLabel="Хасах"
        disabled={disabled || value <= 1}
        onPress={() => onChange(value - 1)}
      />
      <AppText variant="subtitle" style={styles.value}>
        {value}
      </AppText>
      <StepButton
        label="+"
        accessibilityLabel="Нэмэх"
        disabled={disabled || value >= max}
        onPress={() => onChange(value + 1)}
      />
    </View>
  );
}
 
type StepButtonProps = {
  label: string;
  accessibilityLabel: string;
  disabled: boolean;
  onPress: () => void;
};
 
function StepButton({
  label,
  accessibilityLabel,
  disabled,
  onPress,
}: StepButtonProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      onPress={onPress}
      hitSlop={8} // жижиг товчийг дарахад хялбар болгоно
      style={[
        styles.button,
        { backgroundColor: theme.border }, // card дээр ч, дэвсгэр дээр ч харагдана
        disabled && styles.disabled,
      ]}
    >
      <AppText variant="subtitle">{label}</AppText>
    </Pressable>
  );
}
 
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  value: { minWidth: 28, textAlign: 'center' },
  button: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.4 },
});
