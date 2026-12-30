import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { selectItemCount, selectItemTotal } from '../store/cartSelectors';
import { colors, fontSize, radius, sizes, spacing } from '../theme';
import { formatPrice } from '../utils/format';

export default function CartBar() {
  const insets = useSafeAreaInsets();
  const itemCount = useSelector(selectItemCount);
  const itemTotal = useSelector(selectItemTotal);

  if (itemCount === 0) return null;

  const itemLabel = itemCount === 1 ? '1 item' : `${itemCount} items`;

  return (
    <View style={[styles.wrapper, { paddingBottom: insets.bottom + spacing.small }]}>
      <Pressable
        onPress={() => router.push('/cart')}
        accessibilityRole="button"
        accessibilityLabel={`${itemLabel}, ${formatPrice(itemTotal)}. View cart`}
        style={({ pressed }) => [styles.bar, pressed && styles.pressed]}
      >
        <View>
          <Text style={styles.count}>{itemLabel}</Text>
          <Text style={styles.total}>{formatPrice(itemTotal)}</Text>
        </View>
        <Text style={styles.action}>View cart ›</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { paddingHorizontal: spacing.medium, paddingTop: spacing.small, backgroundColor: colors.background },
  bar: {
    minHeight: sizes.button + spacing.small,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.small,
    borderRadius: radius.medium,
    backgroundColor: colors.primary,
  },
  pressed: { backgroundColor: colors.primaryPressed },
  count: { fontSize: fontSize.small, fontWeight: '600', color: colors.onPrimary },
  total: { fontSize: fontSize.large, fontWeight: '700', color: colors.onPrimary },
  action: { fontSize: fontSize.medium, fontWeight: '700', color: colors.onPrimary },
});
