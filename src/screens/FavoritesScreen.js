import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import CartBar from '../components/CartBar';
import EmptyState from '../components/EmptyState';
import ProductCard from '../components/ProductCard';
import ScreenHeader from '../components/ScreenHeader';
import { selectFavoriteProducts } from '../store/favoritesSelectors';
import { colors, spacing } from '../theme';

export default function FavoritesScreen() {
  const favoriteProducts = useSelector(selectFavoriteProducts);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Favorites" showBack={false} />
      <FlatList
        data={favoriteProducts}
        keyExtractor={(product) => product.id}
        renderItem={({ item }) => <ProductCard product={item} showRestaurant />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            emoji="🤍"
            title="No favorites yet"
            message="Tap the heart on any dish to save it here."
            buttonTitle="Explore dishes"
            onPress={() => router.navigate('/home')}
          />
        }
      />
      <CartBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { flexGrow: 1, gap: spacing.medium, padding: spacing.medium },
});
