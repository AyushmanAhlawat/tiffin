import { StyleSheet, Text } from 'react-native';
import { colors, fontSize } from '../theme';

export default function ErrorText({ message, centered = false }) {
  if (!message) return null;

  return (
    <Text style={[styles.error, centered && styles.centered]} accessibilityLiveRegion="polite">
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  error: { fontSize: fontSize.small, color: colors.error },
  centered: { textAlign: 'center' },
});
