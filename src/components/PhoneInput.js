import { StyleSheet, Text, TextInput, View } from 'react-native';
import ErrorText from './ErrorText';
import { colors, fontSize, radius, sizes, spacing } from '../theme';
import { cleanPhone } from '../utils/validation';

export default function PhoneInput({ value, onChange, error, ref, ...inputProps }) {
  function handleChange(text) {
    onChange(cleanPhone(text).slice(0, 10));
  }

  return (
    <View style={styles.field}>
      <Text style={styles.label}>Mobile number</Text>
      <View style={[styles.box, error && styles.boxError]}>
        <Text style={styles.code}>+91</Text>
        <View style={styles.separator} />
        <TextInput
          ref={ref}
          style={styles.input}
          value={value}
          onChangeText={handleChange}
          placeholder="10-digit mobile number"
          placeholderTextColor={colors.textLight}
          keyboardType="phone-pad"
          autoComplete="tel"
          textContentType="telephoneNumber"
          accessibilityLabel="Mobile number"
          {...inputProps}
        />
      </View>
      <ErrorText message={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { alignSelf: 'stretch', gap: spacing.tiny },
  label: { fontSize: fontSize.small, fontWeight: '600', color: colors.text },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: sizes.button,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.medium,
    paddingHorizontal: spacing.medium,
    gap: spacing.medium,
  },
  boxError: { borderColor: colors.error },
  code: { fontSize: fontSize.medium, fontWeight: '600', color: colors.text },
  separator: { width: 1, alignSelf: 'stretch', marginVertical: spacing.small, backgroundColor: colors.border },
  input: { flex: 1, minHeight: sizes.button, fontSize: fontSize.medium, color: colors.text },
});
