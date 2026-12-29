import { StyleSheet, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';
import DishImage from './DishImage';
import QuantityStepper from './QuantityStepper';
import VegMark from './VegMark';
import { addItem, removeItem } from '../store/cartSlice';
import { colors, fontSize, spacing } from '../theme';
import { formatPrice } from '../utils/format';

export default function CartItem({ product, quantity, lineTotal }) {
  const dispatch = useDispatch();

  return (
    <View style={styles.row}>
      <DishImage image={product.image} compact />
      <View style={styles.details}>
        <View style={styles.titleRow}>
          <VegMark isVeg={product.isVeg} />
          <Text style={styles.name}>{product.name}</Text>
        </View>
        <Text style={styles.price}>{formatPrice(product.price)} each</Text>
        <View style={styles.footer}>
          <QuantityStepper
            name={product.name}
            quantity={quantity}
            onAdd={() => dispatch(addItem(product.id))}
            onRemove={() => dispatch(removeItem(product.id))}
          />
          <Text style={styles.lineTotal}>{formatPrice(lineTotal)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.medium,
    paddingVertical: spacing.medium,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  details: { flex: 1, gap: spacing.small },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.small },
  name: { flex: 1, fontSize: fontSize.medium, fontWeight: '700', color: colors.text },
  price: { fontSize: fontSize.body, color: colors.textLight },
  footer: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: spacing.small },
  lineTotal: { fontSize: fontSize.medium, fontWeight: '700', color: colors.text },
});
