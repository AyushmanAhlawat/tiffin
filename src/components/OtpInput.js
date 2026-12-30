import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, fonts, fontSize, radius, sizes, spacing } from '../theme';

const BOXES = [0, 1, 2, 3, 4, 5];

export default function OtpInput({ value, onChange, hasError }) {
  function handleChange(text) {
    onChange(text.replace(/[^0-9]/g, '').slice(0, BOXES.length));
  }

  return (
    <View style={styles.row}>
      {BOXES.map((index) => (
        <View
          key={index}
          style={[
            styles.box,
            index === value.length && styles.boxActive,
            hasError && styles.boxError,
          ]}
        >
          <Text style={styles.digit}>{value[index]}</Text>
        </View>
      ))}

      <TextInput
        style={styles.hiddenInput}
        value={value}
        onChangeText={handleChange}
        keyboardType="number-pad"
        autoComplete="sms-otp"
        textContentType="oneTimeCode"
        autoFocus
        caretHidden
        accessibilityLabel="Enter the 6-digit OTP"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignSelf: 'stretch', gap: spacing.small },
  box: {
    flex: 1,
    minHeight: sizes.otpBox,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.medium,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
  },
  boxActive: { borderColor: colors.primary, borderWidth: 2 },
  boxError: { borderColor: colors.accent },
  digit: { fontSize: fontSize.otpDigit, fontFamily: fonts.semiBold, color: colors.text },
  hiddenInput: { ...StyleSheet.absoluteFill, opacity: 0 },
});
