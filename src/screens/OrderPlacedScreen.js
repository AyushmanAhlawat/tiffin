import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import EmptyState from '../components/EmptyState';
import PrimaryButton from '../components/PrimaryButton';
import TextLink from '../components/TextLink';
import { selectOrder } from '../store/orderSelectors';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';
import { formatPrice } from '../utils/format';

export default function OrderPlacedScreen() {
  const { id } = useLocalSearchParams();
  const order = useSelector((state) => selectOrder(state, id));

  function goHome() {
    router.dismissTo('/home');
  }

  if (!order) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <StatusBar style="dark" />
        <EmptyState
          emoji="🧾"
          title="Order not found"
          message="We could not find this order. You can see all your orders in Your orders."
          buttonTitle="Back to Home"
          onPress={goHome}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.tick} accessible accessibilityLabel="Success">
          <Ionicons name="checkmark" size={sizes.successIcon} color={colors.onPrimary} />
        </View>
        <Text style={styles.title} accessibilityRole="header">
          Order placed
        </Text>
        <Text style={styles.message}>Thank you! Your order has been placed.</Text>

        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Order ID</Text>
            <Text style={styles.value}>{order.id}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Restaurant</Text>
            <Text style={styles.value}>{order.restaurantName}</Text>
          </View>
          <View style={[styles.row, styles.payRow]}>
            <Text style={styles.payLabel}>Pay in cash on delivery</Text>
            <Text style={styles.amount}>{formatPrice(order.bill.toPay)}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton
          title="View order"
          onPress={() => router.push({ pathname: '/order/[id]', params: { id: order.id } })}
        />
        <TextLink title="Back to Home" onPress={goHome} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.small,
    padding: spacing.large,
  },
  tick: {
    width: sizes.successCircle,
    height: sizes.successCircle,
    marginBottom: spacing.small,
    borderRadius: radius.round,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    ...shadow,
  },
  title: { fontSize: fontSize.title, fontFamily: fonts.bold, color: colors.text, textAlign: 'center' },
  message: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.text, textAlign: 'center' },
  card: {
    alignSelf: 'stretch',
    gap: spacing.small,
    marginTop: spacing.medium,
    padding: spacing.medium,
    borderRadius: radius.large,
    backgroundColor: colors.card,
    ...shadow,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.medium },
  label: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.textLight },
  value: { flexShrink: 1, fontSize: fontSize.body, fontFamily: fonts.semiBold, color: colors.text, textAlign: 'right' },
  payRow: { paddingTop: spacing.small, borderTopWidth: 1.5, borderTopColor: colors.border },
  payLabel: { flex: 1, fontSize: fontSize.medium, fontFamily: fonts.semiBold, color: colors.text },
  amount: { fontSize: fontSize.price, fontFamily: fonts.bold, color: colors.accent },
  footer: { gap: spacing.small, paddingHorizontal: spacing.medium, paddingVertical: spacing.small },
});
