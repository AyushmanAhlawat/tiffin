import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, fonts, fontSize, sizes, spacing } from '../theme';

export default function MenuRow({ icon, title, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Ionicons name={icon} size={sizes.icon} color={colors.primary} />
      <Text style={styles.title}>{title}</Text>
      <Ionicons name="chevron-forward" size={sizes.smallIcon} color={colors.textLight} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium,
    minHeight: sizes.touch + spacing.small,
    paddingHorizontal: spacing.medium,
  },
  pressed: { backgroundColor: colors.subtle },
  title: { flex: 1, fontSize: fontSize.medium, fontFamily: fonts.medium, color: colors.text },
});
