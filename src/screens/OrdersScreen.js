import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import EmptyState from '../components/EmptyState';
import ScreenHeader from '../components/ScreenHeader';
import { colors } from '../theme';

export default function OrdersScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Orders" showBack={false} />
      <EmptyState
        emoji="🛍️"
        title="No orders yet"
        message="Your orders will show up here once you place one."
        buttonTitle="Go to Home"
        onPress={() => router.navigate('/home')}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
});
