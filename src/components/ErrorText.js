import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, fontSize, sizes, spacing } from '../theme';

export default function ErrorText({ message, centered = false }) {
  if (!message) return null;

  return (
    <View style={[styles.row, centered && styles.centered]} accessibilityLiveRegion="polite">
      <Ionicons name="alert-circle" size={sizes.smallIcon} color={colors.accent} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.tiny },
  centered: { justifyContent: 'center' },
  text: { flexShrink: 1, fontSize: fontSize.small, fontFamily: fonts.medium, color: colors.text },
});
