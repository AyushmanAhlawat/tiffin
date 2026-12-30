import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, fonts, fontSize, sizes, spacing } from '../theme';

export default function TextLink({ title, onPress, disabled = false }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled }}
      hitSlop={spacing.small}
      style={({ pressed }) => [styles.link, pressed && styles.pressed]}
    >
      <Text style={[styles.title, disabled && styles.titleDisabled]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  link: { minHeight: sizes.touch, justifyContent: 'center', alignSelf: 'center', paddingHorizontal: spacing.small },
  pressed: { opacity: 0.6 },
  title: { fontSize: fontSize.medium, fontFamily: fonts.semiBold, color: colors.primary, textAlign: 'center' },
  titleDisabled: { color: colors.text, fontFamily: fonts.regular },
});
