import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, fontSize, spacing } from '../theme';
import { formatPrice } from '../utils/format';

export default function OrderItemRow({ name, price, quantity }) {
  return (
    <View style={styles.row}>
      <Text style={styles.quantity}>{quantity} ×</Text>
      <View style={styles.details}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.price}>{formatPrice(price)} each</Text>
      </View>
      <Text style={styles.total}>{formatPrice(price * quantity)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.small },
  quantity: { fontSize: fontSize.body, fontFamily: fonts.semiBold, color: colors.primary },
  details: { flex: 1 },
  name: { fontSize: fontSize.body, fontFamily: fonts.medium, color: colors.text },
  price: { fontSize: fontSize.small, fontFamily: fonts.regular, color: colors.textLight },
  total: { fontSize: fontSize.body, fontFamily: fonts.semiBold, color: colors.text },
});
