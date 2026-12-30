import { ScrollView, StyleSheet, View } from 'react-native';
import { useSelector } from 'react-redux';
import FoodItem from './FoodItem';
import { spacing } from '../theme';
import { getFoodColumns, getMenuFoods } from '../utils/foods';

export default function FoodMenu() {
  const vegOnly = useSelector((state) => state.filters.vegOnly);
  const columns = getFoodColumns(getMenuFoods(vegOnly));

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {columns.map((column) => (
        <View key={column[0].id} style={styles.column}>
          {column.map((food) => (
            <FoodItem key={food.id} food={food} />
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: spacing.small, paddingHorizontal: spacing.medium },
  column: { gap: spacing.medium },
});
