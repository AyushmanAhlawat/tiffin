import { StyleSheet, Text, View } from 'react-native';
import VegMark from './VegMark';
import { colors, fonts, fontSize, radius, spacing } from '../theme';

export default function PureVegLabel() {
  return (
    <View style={styles.label}>
      <VegMark isVeg />
      <Text style={styles.text}>Pure veg</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.tiny,
    paddingHorizontal: spacing.small,
    paddingVertical: spacing.tiny,
    borderRadius: radius.small,
    backgroundColor: colors.subtle,
  },
  text: { fontSize: fontSize.small, fontFamily: fonts.semiBold, color: colors.text },
});
