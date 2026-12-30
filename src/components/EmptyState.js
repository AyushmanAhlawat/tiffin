import { StyleSheet, Text, View } from 'react-native';
import PrimaryButton from './PrimaryButton';
import { colors, fonts, fontSize, spacing } from '../theme';

export default function EmptyState({ emoji, title, message, buttonTitle, onPress }) {
  return (
    <View style={styles.box}>
      <Text style={styles.emoji} allowFontScaling={false}>
        {emoji}
      </Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      <PrimaryButton title={buttonTitle} onPress={onPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.small, padding: spacing.large },
  emoji: { fontSize: fontSize.emojiLarge },
  title: { fontSize: fontSize.heading, fontFamily: fonts.bold, color: colors.text, textAlign: 'center' },
  message: {
    fontSize: fontSize.body,
    fontFamily: fonts.regular,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.small,
  },
});
