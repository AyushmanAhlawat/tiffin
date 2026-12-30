import { StatusBar } from 'expo-status-bar';
import { Alert, FlatList, Image, Linking, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader';
import TextLink from '../components/TextLink';
import photoCredits from '../data/photoCredits';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';

function openLink(url) {
  Linking.openURL(url).catch(() => Alert.alert('Could not open the link', 'Please try again later.'));
}

export default function CreditsScreen() {
  function renderCredit({ item }) {
    return (
      <View style={styles.card}>
        <View style={styles.titleRow}>
          <Image source={item.image} style={styles.photo} accessibilityIgnoresInvertColors />
          <View style={styles.titleText}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.file}>{item.file}</Text>
          </View>
        </View>
        <Text style={styles.line}>
          <Text style={styles.label}>Photographer: </Text>
          {item.author}
        </Text>
        <Text style={styles.line}>
          <Text style={styles.label}>Source: </Text>
          {item.source}
        </Text>
        <Text style={styles.line}>
          <Text style={styles.label}>Licence: </Text>
          {item.licence}
        </Text>
        <Text style={styles.line}>
          <Text style={styles.label}>Changes: </Text>
          {item.changes}
        </Text>
        <View style={styles.links}>
          {item.sourceUrl && <TextLink title="Open source" onPress={() => openLink(item.sourceUrl)} />}
          {item.licenceUrl && <TextLink title="Open licence" onPress={() => openLink(item.licenceUrl)} />}
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Photo credits" />
      <FlatList
        data={photoCredits}
        keyExtractor={(item) => item.file}
        renderItem={renderCredit}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { gap: spacing.medium, padding: spacing.medium },
  card: {
    gap: spacing.tiny,
    padding: spacing.medium,
    borderRadius: radius.large,
    backgroundColor: colors.card,
    ...shadow,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.medium, marginBottom: spacing.small },
  photo: { width: sizes.thumbnail, height: sizes.thumbnail, borderRadius: radius.medium },
  titleText: { flex: 1 },
  title: { fontSize: fontSize.medium, fontFamily: fonts.semiBold, color: colors.text },
  file: { fontSize: fontSize.small, fontFamily: fonts.regular, color: colors.textLight },
  line: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.text },
  label: { fontFamily: fonts.semiBold },
  links: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.small },
});
