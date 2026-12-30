import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import BillSummary from '../components/BillSummary';
import EmptyState from '../components/EmptyState';
import OrderItemRow from '../components/OrderItemRow';
import ScreenHeader from '../components/ScreenHeader';
import { selectOrder } from '../store/orderSelectors';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';
import { formatDateTime } from '../utils/format';

export default function OrderDetailsScreen() {
  const { id } = useLocalSearchParams();
  const order = useSelector((state) => selectOrder(state, id));

  if (!order) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <StatusBar style="dark" />
        <ScreenHeader title="Order details" />
        <EmptyState
          emoji="🧾"
          title="Order not found"
          message="We could not find this order. It may have been removed or belong to another account."
          buttonTitle="See your orders"
          onPress={() => router.dismissTo('/orders')}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Order details" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.restaurant}>{order.restaurantName}</Text>
          <Text style={styles.date}>{formatDateTime(order.placedAt)}</Text>
          <View style={styles.statusRow}>
            <Ionicons name="checkmark-circle" size={sizes.icon} color={colors.primary} />
            <Text style={styles.status}>{order.status}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Items</Text>
          {order.items.map((item) => (
            <OrderItemRow key={item.name} name={item.name} price={item.price} quantity={item.quantity} />
          ))}
        </View>

        <BillSummary bill={order.bill} isSavedOrder />

        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={sizes.icon} color={colors.primary} />
            <View style={styles.infoText}>
              <Text style={styles.label}>Delivery to {order.address.type}</Text>
              <Text style={styles.value}>
                {order.address.area}, {order.address.city}
              </Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="cash-outline" size={sizes.icon} color={colors.primary} />
            <View style={styles.infoText}>
              <Text style={styles.label}>Payment</Text>
              <Text style={styles.value}>Cash on delivery</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="receipt-outline" size={sizes.icon} color={colors.primary} />
            <View style={styles.infoText}>
              <Text style={styles.label}>Order ID</Text>
              <Text style={styles.value}>{order.id}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { gap: spacing.medium, paddingHorizontal: spacing.medium, paddingBottom: spacing.large },
  card: {
    gap: spacing.small,
    padding: spacing.medium,
    borderRadius: radius.large,
    backgroundColor: colors.card,
    ...shadow,
  },
  restaurant: { fontSize: fontSize.large, fontFamily: fonts.semiBold, color: colors.text },
  date: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.textLight },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.small },
  status: { fontSize: fontSize.body, fontFamily: fonts.semiBold, color: colors.text },
  cardTitle: { fontSize: fontSize.large, fontFamily: fonts.semiBold, color: colors.text },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.medium, minHeight: sizes.touch },
  infoText: { flex: 1 },
  label: { fontSize: fontSize.small, fontFamily: fonts.regular, color: colors.textLight },
  value: { fontSize: fontSize.body, fontFamily: fonts.medium, color: colors.text },
});
