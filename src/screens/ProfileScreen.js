import Ionicons from '@expo/vector-icons/Ionicons';
import { StatusBar } from 'expo-status-bar';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import { logout } from '../store/authSlice';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';

function getInitials(name) {
  return name
    .split(' ')
    .filter((word) => word.length > 0)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');
}

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  if (!user) return null;

  function confirmLogout() {
    Alert.alert('Log out?', 'Your cart and favorites will be cleared.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => dispatch(logout()) },
    ]);
  }

  const details = [
    { icon: 'call-outline', label: 'Mobile number', value: `+91 ${user.phone}` },
    { icon: 'mail-outline', label: 'Email', value: user.email },
  ];

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Profile" showBack={false} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatar} accessibilityLabel={`Initials ${getInitials(user.name)}`} accessible>
          <Text style={styles.initials}>{getInitials(user.name)}</Text>
        </View>
        <Text style={styles.name} accessibilityRole="header">
          {user.name}
        </Text>

        <View style={styles.card}>
          {details.map((detail) => (
            <View key={detail.label} style={styles.detailRow}>
              <Ionicons name={detail.icon} size={sizes.icon} color={colors.primary} />
              <View style={styles.detailText}>
                <Text style={styles.detailLabel}>{detail.label}</Text>
                <Text style={styles.detailValue}>{detail.value}</Text>
              </View>
            </View>
          ))}
        </View>

        <PrimaryButton title="Log out" icon="log-out-outline" onPress={confirmLogout} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { alignItems: 'center', gap: spacing.medium, padding: spacing.large },
  avatar: {
    width: sizes.avatar,
    height: sizes.avatar,
    borderRadius: radius.round,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  initials: { fontSize: fontSize.title, fontFamily: fonts.bold, color: colors.onPrimary },
  name: { fontSize: fontSize.heading, fontFamily: fonts.bold, color: colors.text, textAlign: 'center' },
  card: {
    alignSelf: 'stretch',
    gap: spacing.medium,
    padding: spacing.large,
    borderRadius: radius.large,
    backgroundColor: colors.card,
    ...shadow,
  },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.medium },
  detailText: { flex: 1 },
  detailLabel: { fontSize: fontSize.small, fontFamily: fonts.regular, color: colors.textLight },
  detailValue: { fontSize: fontSize.medium, fontFamily: fonts.medium, color: colors.text },
});
