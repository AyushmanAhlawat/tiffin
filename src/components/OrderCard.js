import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';
import { formatDateTime, formatPrice } from '../utils/format';
import { getItemsSummary } from '../utils/order';

export default function OrderCard({ order }) {
  const placedAt = formatDateTime(order.placedAt);

  return (
    <Pressable
      onPress={() => router.push({ pathname: '/order/[id]', params: { id: order.id } })}
      accessibilityRole="button"
      accessibilityLabel={`${order.restaurantName}, ${placedAt}, ${formatPrice(order.bill.toPay)}, ${order.status}. View order`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.topRow}>
        <View style={styles.titleBox}>
          <Text style={styles.restaurant}>{order.restaurantName}</Text>
          <Text style={styles.date}>{placedAt}</Text>
        </View>
        <Text style={styles.amount}>{formatPrice(order.bill.toPay)}</Text>
      </View>
      <Text style={styles.items} numberOfLines={2}>
        {getItemsSummary(order.items)}
      </Text>
      <View style={styles.bottomRow}>
        <Ionicons name="checkmark-circle" size={sizes.smallIcon} color={colors.primary} />
        <Text style={styles.status}>{order.status}</Text>
        <Text style={styles.link}>View details</Text>
        <Ionicons name="chevron-forward" size={sizes.smallIcon} color={colors.primary} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.small,
    padding: spacing.medium,
    borderRadius: radius.large,
    backgroundColor: colors.card,
    ...shadow,
  },
  pressed: { opacity: 0.85 },
  topRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.medium },
  titleBox: { flex: 1, gap: spacing.tiny },
  restaurant: { fontSize: fontSize.medium, fontFamily: fonts.semiBold, color: colors.text },
  date: { fontSize: fontSize.small, fontFamily: fonts.regular, color: colors.textLight },
  amount: { fontSize: fontSize.price, fontFamily: fonts.bold, color: colors.accent },
  items: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.text },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.tiny,
    paddingTop: spacing.small,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  status: { flex: 1, fontSize: fontSize.small, fontFamily: fonts.medium, color: colors.text },
  link: { fontSize: fontSize.small, fontFamily: fonts.semiBold, color: colors.primary },
});
