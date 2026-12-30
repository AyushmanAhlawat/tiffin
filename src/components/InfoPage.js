import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from './ScreenHeader';
import { colors, fonts, fontSize, radius, spacing } from '../theme';

export default function InfoPage({ title, paragraphs }) {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader title={title} />
      <ScrollView contentContainerStyle={styles.content}>
        {paragraphs.map((paragraph) => (
          <Text key={paragraph} style={styles.paragraph}>
            {paragraph}
          </Text>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    gap: spacing.medium,
    margin: spacing.medium,
    padding: spacing.large,
    borderRadius: radius.large,
    backgroundColor: colors.card,
  },
  paragraph: { fontSize: fontSize.body, lineHeight: fontSize.body + spacing.small, fontFamily: fonts.regular, color: colors.text },
});
