import { StyleSheet, Text } from 'react-native';
import { colors, fonts, fontSize, spacing } from '../theme';

export default function SectionTitle({ title }) {
  return (
    <Text style={styles.title} accessibilityRole="header">
      {title}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: { paddingHorizontal: spacing.medium, fontSize: fontSize.heading, fontFamily: fonts.bold, color: colors.text },
});
