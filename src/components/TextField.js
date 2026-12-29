import { StyleSheet, Text, TextInput, View } from 'react-native';
import ErrorText from './ErrorText';
import { colors, fontSize, radius, sizes, spacing } from '../theme';

export default function TextField({ label, error, ref, ...inputProps }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        ref={ref}
        style={[styles.input, error && styles.inputError]}
        placeholderTextColor={colors.textLight}
        accessibilityLabel={label}
        {...inputProps}
      />
      <ErrorText message={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { alignSelf: 'stretch', gap: spacing.tiny },
  label: { fontSize: fontSize.small, fontWeight: '600', color: colors.text },
  input: {
    minHeight: sizes.button,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.medium,
    paddingHorizontal: spacing.medium,
    fontSize: fontSize.medium,
    color: colors.text,
  },
  inputError: { borderColor: colors.error },
});
