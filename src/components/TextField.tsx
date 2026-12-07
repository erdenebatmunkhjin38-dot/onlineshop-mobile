import { useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

import { radius, spacing, useTheme } from '../theme';
import { AppText } from './AppText';

type TextFieldProps = TextInputProps & {
  label?: string;
  /** Backend-ийн fieldErrors-оос ирсэн алдааны текст */
  error?: string;
  /** Утга байгаа үед ✕ цэвэрлэх товч харуулна (iOS: clearButtonMode) */
  clearable?: boolean;
};

export function TextField({
  label,
  error,
  clearable,
  secureTextEntry,
  style,
  ...rest
}: TextFieldProps) {
  const theme = useTheme();
  // Нууц үгийн талбар бол эхэндээ нуусан байна; 👁 дарахад солигдоно
  const [hidden, setHidden] = useState(true);

  const isPassword = secureTextEntry === true;
  const hasValue = (rest.value ?? '').length > 0;
  // iOS-д систем өөрөө ✕ зурна, Android-д бид өөрсдөө зурна
  const showClear = clearable && hasValue && Platform.OS === 'android';

  return (
    <View style={styles.wrapper}>
      {label && (
        <AppText variant="caption" tone="muted">
          {label}
        </AppText>
      )}
      <View
        style={[
          styles.field,
          {
            backgroundColor: theme.card,
            borderColor: error ? theme.danger : theme.card,
          },
        ]}
      >
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor={theme.textSecondary}
          secureTextEntry={isPassword && hidden}
          clearButtonMode={clearable ? 'while-editing' : 'never'}
          style={[styles.input, { color: theme.text }, style]}
          {...rest}
        />
        {showClear && (
          <IconButton
            icon="✕"
            accessibilityLabel="Цэвэрлэх"
            onPress={() => rest.onChangeText?.('')}
          />
        )}
        {isPassword && (
          <IconButton
            icon={hidden ? '👁' : '🙈'}
            accessibilityLabel={hidden ? 'Нууц үг харуулах' : 'Нууц үг нуух'}
            onPress={() => setHidden(h => !h)}
          />
        )}
      </View>
      {error && (
        <AppText variant="caption" tone="danger">
          {error}
        </AppText>
      )}
    </View>
  );
}

type IconButtonProps = {
  icon: string;
  accessibilityLabel: string;
  onPress: () => void;
};

/** Талбарын баруун талын жижиг товч (✕, 👁) */
function IconButton({ icon, accessibilityLabel, onPress }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      hitSlop={8}
      style={styles.icon}
    >
      <AppText tone="muted">{icon}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs },
  field: {
    flexDirection: 'row', // [ input ......... ✕ 👁 ]
    alignItems: 'center',
    minHeight: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  input: { flex: 1, fontSize: 16, paddingVertical: spacing.sm },
  icon: { padding: spacing.xs },
});
