import { StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, radius, spacing } from '../theme';

export default function RatingBadge({ rating }) {
  return (
    <View style={styles.badge} accessible accessibilityLabel={`Rated ${rating} out of 5`}>
      <Text style={styles.text}>★ {rating.toFixed(1)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.small,
    paddingVertical: spacing.tiny,
    borderRadius: radius.small,
    backgroundColor: colors.primary,
  },
  text: { fontSize: fontSize.small, fontWeight: '700', color: colors.onPrimary },
});
