import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import CartBar from '../components/CartBar';
import CategoryChips from '../components/CategoryChips';
import EmptyState from '../components/EmptyState';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import TextLink from '../components/TextLink';
import products from '../data/products';
import { logout } from '../store/authSlice';
import { colors, fontSize, spacing } from '../theme';

const ALL = 'All';
const categories = [ALL, ...new Set(products.map((product) => product.category))];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(ALL);

  const searchText = search.trim().toLowerCase();
  const visibleProducts = products.filter(
    (product) =>
      (category === ALL || product.category === category) &&
      product.name.toLowerCase().includes(searchText),
  );

  function confirmLogout() {
    Alert.alert('Log out?', 'Your cart will be cleared.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => dispatch(logout()) },
    ]);
  }

  function clearFilters() {
    setSearch('');
    setCategory(ALL);
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <View style={styles.greeting}>
          <Text style={styles.hello} accessibilityRole="header">
            Hi, {user?.name.split(' ')[0]} 👋
          </Text>
          <Text style={styles.subtitle}>What would you like to eat today?</Text>
        </View>
        <TextLink title="Log out" onPress={confirmLogout} />
      </View>

      <SearchBar value={search} onChange={setSearch} />
      <CategoryChips categories={categories} selected={category} onSelect={setCategory} />

      <FlatList
        data={visibleProducts}
        keyExtractor={(product) => product.id}
        renderItem={({ item }) => <ProductCard product={item} />}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + spacing.large }]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        ListEmptyComponent={
          <EmptyState
            emoji="🍽️"
            title="No dishes found"
            message="Try another dish name or category."
            buttonTitle="Show all dishes"
            onPress={clearFilters}
          />
        }
      />
      <CartBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.small,
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.small,
  },
  greeting: { flex: 1 },
  hello: { fontSize: fontSize.heading, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: fontSize.body, color: colors.textLight },
  list: { flexGrow: 1, gap: spacing.medium, padding: spacing.medium },
});
