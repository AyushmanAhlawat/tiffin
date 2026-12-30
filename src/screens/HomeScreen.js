import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import CartBar from '../components/CartBar';
import CategoryChips from '../components/CategoryChips';
import EmptyState from '../components/EmptyState';
import RestaurantCard from '../components/RestaurantCard';
import SearchBar from '../components/SearchBar';
import TextLink from '../components/TextLink';
import restaurants from '../data/restaurants';
import { logout } from '../store/authSlice';
import { colors, fontSize, spacing } from '../theme';

const ALL = 'All';
const cuisines = [ALL, ...new Set(restaurants.flatMap((restaurant) => restaurant.cuisines))];

function matchesSearch(restaurant, searchText) {
  return (
    restaurant.name.toLowerCase().includes(searchText) ||
    restaurant.cuisines.some((cuisine) => cuisine.toLowerCase().includes(searchText))
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [search, setSearch] = useState('');
  const [cuisine, setCuisine] = useState(ALL);

  const searchText = search.trim().toLowerCase();
  const visibleRestaurants = restaurants.filter(
    (restaurant) =>
      (cuisine === ALL || restaurant.cuisines.includes(cuisine)) && matchesSearch(restaurant, searchText),
  );

  function confirmLogout() {
    Alert.alert('Log out?', 'Your cart will be cleared.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => dispatch(logout()) },
    ]);
  }

  function clearFilters() {
    setSearch('');
    setCuisine(ALL);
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
      <CategoryChips categories={cuisines} selected={cuisine} onSelect={setCuisine} />

      <FlatList
        data={visibleRestaurants}
        keyExtractor={(restaurant) => restaurant.id}
        renderItem={({ item }) => <RestaurantCard restaurant={item} />}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + spacing.large }]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        ListEmptyComponent={
          <EmptyState
            emoji="🍽️"
            title="No restaurants found"
            message="Try another restaurant name or cuisine."
            buttonTitle="Show all restaurants"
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
