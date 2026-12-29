import { StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, radius, spacing } from '../theme';
import { FREE_DELIVERY_FROM, GST_PERCENT } from '../utils/bill';
import { formatPrice } from '../utils/format';

export default function BillSummary({ bill }) {
  const amountForFreeDelivery = FREE_DELIVERY_FROM - bill.itemTotal;

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Bill details</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Item total</Text>
        <Text style={styles.value}>{formatPrice(bill.itemTotal)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Delivery fee</Text>
        <Text style={[styles.value, bill.deliveryFee === 0 && styles.free]}>
          {bill.deliveryFee === 0 ? 'FREE' : formatPrice(bill.deliveryFee)}
        </Text>
      </View>
      {amountForFreeDelivery > 0 && (
        <Text style={styles.hint}>Add {formatPrice(amountForFreeDelivery)} more for free delivery</Text>
      )}
      <View style={styles.row}>
        <Text style={styles.label}>GST ({GST_PERCENT}%)</Text>
        <Text style={styles.value}>{formatPrice(bill.gst)}</Text>
      </View>
      <View style={[styles.row, styles.totalRow]}>
        <Text style={styles.totalLabel}>To pay</Text>
        <Text style={styles.totalValue}>{formatPrice(bill.toPay)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.small,
    padding: spacing.medium,
    borderRadius: radius.large,
    backgroundColor: colors.surface,
  },
  heading: { fontSize: fontSize.large, fontWeight: '700', color: colors.text },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.medium },
  label: { flex: 1, fontSize: fontSize.body, color: colors.textLight },
  value: { fontSize: fontSize.body, color: colors.text },
  free: { fontWeight: '700', color: colors.primary },
  hint: { fontSize: fontSize.small, color: colors.primary },
  totalRow: { paddingTop: spacing.small, borderTopWidth: 1, borderTopColor: colors.border },
  totalLabel: { flex: 1, fontSize: fontSize.medium, fontWeight: '700', color: colors.text },
  totalValue: { fontSize: fontSize.medium, fontWeight: '700', color: colors.text },
});
