import { StyleSheet, View } from 'react-native';
import { colors, radius, sizes } from '../theme';

export default function VegMark({ isVeg }) {
  const color = isVeg ? colors.veg : colors.nonVeg;

  return (
    <View
      style={[styles.mark, { borderColor: color }]}
      accessible
      accessibilityLabel={isVeg ? 'Vegetarian' : 'Non-vegetarian'}
    >
      <View style={[styles.dot, { backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    width: sizes.vegMark,
    height: sizes.vegMark,
    borderWidth: 1.5,
    borderRadius: radius.small,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: { width: sizes.vegDot, height: sizes.vegDot, borderRadius: radius.round },
});
