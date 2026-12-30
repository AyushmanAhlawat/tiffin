import { Image, Pressable, StyleSheet, Text } from 'react-native';
import { colors, fonts, fontSize, radius, sizes, spacing } from '../theme';

export default function GoogleButton({ onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Continue with Google"
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Image source={require('../../assets/google-logo.png')} style={styles.logo} accessibilityIgnoresInvertColors />
      <Text style={styles.title}>Continue with Google</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'stretch',
    minHeight: sizes.button,
    paddingHorizontal: spacing.large,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.small,
    borderWidth: 1,
    borderColor: colors.googleBorder,
    borderRadius: radius.round,
    backgroundColor: colors.card,
  },
  pressed: { opacity: 0.85 },
  logo: { width: sizes.icon, height: sizes.icon },
  title: { fontSize: fontSize.medium, fontFamily: fonts.semiBold, color: colors.googleText },
});
