import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import AddressDetails from '../components/AddressDetails';
import BillSummary from '../components/BillSummary';
import EmptyState from '../components/EmptyState';
import ErrorText from '../components/ErrorText';
import OrderItemRow from '../components/OrderItemRow';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import TextLink from '../components/TextLink';
import { selectBill, selectCartLines, selectCartRestaurant } from '../store/cartSelectors';
import { emptyCart } from '../store/cartSlice';
import { clearOrderError, placeOrder } from '../store/ordersSlice';
import { cardStyle, colors, fonts, fontSize, radius, sizes, spacing } from '../theme';
import { formatPrice } from '../utils/format';
import { createRequestId } from '../utils/order';

export default function CheckoutScreen() {
  const dispatch = useDispatch();
  const lines = useSelector(selectCartLines);
  const bill = useSelector(selectBill);
  const restaurant = useSelector(selectCartRestaurant);
  const address = useSelector((state) => state.address.address);
  const { status, error } = useSelector((state) => state.orders);
  const [requestId] = useState(createRequestId);
  const isOrderPlaced = useRef(false);
  const isPlacing = status === 'placing';

  useEffect(() => {
    return () => {
      dispatch(clearOrderError());
      if (isOrderPlaced.current) dispatch(emptyCart());
    };
  }, [dispatch]);

  function openAddress() {
    router.push({ pathname: '/address', params: { from: 'checkout' } });
  }

  async function handlePlaceOrder() {
    const result = await dispatch(placeOrder({ requestId, amount: bill.toPay }));

    if (placeOrder.fulfilled.match(result)) {
      isOrderPlaced.current = true;
      router.dismissTo('/home');
      router.push({ pathname: '/order-placed/[id]', params: { id: result.payload.order.id } });
    }
  }

  if (lines.length === 0) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <StatusBar style="dark" />
        <ScreenHeader title="Checkout" />
        <EmptyState
          emoji="🛒"
          title="Your cart is empty"
          message="Add a few dishes before you check out."
          buttonTitle="Browse dishes"
          onPress={() => router.dismissTo('/home')}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Checkout" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Deliver to</Text>
            {address && <TextLink title="Change" onPress={openAddress} disabled={isPlacing} />}
          </View>
          {address ? (
            <AddressDetails address={address} />
          ) : (
            <Pressable
              onPress={openAddress}
              accessibilityRole="button"
              accessibilityLabel="Add delivery address"
              style={({ pressed }) => [styles.addAddress, pressed && styles.pressed]}
            >
              <Ionicons name="add-circle-outline" size={sizes.icon} color={colors.primary} />
              <Text style={styles.addAddressText}>Add delivery address</Text>
              <Ionicons name="chevron-forward" size={sizes.smallIcon} color={colors.primary} />
            </Pressable>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{restaurant.name}</Text>
          {lines.map((line) => (
            <OrderItemRow
              key={line.product.id}
              name={line.product.name}
              price={line.product.price}
              quantity={line.quantity}
            />
          ))}
        </View>

        <BillSummary bill={bill} />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Payment</Text>
          <View
            style={styles.payment}
            accessible
            accessibilityRole="radio"
            accessibilityState={{ checked: true }}
            accessibilityLabel="Cash on delivery. Pay when your food arrives"
          >
            <Ionicons name="cash-outline" size={sizes.icon} color={colors.primary} />
            <View style={styles.paymentText}>
              <Text style={styles.paymentTitle}>Cash on delivery</Text>
              <Text style={styles.paymentNote}>Pay when your food arrives</Text>
            </View>
            <Ionicons name="radio-button-on" size={sizes.icon} color={colors.primary} />
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <ErrorText message={error?.message} centered />
        {!address && <Text style={styles.hint}>Add a delivery address to place your order</Text>}
        <PrimaryButton
          title={`Place order · ${formatPrice(bill.toPay)}`}
          onPress={handlePlaceOrder}
          disabled={!address}
          loading={isPlacing}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { gap: spacing.medium, paddingHorizontal: spacing.medium, paddingBottom: spacing.large },
  card: { ...cardStyle, gap: spacing.small },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.small },
  cardTitle: { flexShrink: 1, fontSize: fontSize.large, fontFamily: fonts.semiBold, color: colors.text },
  addAddress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.small,
    minHeight: sizes.touch,
    paddingHorizontal: spacing.medium,
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderRadius: radius.medium,
  },
  pressed: { opacity: 0.85 },
  addAddressText: { flex: 1, fontSize: fontSize.medium, fontFamily: fonts.semiBold, color: colors.primary },
  payment: { flexDirection: 'row', alignItems: 'center', gap: spacing.medium, minHeight: sizes.touch },
  paymentText: { flex: 1 },
  paymentTitle: { fontSize: fontSize.medium, fontFamily: fonts.semiBold, color: colors.text },
  paymentNote: { fontSize: fontSize.small, fontFamily: fonts.regular, color: colors.textLight },
  footer: { gap: spacing.small, paddingHorizontal: spacing.medium, paddingVertical: spacing.small },
  hint: { fontSize: fontSize.small, fontFamily: fonts.medium, color: colors.text, textAlign: 'center' },
});
