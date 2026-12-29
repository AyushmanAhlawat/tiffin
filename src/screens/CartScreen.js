import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import BillSummary from '../components/BillSummary';
import CartItem from '../components/CartItem';
import EmptyState from '../components/EmptyState';
import ScreenHeader from '../components/ScreenHeader';
import TextLink from '../components/TextLink';
import { selectBill, selectCartLines } from '../store/cartSelectors';
import { colors, spacing } from '../theme';

export default function CartScreen() {
  const lines = useSelector(selectCartLines);
  const bill = useSelector(selectBill);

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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { flexGrow: 1, paddingHorizontal: spacing.medium, paddingBottom: spacing.large },
  footer: { gap: spacing.medium, paddingTop: spacing.small },
});
