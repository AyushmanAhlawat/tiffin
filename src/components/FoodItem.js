import { router } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import DishImage from './DishImage';
import { colors, fonts, fontSize, sizes, spacing } from '../theme';

export default function FoodItem({ food }) {
  function openFood() {
    router.navigate({ pathname: '/search', params: { food: food.id } });
  }

  return (
    <Pressable
      onPress={openFood}
      accessibilityRole="button"
      accessibilityLabel={`Show ${food.name}`}
      style={({ pressed }) => [styles.item, pressed && styles.pressed]}
    >
      <DishImage image={food.image} size="round" />
      <Text style={styles.name} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
        {food.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: { width: sizes.foodColumn, minHeight: sizes.touch, alignItems: 'center', gap: spacing.tiny },
  pressed: { opacity: 0.6 },
  name: { alignSelf: 'stretch', fontSize: fontSize.small, fontFamily: fonts.medium, color: colors.text, textAlign: 'center' },
});
