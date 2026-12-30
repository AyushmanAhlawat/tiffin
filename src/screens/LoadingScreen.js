import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import Logo from '../components/Logo';
import { colors, spacing } from '../theme';

export default function LoadingScreen() {
  return (
    <View style={styles.screen} accessibilityLabel="Loading Tiffin" accessible>
      <StatusBar style="light" />
      <Logo />
      <ActivityIndicator color={colors.onPrimary} size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.large,
    backgroundColor: colors.primary,
  },
});
