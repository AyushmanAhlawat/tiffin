import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import HeroPhoto from './HeroPhoto';
import PrimaryButton from './PrimaryButton';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';
import { isOfferActive, OFFER } from '../utils/bill';

export default function HomeHero({ onExplore }) {
  const insets = useSafeAreaInsets();
  const address = useSelector((state) => state.address.address);
  const showOffer = isOfferActive(new Date());

  return (
    <View style={styles.hero}>
      <HeroPhoto source={require('../../assets/food/hero-home.jpg')} />
      <View style={[styles.content, { paddingTop: insets.top + spacing.small }]}>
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
          {'Your Next\nCraving Awaits'}
        </Text>
        <Text style={styles.subtitle}>Freshly made. Always delicious.</Text>

        {showOffer && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Up to {OFFER.percent}% OFF</Text>
          </View>
        )}
        <View style={styles.explore}>
          <PrimaryButton title="Explore Menu" icon="arrow-forward" onPress={onExplore} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    overflow: 'hidden',
    backgroundColor: colors.subtle,
    borderBottomLeftRadius: radius.hero,
    borderBottomRightRadius: radius.hero,
  },
  content: {
    alignItems: 'flex-start',
    gap: spacing.small,
    paddingHorizontal: spacing.large,
    paddingBottom: sizes.button / 2 + spacing.medium,
  },
  topRow: { alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', gap: spacing.small, marginBottom: spacing.medium },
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
  title: { fontSize: fontSize.heading, lineHeight: fontSize.heading + spacing.small, fontFamily: fonts.bold, color: colors.text },
  subtitle: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.text },
  badge: {
    marginTop: spacing.tiny,
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.tiny,
    borderRadius: radius.small,
    backgroundColor: colors.accent,
    transform: [{ rotate: '-3deg' }],
  },
  badgeText: { fontSize: fontSize.price, fontFamily: fonts.bold, color: colors.onPrimary },
  explore: { marginTop: spacing.tiny },
});
