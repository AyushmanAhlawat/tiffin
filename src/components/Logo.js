import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, fontSize, sizes, spacing } from '../theme';

export default function Logo() {
  return (
    <View style={styles.logo} accessible accessibilityLabel="Tiffin">
      <Ionicons name="leaf" size={sizes.icon} color={colors.onPrimary} />
      <Text style={styles.name}>Tiffin</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  logo: { flexDirection: 'row', alignItems: 'center', gap: spacing.small },
  name: { fontSize: fontSize.title, fontFamily: fonts.bold, color: colors.onPrimary },
});
