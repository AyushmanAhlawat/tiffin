import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import EmptyState from '../components/EmptyState';
import OrderCard from '../components/OrderCard';
import ScreenHeader from '../components/ScreenHeader';
import { colors, spacing } from '../theme';

export default function OrdersScreen() {
  const orders = useSelector((state) => state.orders.list);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Your orders" showBack={false} />
      <FlatList
        data={orders}
        keyExtractor={(order) => order.id}
        renderItem={({ item }) => <OrderCard order={item} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            emoji="🛍️"
            title="No orders yet"
            message="Your orders will show up here once you place one."
            buttonTitle="Go to Home"
            onPress={() => router.navigate('/home')}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { flexGrow: 1, gap: spacing.medium, padding: spacing.medium },
});
