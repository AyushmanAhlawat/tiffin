import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { FlatList, ScrollView, SectionList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import CartBar from '../components/CartBar';
import CategoryChips from '../components/CategoryChips';
import EmptyState from '../components/EmptyState';
import ProductCard from '../components/ProductCard';
import RestaurantCard from '../components/RestaurantCard';
import ScreenHeader from '../components/ScreenHeader';
import SearchBar from '../components/SearchBar';
import SectionTitle from '../components/SectionTitle';
import VegSwitch from '../components/VegSwitch';
import { findFood } from '../data/foods';
import products, { findProduct, popularProductIds } from '../data/products';
import restaurants from '../data/restaurants';
import { setVegOnly } from '../store/filtersSlice';
import { colors, fonts, fontSize, spacing } from '../theme';
import { getMenuFoods } from '../utils/foods';

const ALL = 'all';
const popularProducts = popularProductIds.map(findProduct);

function matchesText(texts, searchText) {
  return texts.some((text) => text.toLowerCase().includes(searchText));
}

export default function SearchScreen() {
  const dispatch = useDispatch();
  const params = useLocalSearchParams();
  const vegOnly = useSelector((state) => state.filters.vegOnly);
  const [search, setSearch] = useState('');

  const food = findFood(params.food);
  const searchText = search.trim().toLowerCase();
  const chipOptions = [{ id: ALL, name: 'All' }, ...getMenuFoods(vegOnly)];

  const matchingDishes = products.filter(
    (product) =>
      (!vegOnly || product.isVeg) &&
      (!food || product.foodId === food.id) &&
      matchesText([product.name, product.description, product.category], searchText),
  );
  const matchingRestaurants = food
    ? []
    : restaurants.filter(
        (restaurant) =>
          (!vegOnly || restaurant.isPureVeg) && matchesText([restaurant.name, ...restaurant.cuisines], searchText),
      );
  const sections = [
    { title: 'Restaurants', data: matchingRestaurants },
    { title: 'Dishes', data: matchingDishes },
  ].filter((section) => section.data.length > 0);

  function selectFood(foodId) {
    router.setParams({ food: foodId === ALL ? undefined : foodId });
  }

  function showEverything() {
    setSearch('');
    selectFood(ALL);
    dispatch(setVegOnly(false));
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Search" showBack={false} />
      <View style={styles.searchRow}>
        <SearchBar value={search} onChange={setSearch} />
        <VegSwitch />
      </View>
      <CategoryChips options={chipOptions} selectedId={food?.id ?? ALL} onSelect={selectFood} />

      {!searchText && !food ? (
        <ScrollView contentContainerStyle={styles.popular}>
          <SectionTitle title="Popular Right Now" />
          <FlatList
            horizontal
            data={popularProducts.filter((product) => !vegOnly || product.isVeg)}
            keyExtractor={(product) => product.id}
            renderItem={({ item }) => <ProductCard product={item} compact />}
            showsHorizontalScrollIndicator={false}
            style={styles.popularList}
            contentContainerStyle={styles.popularRow}
          />
        </ScrollView>
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          renderItem={({ item, section }) =>
            section.title === 'Restaurants' ? (
              <RestaurantCard restaurant={item} />
            ) : (
              <ProductCard product={item} showRestaurant />
            )
          }
          renderSectionHeader={({ section }) => (
            <Text style={styles.sectionTitle} accessibilityRole="header">
              {section.title} ({section.data.length})
            </Text>
          )}
          stickySectionHeadersEnabled={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <EmptyState
              emoji="🔍"
              title="Nothing found"
              message="Try another dish, restaurant or food."
              buttonTitle="Show everything"
              onPress={showEverything}
            />
          }
        />
      )}
      <CartBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.tiny, paddingHorizontal: spacing.medium },
  popular: { gap: spacing.small, paddingTop: spacing.small },
  popularList: { flexGrow: 0 },
  popularRow: { alignItems: 'flex-start', gap: spacing.medium, paddingHorizontal: spacing.medium, paddingVertical: spacing.small },
  list: { flexGrow: 1, gap: spacing.medium, padding: spacing.medium },
  sectionTitle: { paddingTop: spacing.small, fontSize: fontSize.heading, fontFamily: fonts.bold, color: colors.text },
});
