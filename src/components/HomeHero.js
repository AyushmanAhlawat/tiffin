import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import HeroPhoto from './HeroPhoto';
import PrimaryButton from './PrimaryButton';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';
import { isOfferActive, OFFER } from '../utils/bill';
import { formatPrice } from '../utils/format';

export default function HomeHero({ onExplore }) {
  const insets = useSafeAreaInsets();
  const address = useSelector((state) => state.address.address);
  const showOffer = isOfferActive(new Date());

  return (
    <View style={[styles.hero, { paddingTop: insets.top }]}>
      <HeroPhoto source={require('../../assets/food/hero-home.jpg')} shadeColor={colors.heroShadeLight} />
      <View style={styles.topRow}>
        <Pressable
          onPress={() => router.push('/address')}
          accessibilityRole="button"
          accessibilityLabel={address ? `Delivering to ${address.type}, ${address.area}, ${address.city}` : 'Add delivery address'}
          style={({ pressed }) => [styles.address, pressed && styles.pressed]}
        >
          <Ionicons name="location" size={sizes.icon} color={colors.primary} />
          {address ? (
            <View style={styles.addressText}>
              <Text style={styles.addressLabel}>Delivering to {address.type}</Text>
              <Text style={styles.location} numberOfLines={1}>
                {address.area}, {address.city}
              </Text>
            </View>
          ) : (
            <Text style={[styles.location, styles.addressText]} numberOfLines={1}>
              Add delivery address
            </Text>
          )}
          <Ionicons name="chevron-down" size={sizes.smallIcon} color={colors.text} />
        </Pressable>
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
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Up to {OFFER.percent}% OFF</Text>
          </View>
          <Text style={styles.offerNote}>
            On orders of {formatPrice(OFFER.minItemTotal)}+ · up to {formatPrice(OFFER.maxDiscount)} off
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
    paddingHorizontal: spacing.large,
    paddingBottom: sizes.button / 2 + spacing.tiny,
    overflow: 'hidden',
    backgroundColor: colors.subtle,
    borderBottomLeftRadius: radius.hero,
    borderBottomRightRadius: radius.hero,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.small },
  address: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.small, minHeight: sizes.touch },
  addressText: { flexShrink: 1 },
  addressLabel: { fontSize: fontSize.small, fontFamily: fonts.regular, color: colors.text },
  location: { fontSize: fontSize.medium, fontFamily: fonts.semiBold, color: colors.text },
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
  title: { fontSize: fontSize.title, lineHeight: fontSize.title + spacing.tiny, fontFamily: fonts.bold, color: colors.text },
  subtitle: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.text },
  offer: { alignItems: 'flex-start', gap: spacing.tiny, marginTop: spacing.tiny },
  badge: {
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.tiny,
    borderRadius: radius.small,
    backgroundColor: colors.accent,
    transform: [{ rotate: '-3deg' }],
  },
  badgeText: { fontSize: fontSize.price, fontFamily: fonts.bold, color: colors.onPrimary },
  offerNote: { maxWidth: '45%', fontSize: fontSize.small, fontFamily: fonts.medium, color: colors.text },
  explore: { alignSelf: 'flex-start', marginTop: spacing.tiny },
});
