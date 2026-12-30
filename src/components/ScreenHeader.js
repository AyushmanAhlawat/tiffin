import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';

export default function ScreenHeader({ title, showBack = true }) {
  return (
    <View style={styles.header}>
      {showBack && (
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}
        >
          <Ionicons name="arrow-back" size={sizes.icon} color={colors.text} />
        </Pressable>
      )}
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium,
    paddingHorizontal: spacing.medium,
    minHeight: sizes.touch + spacing.medium,
  },
  back: {
    width: sizes.touch,
    height: sizes.touch,
    borderRadius: radius.round,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    ...shadow,
  },
  pressed: { opacity: 0.6 },
  title: { flex: 1, fontSize: fontSize.heading, fontFamily: fonts.bold, color: colors.text },
});
