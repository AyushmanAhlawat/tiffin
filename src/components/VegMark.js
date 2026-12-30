import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View } from 'react-native';
import { colors, radius, sizes } from '../theme';

export default function VegMark({ isVeg }) {
  const color = isVeg ? colors.primary : colors.accent;

  return (
    <View
      style={[styles.mark, { borderColor: color }]}
      accessible
      accessibilityLabel={isVeg ? 'Vegetarian' : 'Non-vegetarian'}
    >
      {isVeg ? (
        <View style={styles.dot} />
      ) : (
        <Ionicons name="triangle" size={sizes.vegDot + 2} color={colors.accent} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    width: sizes.vegMark,
    height: sizes.vegMark,
    borderWidth: 1.5,
    borderRadius: radius.small / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
  },
  dot: { width: sizes.vegDot, height: sizes.vegDot, borderRadius: radius.round, backgroundColor: colors.primary },
});
