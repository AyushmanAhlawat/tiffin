import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useIsFocused } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import MenuRow from '../components/MenuRow';
import { logout } from '../store/authSlice';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';

const menuItems = [
  { icon: 'receipt-outline', title: 'Your orders', href: '/orders' },
  { icon: 'location-outline', title: 'Delivery address', href: '/address' },
  { icon: 'heart-outline', title: 'Favorites', href: '/favorites' },
  { icon: 'images-outline', title: 'Photo credits', href: '/credits' },
  { icon: 'document-text-outline', title: 'Terms of Service', href: '/terms' },
  { icon: 'shield-checkmark-outline', title: 'Privacy Policy', href: '/privacy' },
];

function getInitials(name) {
  return name
    .split(' ')
    .filter((word) => word.length > 0)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  if (!user) return null;

  function confirmLogout() {
    Alert.alert('Log out?', 'Your cart and favorites will be cleared.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => dispatch(logout()) },
    ]);
  }

  return (
    <View style={styles.screen}>
      {isFocused && <StatusBar style="light" />}
      <View style={[styles.statusBarSpace, { height: insets.top }]} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.banner}>
          <View style={styles.avatar} accessibilityLabel={`Initials ${getInitials(user.name)}`} accessible>
            <Text style={styles.initials}>{getInitials(user.name)}</Text>
          </View>
          <Text style={styles.name} accessibilityRole="header">
            {user.name}
          </Text>
          <Text style={styles.detail}>+91 {user.phone}</Text>
          <Text style={styles.detail}>{user.email}</Text>
          <Pressable
            onPress={() => router.push('/edit-profile')}
            accessibilityRole="button"
            accessibilityLabel="Edit profile"
            style={({ pressed }) => [styles.editButton, pressed && styles.pressed]}
          >
            <Ionicons name="create-outline" size={sizes.smallIcon} color={colors.primary} />
            <Text style={styles.editText}>Edit profile</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          {menuItems.map((item, index) => (
            <View key={item.href}>
              {index > 0 && <View style={styles.separator} />}
              <MenuRow icon={item.icon} title={item.title} onPress={() => router.navigate(item.href)} />
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <MenuRow icon="log-out-outline" title="Log out" onPress={confirmLogout} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  statusBarSpace: { backgroundColor: colors.primary },
  content: { gap: spacing.medium, paddingBottom: spacing.large },
  banner: {
    alignItems: 'center',
    gap: spacing.tiny,
    paddingHorizontal: spacing.large,
    paddingTop: spacing.small,
    paddingBottom: spacing.large,
    backgroundColor: colors.primary,
    borderBottomLeftRadius: radius.hero,
    borderBottomRightRadius: radius.hero,
  },
  avatar: {
    width: sizes.avatar,
    height: sizes.avatar,
    marginBottom: spacing.tiny,
    borderRadius: radius.round,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
  },
  initials: { fontSize: fontSize.title, fontFamily: fonts.bold, color: colors.primary },
  name: { fontSize: fontSize.heading, fontFamily: fonts.bold, color: colors.onPrimary, textAlign: 'center' },
  detail: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.onPrimary, textAlign: 'center' },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.small,
    minHeight: sizes.touch,
    marginTop: spacing.small,
    paddingHorizontal: spacing.large,
    borderRadius: radius.round,
    backgroundColor: colors.card,
  },
  pressed: { opacity: 0.85 },
  editText: { fontSize: fontSize.medium, fontFamily: fonts.semiBold, color: colors.primary },
  card: {
    marginHorizontal: spacing.medium,
    overflow: 'hidden',
    borderRadius: radius.large,
    backgroundColor: colors.card,
    ...shadow,
  },
  separator: { height: 1, marginLeft: spacing.medium + sizes.icon + spacing.medium, backgroundColor: colors.border },
});
