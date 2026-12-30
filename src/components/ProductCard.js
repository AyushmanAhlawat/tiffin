import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import DishImage from './DishImage';
import QuantityStepper from './QuantityStepper';
import RatingBadge from './RatingBadge';
import VegMark from './VegMark';
import { findRestaurant } from '../data/restaurants';
import { selectCartRestaurant, selectQuantity } from '../store/cartSelectors';
import { addItem, removeItem, replaceCart } from '../store/cartSlice';
import { colors, fontSize, radius, sizes, spacing } from '../theme';
import { formatPrice } from '../utils/format';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const quantity = useSelector((state) => selectQuantity(state, product.id));
  const cartRestaurant = useSelector(selectCartRestaurant);

  function handleAdd() {
    if (!cartRestaurant || cartRestaurant.id === product.restaurantId) {
      dispatch(addItem(product.id));
      return;
    }

    const newRestaurant = findRestaurant(product.restaurantId);
    Alert.alert(
      'Replace cart items?',
      `Your cart has dishes from ${cartRestaurant.name}. Remove them and add this dish from ${newRestaurant.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Replace', style: 'destructive', onPress: () => dispatch(replaceCart(product.id)) },
      ],
    );
  }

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
          <RatingBadge rating={product.rating} />
        </View>
        {quantity === 0 ? (
          <Pressable
            onPress={handleAdd}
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
  addPressed: { backgroundColor: colors.background },
  addText: { fontSize: fontSize.medium, fontWeight: '800', color: colors.primary },
});
