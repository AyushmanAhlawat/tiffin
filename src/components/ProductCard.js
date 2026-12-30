import Ionicons from '@expo/vector-icons/Ionicons';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import DishImage from './DishImage';
import QuantityStepper from './QuantityStepper';
import RatingBadge from './RatingBadge';
import VegMark from './VegMark';
import { findRestaurant } from '../data/restaurants';
import { selectCartRestaurant, selectQuantity } from '../store/cartSelectors';
import { addItem, removeItem, replaceCart } from '../store/cartSlice';
import { selectIsFavorite } from '../store/favoritesSelectors';
import { toggleFavorite } from '../store/favoritesSlice';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';
import { formatPrice } from '../utils/format';

export default function ProductCard({ product, compact = false, showRestaurant = false }) {
  const dispatch = useDispatch();
  const quantity = useSelector((state) => selectQuantity(state, product.id));
  const isFavorite = useSelector((state) => selectIsFavorite(state, product.id));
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
    <View style={[styles.card, compact && styles.compactCard]}>
      <View>
        <DishImage image={product.image} size={compact ? 'medium' : 'large'} />
        <Pressable
          onPress={() => dispatch(toggleFavorite(product.id))}
          accessibilityRole="button"
          accessibilityLabel={isFavorite ? `Remove ${product.name} from favorites` : `Save ${product.name} to favorites`}
          accessibilityState={{ selected: isFavorite }}
          hitSlop={spacing.small}
          style={styles.heart}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={sizes.smallIcon + 2}
            color={isFavorite ? colors.primary : colors.textLight}
          />
        </Pressable>
      </View>
      <View style={styles.titleRow}>
        <VegMark isVeg={product.isVeg} />
        <Text style={[styles.name, compact && styles.compactName]} numberOfLines={compact ? 2 : undefined}>
          {product.name}
        </Text>
      </View>
      {showRestaurant && (
        <Text style={styles.restaurant} numberOfLines={1}>
          {findRestaurant(product.restaurantId).name}
        </Text>
      )}
      <Text style={styles.description} numberOfLines={compact ? 1 : 2}>
        {product.description}
      </Text>
      <View style={[styles.footer, compact && quantity > 0 && styles.footerStacked]}>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(product.price)}</Text>
          {!compact && <RatingBadge rating={product.rating} />}
        </View>
        {quantity === 0 ? (
          <Pressable
            onPress={handleAdd}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name} to cart`}
            hitSlop={spacing.tiny}
            style={({ pressed }) => [styles.addButton, pressed && styles.addPressed]}
          >
            <Ionicons name="add" size={sizes.icon} color={colors.onPrimary} />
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
    backgroundColor: colors.card,
    ...shadow,
  },
  compactCard: { width: sizes.popularCard, paddingBottom: spacing.small },
  heart: {
    position: 'absolute',
    top: spacing.small,
    right: spacing.small,
    width: sizes.addButton - spacing.tiny,
    height: sizes.addButton - spacing.tiny,
    borderRadius: radius.round,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.small, paddingHorizontal: spacing.tiny },
  name: { flex: 1, fontSize: fontSize.large, fontFamily: fonts.semiBold, color: colors.text },
  compactName: { fontSize: fontSize.body },
  restaurant: { fontSize: fontSize.small, fontFamily: fonts.semiBold, color: colors.primary, paddingHorizontal: spacing.tiny },
  description: {
    fontSize: fontSize.small,
    fontFamily: fonts.regular,
    color: colors.textLight,
    paddingHorizontal: spacing.tiny,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.small,
    paddingHorizontal: spacing.tiny,
  },
  footerStacked: { flexDirection: 'column', alignItems: 'flex-start' },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.small },
  price: { fontSize: fontSize.price, fontFamily: fonts.bold, color: colors.accent },
  addButton: {
    width: sizes.addButton,
    height: sizes.addButton,
    borderRadius: radius.round,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  addPressed: { opacity: 0.7 },
});
