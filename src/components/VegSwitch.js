import { StyleSheet, Switch, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import VegMark from './VegMark';
import { setVegOnly } from '../store/filtersSlice';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';

export default function VegSwitch() {
  const dispatch = useDispatch();
  const vegOnly = useSelector((state) => state.filters.vegOnly);

  return (
    <View style={styles.box}>
      <VegMark isVeg />
      <Text style={styles.label}>Veg</Text>
      <Switch
        value={vegOnly}
        onValueChange={(value) => dispatch(setVegOnly(value))}
        trackColor={{ false: colors.textLight, true: colors.primary }}
        thumbColor={colors.card}
        accessibilityLabel="Show only veg"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.tiny,
    minHeight: sizes.button,
    paddingLeft: spacing.medium,
    paddingRight: spacing.small,
    borderRadius: radius.round,
    backgroundColor: colors.card,
    ...shadow,
  },
  label: { fontSize: fontSize.body, fontFamily: fonts.semiBold, color: colors.text },
});
