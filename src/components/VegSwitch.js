import { Pressable, StyleSheet, Text } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import VegMark from './VegMark';
import { setVegOnly } from '../store/filtersSlice';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';

export default function VegSwitch() {
  const dispatch = useDispatch();
  const vegOnly = useSelector((state) => state.filters.vegOnly);

  return (
    <Pressable
      onPress={() => dispatch(setVegOnly(!vegOnly))}
      accessibilityRole="switch"
      accessibilityLabel="Show only veg"
      accessibilityState={{ checked: vegOnly }}
      style={({ pressed }) => [styles.pill, vegOnly && styles.pillOn, pressed && styles.pressed]}
    >
      <VegMark isVeg />
      <Text style={[styles.label, vegOnly && styles.labelOn]}>Veg</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.tiny,
    minHeight: sizes.button,
    paddingHorizontal: spacing.small + spacing.tiny,
    borderRadius: radius.round,
    backgroundColor: colors.card,
    ...shadow,
  },
  pillOn: { backgroundColor: colors.primary },
  pressed: { opacity: 0.85 },
  label: { fontSize: fontSize.body, fontFamily: fonts.semiBold, color: colors.text },
  labelOn: { color: colors.onPrimary },
});
