import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';

const PLACEHOLDER = 'Search food or restaurants';

export default function SearchBar({ value, onChange, onPress }) {
  const icon = <Ionicons name="search" size={sizes.smallIcon} color={colors.primary} />;

  if (onPress) {
    return (
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel="Open search" style={styles.box}>
        {icon}
        <Text style={styles.placeholder} numberOfLines={1}>
          {PLACEHOLDER}
        </Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.box}>
      {icon}
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder={PLACEHOLDER}
        placeholderTextColor={colors.textLight}
        returnKeyType="search"
        autoCorrect={false}
        accessibilityLabel="Search dishes and restaurants"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: sizes.button,
    paddingHorizontal: spacing.small + spacing.tiny,
    gap: spacing.tiny,
    borderRadius: radius.round,
    backgroundColor: colors.card,
    ...shadow,
  },
  placeholder: { flex: 1, fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.textLight },
  input: { flex: 1, minHeight: sizes.button, fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.text },
});
