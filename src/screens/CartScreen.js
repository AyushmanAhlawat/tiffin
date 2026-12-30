import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import BillSummary from '../components/BillSummary';
import CartItem from '../components/CartItem';
import DishImage from '../components/DishImage';
import EmptyState from '../components/EmptyState';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import TextLink from '../components/TextLink';
import { selectBill, selectCartLines, selectCartRestaurant } from '../store/cartSelectors';
import { colors, fonts, fontSize, radius, shadow, spacing } from '../theme';
import { formatPrice } from '../utils/format';

export default function CartScreen() {
  const lines = useSelector(selectCartLines);
  const bill = useSelector(selectBill);
  const restaurant = useSelector(selectCartRestaurant);

  function openRestaurant() {
    router.dismissTo({ pathname: '/restaurant/[id]', params: { id: restaurant.id } });
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Your cart" />
      <FlatList
        data={lines}
        keyExtractor={(line) => line.product.id}
        renderItem={({ item }) => (
          <CartItem product={item.product} quantity={item.quantity} lineTotal={item.lineTotal} />
        )}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          restaurant && (
            <Pressable
              onPress={openRestaurant}
              accessibilityRole="button"
              accessibilityLabel={`Open ${restaurant.name}`}
              style={({ pressed }) => [styles.restaurant, pressed && styles.pressed]}
            >
              <DishImage image={restaurant.image} size="small" />
              <View style={styles.restaurantText}>
                <Text style={styles.restaurantName}>{restaurant.name}</Text>
                <Text style={styles.restaurantLink}>View menu ›</Text>
              </View>
            </Pressable>
          )
        }
        ListFooterComponent={
          lines.length > 0 && (
            <View style={styles.footer}>
              <TextLink title="+ Add more dishes" onPress={() => router.back()} />
              <BillSummary bill={bill} />
            </View>
          )
        }
        ListEmptyComponent={
          <EmptyState
            emoji="🛒"
            title="Your cart is empty"
            message="Add a few dishes and they will show up here."
            buttonTitle="Browse dishes"
            onPress={() => router.back()}
          />
        }
      />
      {lines.length > 0 && (
        <View style={styles.checkoutBar}>
          <PrimaryButton
            title={`Go to checkout · ${formatPrice(bill.toPay)}`}
            icon="arrow-forward"
            onPress={() => router.push('/checkout')}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { flexGrow: 1, gap: spacing.medium, paddingHorizontal: spacing.medium, paddingBottom: spacing.large },
  footer: { gap: spacing.medium, paddingTop: spacing.small },
  restaurant: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium,
    padding: spacing.small,
    borderRadius: radius.large,
    backgroundColor: colors.card,
    ...shadow,
  },
  pressed: { opacity: 0.85 },
  restaurantText: { flex: 1, gap: spacing.tiny },
  restaurantName: { fontSize: fontSize.large, fontFamily: fonts.semiBold, color: colors.text },
  restaurantLink: { fontSize: fontSize.body, fontFamily: fonts.semiBold, color: colors.primary },
  checkoutBar: { paddingHorizontal: spacing.medium, paddingVertical: spacing.small },
});
