import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useRef } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSelector } from 'react-redux';
import CartBar from '../components/CartBar';
import FoodMenu from '../components/FoodMenu';
import HomeHero from '../components/HomeHero';
import RestaurantCard from '../components/RestaurantCard';
import SearchBar from '../components/SearchBar';
import SectionTitle from '../components/SectionTitle';
import VegSwitch from '../components/VegSwitch';
import restaurants from '../data/restaurants';
import { colors, sizes, spacing } from '../theme';

export default function HomeScreen() {
  const vegOnly = useSelector((state) => state.filters.vegOnly);
  const scrollRef = useRef(null);
  const restaurantsY = useRef(0);

  const visibleRestaurants = restaurants.filter((restaurant) => !vegOnly || restaurant.isPureVeg);

  function scrollToRestaurants() {
    scrollRef.current?.scrollTo({ y: restaurantsY.current, animated: true });
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView ref={scrollRef} contentContainerStyle={styles.content}>
        <HomeHero onExplore={scrollToRestaurants} />

        <View style={styles.searchRow}>
          <SearchBar onPress={() => router.navigate('/search')} />
          <VegSwitch />
        </View>

        <SectionTitle title="What are you craving?" />
        <FoodMenu />

        <View
          onLayout={(event) => {
            restaurantsY.current = event.nativeEvent.layout.y;
          }}
        >
          <SectionTitle title="Restaurants near you" />
        </View>
        <View style={styles.restaurantList}>
          {visibleRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </View>
      </ScrollView>
      <CartBar />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { gap: spacing.medium, paddingBottom: spacing.large },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.small,
    marginTop: -(sizes.button / 2 + spacing.medium),
    paddingHorizontal: spacing.medium,
  },
  restaurantList: { gap: spacing.medium, paddingHorizontal: spacing.medium },
});
