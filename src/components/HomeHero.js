import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PrimaryButton from './PrimaryButton';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';
import { isOfferActive, OFFER } from '../utils/bill';
import { formatPrice } from '../utils/format';

export default function HomeHero({ onExplore }) {
  const insets = useSafeAreaInsets();
  const showOffer = isOfferActive(new Date());

  return (
    <View style={[styles.hero, { paddingTop: insets.top + spacing.medium }]}>
      <View style={styles.topRow}>
        <Ionicons name="location" size={sizes.icon} color={colors.primary} />
        <Text style={styles.location}>Delivering in Noida</Text>
        <Pressable
          onPress={() => router.navigate('/profile')}
          accessibilityRole="button"
          accessibilityLabel="Open profile"
          style={({ pressed }) => [styles.profile, pressed && styles.pressed]}
        >
          <Ionicons name="person-outline" size={sizes.icon} color={colors.primary} />
        </Pressable>
      </View>

      <Text style={styles.title} accessibilityRole="header">
        Your Next Craving Awaits
      </Text>
      <Text style={styles.subtitle}>Freshly made. Always delicious.</Text>

      {showOffer && (
        <View style={styles.offer}>
          <Text style={styles.offerLabel}>New Year offer</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Up to {OFFER.percent}% OFF</Text>
          </View>
          <Text style={styles.offerNote}>
            {OFFER.percent}% off up to {formatPrice(OFFER.maxDiscount)} on orders of {formatPrice(OFFER.minItemTotal)}{' '}
            or more, till {OFFER.lastDay}.
          </Text>
        </View>
      )}

      <View style={styles.explore}>
        <PrimaryButton title="Explore Menu" icon="arrow-forward" onPress={onExplore} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: spacing.small,
    paddingHorizontal: spacing.large,
    paddingBottom: spacing.extraLarge + spacing.large,
    backgroundColor: colors.subtle,
    borderBottomLeftRadius: radius.hero,
    borderBottomRightRadius: radius.hero,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.small, marginBottom: spacing.small },
  location: { flex: 1, fontSize: fontSize.medium, fontFamily: fonts.semiBold, color: colors.text },
  profile: {
    width: sizes.touch,
    height: sizes.touch,
    borderRadius: radius.round,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    ...shadow,
  },
  pressed: { opacity: 0.7 },
  title: { fontSize: fontSize.title, lineHeight: fontSize.title + spacing.small, fontFamily: fonts.bold, color: colors.text },
  subtitle: { fontSize: fontSize.medium, fontFamily: fonts.regular, color: colors.text },
  offer: { alignItems: 'flex-start', gap: spacing.small, marginTop: spacing.small },
  offerLabel: { fontSize: fontSize.small, fontFamily: fonts.semiBold, color: colors.text, textTransform: 'uppercase' },
  badge: {
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.tiny,
    borderRadius: radius.small,
    backgroundColor: colors.accent,
    transform: [{ rotate: '-3deg' }],
  },
  badgeText: { fontSize: fontSize.price, fontFamily: fonts.bold, color: colors.onPrimary },
  offerNote: { fontSize: fontSize.small, fontFamily: fonts.regular, color: colors.text },
  explore: { alignSelf: 'flex-start', marginTop: spacing.small },
});
