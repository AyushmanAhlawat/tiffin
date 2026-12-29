import { StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, radius, sizes } from '../theme';

export default function Logo() {
  return (
    <View style={styles.logo} accessibilityLabel="Tiffin logo" accessible>
      <Text style={styles.emoji} allowFontScaling={false}>🍱</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: sizes.logo,
    height: sizes.logo,
    borderRadius: radius.large,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  emoji: { fontSize: fontSize.emojiLogo },
});
