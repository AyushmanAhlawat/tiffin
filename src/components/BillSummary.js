import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, fontSize, radius, shadow, spacing } from '../theme';
import { FREE_DELIVERY_FROM, GST_PERCENT, isOfferActive, OFFER } from '../utils/bill';
import { formatPrice } from '../utils/format';

export default function BillSummary({ bill, isSavedOrder = false }) {
  const amountForFreeDelivery = FREE_DELIVERY_FROM - bill.itemTotal;

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Bill details</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Item total</Text>
        <Text style={styles.value}>{formatPrice(bill.itemTotal)}</Text>
      </View>
      {bill.discount > 0 && (
        <View style={styles.row}>
          <Text style={styles.label}>{isSavedOrder ? 'Offer discount' : `Offer discount (${OFFER.percent}% off)`}</Text>
          <Text style={styles.saving}>−{formatPrice(bill.discount)}</Text>
        </View>
      )}
      {!isSavedOrder && isOfferActive(new Date()) && (
        <Text style={styles.offerRules}>
          {OFFER.percent}% off up to {formatPrice(OFFER.maxDiscount)} on orders of {formatPrice(OFFER.minItemTotal)} or
          more, till {OFFER.lastDay}.
        </Text>
      )}
      <View style={styles.row}>
        <Text style={styles.label}>Delivery fee</Text>
        <Text style={[styles.value, bill.deliveryFee === 0 && styles.saving]}>
          {bill.deliveryFee === 0 ? 'FREE' : formatPrice(bill.deliveryFee)}
        </Text>
      </View>
      {!isSavedOrder && amountForFreeDelivery > 0 && (
        <Text style={styles.hint}>Add {formatPrice(amountForFreeDelivery)} more for free delivery</Text>
      )}
      <View style={styles.row}>
        <Text style={styles.label}>{isSavedOrder ? 'GST' : `GST (${GST_PERCENT}%)`}</Text>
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
    backgroundColor: colors.card,
    ...shadow,
  },
  heading: { fontSize: fontSize.large, fontFamily: fonts.semiBold, color: colors.text },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.medium },
  label: { flex: 1, fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.textLight },
  value: { fontSize: fontSize.body, fontFamily: fonts.medium, color: colors.text },
  saving: { fontSize: fontSize.body, fontFamily: fonts.semiBold, color: colors.primary },
  hint: { fontSize: fontSize.small, fontFamily: fonts.medium, color: colors.primary },
  offerRules: { fontSize: fontSize.small, fontFamily: fonts.regular, color: colors.textLight },
  totalRow: { paddingTop: spacing.small, borderTopWidth: 1.5, borderTopColor: colors.border },
  totalLabel: { flex: 1, fontSize: fontSize.medium, fontFamily: fonts.semiBold, color: colors.text },
  totalValue: { fontSize: fontSize.medium, fontFamily: fonts.bold, color: colors.text },
});
