import Ionicons from '@expo/vector-icons/Ionicons';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';

export default function PrimaryButton({ title, onPress, disabled = false, loading = false, icon }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, disabled && styles.disabled]}
    >
      {loading ? (
        <ActivityIndicator color={colors.onPrimary} />
      ) : (
        <View style={styles.content}>
          <Text style={[styles.title, disabled && styles.titleDisabled]}>{title}</Text>
          {icon && <Ionicons name={icon} size={sizes.icon} color={disabled ? colors.text : colors.onPrimary} />}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'stretch',
    minHeight: sizes.button,
    paddingHorizontal: spacing.large,
    borderRadius: radius.round,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    ...shadow,
  },
  pressed: { opacity: 0.85 },
  disabled: { backgroundColor: colors.subtle, elevation: 0, shadowOpacity: 0 },
  content: { flexDirection: 'row', alignItems: 'center', gap: spacing.small },
  title: { fontSize: fontSize.medium, fontFamily: fonts.semiBold, color: colors.onPrimary, textAlign: 'center' },
  titleDisabled: { color: colors.text },
});
