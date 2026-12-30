import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import ErrorText from './ErrorText';
import { colors, fonts, fontSize, radius, sizes, spacing } from '../theme';
import { cleanPhone } from '../utils/validation';

export default function PhoneInput({ value, onChange, error, label, ref, ...inputProps }) {
  function handleChange(text) {
    onChange(cleanPhone(text).slice(0, 10));
  }

  return (
    <View style={styles.field}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.box, error && styles.boxError]}>
        <Ionicons name="call" size={sizes.icon} color={colors.primary} />
        <Text style={styles.code}>+91</Text>
        <View style={styles.separator} />
        <TextInput
          ref={ref}
          style={styles.input}
          value={value}
          onChangeText={handleChange}
          placeholder="Enter mobile number"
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
  label: { fontSize: fontSize.small, fontFamily: fonts.medium, color: colors.text },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: sizes.button + spacing.tiny,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.round,
    paddingHorizontal: spacing.large,
    gap: spacing.small,
    backgroundColor: colors.card,
  },
  boxError: { borderColor: colors.accent },
  code: { fontSize: fontSize.medium, fontFamily: fonts.medium, color: colors.text },
  separator: { width: 1.5, alignSelf: 'stretch', marginVertical: spacing.small, backgroundColor: colors.border },
  input: { flex: 1, minHeight: sizes.button, fontSize: fontSize.medium, fontFamily: fonts.regular, color: colors.text },
});
