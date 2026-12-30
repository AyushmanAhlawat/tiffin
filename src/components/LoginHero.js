import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HeroPhoto from './HeroPhoto';
import Logo from './Logo';
import { colors, fonts, fontSize, sizes, spacing } from '../theme';

export default function LoginHero() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.hero}>
      <HeroPhoto source={require('../../assets/food/hero-login.jpg')} />
      <View style={[styles.content, { paddingTop: insets.top + spacing.medium }]}>
        <Logo />
        <Text style={styles.title} accessibilityRole="header">
          Cravings made easy
        </Text>
        <Text style={styles.text}>Fresh ingredients, great taste, delivered to your door.</Text>
      </View>
      <View style={styles.curve} />
    </View>
  );
}

const curveSize = 2 * (sizes.heroCurve + sizes.heroCurveEdge);

const styles = StyleSheet.create({
  hero: { overflow: 'hidden', backgroundColor: colors.primary },
  content: {
    gap: spacing.small,
    paddingHorizontal: spacing.large,
    paddingBottom: sizes.heroCurveEdge,
  },
  title: {
    maxWidth: '55%',
    marginTop: spacing.small,
    fontSize: fontSize.handwritten,
    lineHeight: fontSize.handwritten,
    fontFamily: fonts.handwritten,
    color: colors.onPrimary,
    transform: [{ rotate: '-4deg' }],
  },
  text: { maxWidth: '50%', fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.onPrimary },
  curve: {
    position: 'absolute',
    left: '50%',
    bottom: -sizes.heroCurveEdge,
    width: curveSize,
    height: curveSize,
    marginLeft: -curveSize / 2,
    borderRadius: curveSize / 2,
    borderWidth: sizes.heroCurveEdge,
    borderColor: colors.background,
  },
});
