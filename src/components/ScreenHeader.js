import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, sizes, spacing } from '../theme';

export default function ScreenHeader({ title }) {
  return (
    <View style={styles.header}>
      <Pressable
        onPress={() => router.back()}
        accessibilityRole="button"
        accessibilityLabel="Go back"
        style={({ pressed }) => [styles.back, pressed && styles.pressed]}
      >
        <Text style={styles.arrow}>←</Text>
      </Pressable>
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
    gap: spacing.small,
    paddingHorizontal: spacing.small,
    minHeight: sizes.touch + spacing.small,
  },
  back: { width: sizes.touch, height: sizes.touch, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6 },
  arrow: { fontSize: fontSize.heading, color: colors.text },
  title: { flex: 1, fontSize: fontSize.large, fontWeight: '700', color: colors.text },
});
