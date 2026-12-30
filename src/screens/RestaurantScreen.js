import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SectionList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import CartBar from '../components/CartBar';
import DishImage from '../components/DishImage';
import EmptyState from '../components/EmptyState';
import ProductCard from '../components/ProductCard';
import PureVegLabel from '../components/PureVegLabel';
import RatingBadge from '../components/RatingBadge';
import ScreenHeader from '../components/ScreenHeader';
import products from '../data/products';
import { findRestaurant } from '../data/restaurants';
import { colors, fontSize, spacing } from '../theme';

function getMenuSections(restaurantId) {
  const sections = [];

  products
    .filter((product) => product.restaurantId === restaurantId)
    .forEach((product) => {
      const section = sections.find((item) => item.title === product.category);
      if (section) {
        section.data.push(product);
      } else {
        sections.push({ title: product.category, data: [product] });
      }
    });
  return sections;
}

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const restaurant = findRestaurant(id);

  if (!restaurant) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <StatusBar style="dark" />
        <ScreenHeader title="Restaurant" />
        <EmptyState
          emoji="🍽️"
          title="Restaurant not found"
          message="We could not find this restaurant. Please pick another one."
          buttonTitle="Go to Home"
          onPress={() => router.dismissTo('/home')}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader title={restaurant.name} />
      <SectionList
        sections={getMenuSections(restaurant.id)}
        keyExtractor={(product) => product.id}
        renderItem={({ item }) => <ProductCard product={item} />}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle} accessibilityRole="header">
            {section.title}
          </Text>
        )}
        ListHeaderComponent={
          <View style={styles.info}>
            <DishImage image={restaurant.image} />
            <Text style={styles.details}>{restaurant.cuisines.join(', ')}</Text>
            <View style={styles.infoRow}>
              <RatingBadge rating={restaurant.rating} />
              <Text style={styles.details}>
                {restaurant.deliveryMinutes} min · {restaurant.area}
              </Text>
            </View>
            {restaurant.isPureVeg && <PureVegLabel />}
          </View>
        }
        stickySectionHeadersEnabled={false}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + spacing.large }]}
      />
      <CartBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { gap: spacing.medium, paddingHorizontal: spacing.medium },
  info: { gap: spacing.small },
  infoRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.small },
  details: { fontSize: fontSize.body, color: colors.textLight },
  sectionTitle: { paddingTop: spacing.small, fontSize: fontSize.heading, fontWeight: '800', color: colors.text },
});
