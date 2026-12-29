import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import Logo from '../components/Logo';
import { colors, fontSize, spacing } from '../theme';

export default function LoadingScreen() {
  return (
    <View style={styles.screen} accessibilityLabel="Loading Tiffin" accessible>
      <StatusBar style="light" />
      <Logo />
      <Text style={styles.brand}>Tiffin</Text>
      <ActivityIndicator color={colors.onPrimary} size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.medium,
    backgroundColor: colors.primary,
  },
  brand: { fontSize: fontSize.title, fontWeight: '800', color: colors.onPrimary },
});
