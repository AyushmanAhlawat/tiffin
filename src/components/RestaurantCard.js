import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import DishImage from './DishImage';
import PureVegLabel from './PureVegLabel';
import RatingBadge from './RatingBadge';
import { colors, fonts, fontSize, radius, shadow, spacing } from '../theme';
import { formatPrice } from '../utils/format';

export default function RestaurantCard({ restaurant }) {
  function openRestaurant() {
    router.push({ pathname: '/restaurant/[id]', params: { id: restaurant.id } });
  }

  return (
    <Pressable
      onPress={openRestaurant}
      accessibilityRole="button"
      accessibilityLabel={`Open ${restaurant.name}`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <DishImage image={restaurant.image} />
      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.name}>{restaurant.name}</Text>
          <RatingBadge rating={restaurant.rating} />
        </View>
        <Text style={styles.details}>{restaurant.cuisines.join(', ')}</Text>
        <Text style={styles.details}>
          {restaurant.deliveryMinutes} min · {formatPrice(restaurant.priceForTwo)} for two · {restaurant.area}
        </Text>
        {restaurant.isPureVeg && <PureVegLabel />}
      </View>
    </Pressable>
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
  pressed: { opacity: 0.85 },
  info: { gap: spacing.tiny, paddingHorizontal: spacing.small },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.small },
  name: { flex: 1, fontSize: fontSize.large, fontFamily: fonts.semiBold, color: colors.text },
  details: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.textLight },
});
