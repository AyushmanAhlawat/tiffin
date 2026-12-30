import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, fontSize, radius, sizes, spacing } from '../theme';

export default function RatingBadge({ rating }) {
  return (
    <View style={styles.badge} accessible accessibilityLabel={`Rated ${rating} out of 5`}>
      <Ionicons name="star" size={sizes.smallIcon - 4} color={colors.onPrimary} />
      <Text style={styles.text}>{rating.toFixed(1)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.tiny,
    paddingHorizontal: spacing.small,
    paddingVertical: spacing.tiny / 2,
    borderRadius: radius.small,
    backgroundColor: colors.primary,
  },
  text: { fontSize: fontSize.small, fontFamily: fonts.semiBold, color: colors.onPrimary },
});
