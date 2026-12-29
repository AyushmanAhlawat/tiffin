import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import DishImage from './DishImage';
import QuantityStepper from './QuantityStepper';
import VegMark from './VegMark';
import { selectQuantity } from '../store/cartSelectors';
import { addItem, removeItem } from '../store/cartSlice';
import { colors, fontSize, radius, sizes, spacing } from '../theme';
import { formatPrice } from '../utils/format';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const quantity = useSelector((state) => selectQuantity(state, product.id));

  return (
    <View style={styles.card}>
      <DishImage image={product.image} />
      <View style={styles.titleRow}>
        <VegMark isVeg={product.isVeg} />
        <Text style={styles.name}>{product.name}</Text>
      </View>
      <Text style={styles.description} numberOfLines={2}>
        {product.description}
      </Text>
      <View style={styles.footer}>
        <View style={styles.priceColumn}>
          <Text style={styles.price}>{formatPrice(product.price)}</Text>
          <View style={styles.rating} accessible accessibilityLabel={`Rated ${product.rating} out of 5`}>
            <Text style={styles.ratingText}>★ {product.rating.toFixed(1)}</Text>
          </View>
        </View>
        {quantity === 0 ? (
          <Pressable
            onPress={() => dispatch(addItem(product.id))}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name} to cart`}
            style={({ pressed }) => [styles.addButton, pressed && styles.addPressed]}
          >
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        ) : (
          <QuantityStepper
            name={product.name}
            quantity={quantity}
            onAdd={() => dispatch(addItem(product.id))}
            onRemove={() => dispatch(removeItem(product.id))}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.small,
    paddingBottom: spacing.medium,
    gap: spacing.small,
    borderRadius: radius.large,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.small, paddingHorizontal: spacing.small },
  name: { flex: 1, fontSize: fontSize.large, fontWeight: '700', color: colors.text },
  description: { fontSize: fontSize.body, color: colors.textLight, paddingHorizontal: spacing.small },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.small,
    paddingHorizontal: spacing.small,
  },
  priceColumn: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.small },
  price: { fontSize: fontSize.large, fontWeight: '700', color: colors.text },
  rating: {
    paddingHorizontal: spacing.small,
    paddingVertical: spacing.tiny,
    borderRadius: radius.small,
    backgroundColor: colors.primary,
  },
  ratingText: { fontSize: fontSize.small, fontWeight: '700', color: colors.onPrimary },
  addButton: {
    width: sizes.stepperWidth,
    minHeight: sizes.touch,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderRadius: radius.medium,
    backgroundColor: colors.primaryLight,
  },
  addPressed: { backgroundColor: colors.border },
  addText: { fontSize: fontSize.medium, fontWeight: '800', color: colors.primary },
});
