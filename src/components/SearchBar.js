import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, fontSize, radius, sizes, spacing } from '../theme';

export default function SearchBar({ value, onChange }) {
  return (
    <View style={styles.box}>
      <Text style={styles.icon} importantForAccessibility="no">
        🔍
      </Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder="Search restaurants or cuisines"
        placeholderTextColor={colors.textLight}
        returnKeyType="search"
        autoCorrect={false}
        accessibilityLabel="Search restaurants or cuisines"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: sizes.button,
    marginHorizontal: spacing.medium,
    paddingHorizontal: spacing.medium,
    gap: spacing.small,
    borderRadius: radius.medium,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  icon: { fontSize: fontSize.medium },
  input: { flex: 1, minHeight: sizes.button, fontSize: fontSize.medium, color: colors.text },
});
