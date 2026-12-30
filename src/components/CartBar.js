import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import { selectItemCount, selectItemTotal } from '../store/cartSelectors';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';
import { formatPrice } from '../utils/format';

export default function CartBar() {
  const itemCount = useSelector(selectItemCount);
  const itemTotal = useSelector(selectItemTotal);

  if (itemCount === 0) return null;

  const itemLabel = itemCount === 1 ? '1 item' : `${itemCount} items`;

  return (
    <View style={styles.wrapper}>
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
        <View style={styles.action}>
          <Text style={styles.actionText}>View cart</Text>
          <Ionicons name="arrow-forward" size={sizes.icon} color={colors.onPrimary} />
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { paddingHorizontal: spacing.medium, paddingVertical: spacing.small },
  bar: {
    minHeight: sizes.button + spacing.small,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.large,
    paddingVertical: spacing.small,
    borderRadius: radius.round,
    backgroundColor: colors.primary,
    ...shadow,
  },
  pressed: { opacity: 0.85 },
  count: { fontSize: fontSize.small, fontFamily: fonts.medium, color: colors.onPrimary },
  total: { fontSize: fontSize.large, fontFamily: fonts.bold, color: colors.onPrimary },
  action: { flexDirection: 'row', alignItems: 'center', gap: spacing.small },
  actionText: { fontSize: fontSize.medium, fontFamily: fonts.semiBold, color: colors.onPrimary },
});
