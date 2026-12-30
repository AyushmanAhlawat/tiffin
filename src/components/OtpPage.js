import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ErrorText from './ErrorText';
import OtpInput from './OtpInput';
import PrimaryButton from './PrimaryButton';
import ResendTimer from './ResendTimer';
import ScreenHeader from './ScreenHeader';
import TextLink from './TextLink';
import { colors, fonts, fontSize, spacing } from '../theme';
import { isValidOtp } from '../utils/validation';

export default function OtpPage({ title, phone, error, isBusy, isVerifying, onVerify, onResend, onClearError }) {
  const [otp, setOtp] = useState('');

  function handleOtpChange(text) {
    setOtp(text);
    onClearError();
  }

  function handleVerify() {
    if (isValidOtp(otp)) onVerify(otp);
  }

  function handleResend() {
    setOtp('');
    return onResend();
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader title={title} />
      <KeyboardAvoidingView style={styles.screen} behavior="padding">
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" alwaysBounceVertical={false}>
          <View>
            <Text style={styles.message}>Enter the 6-digit code sent to</Text>
            <Text style={styles.phone}>
              +91 {phone.slice(0, 5)} {phone.slice(5)}
            </Text>
          </View>
          <TextLink title="Change number" onPress={() => router.back()} />

          <OtpInput value={otp} onChange={handleOtpChange} hasError={error?.field === 'otp'} />
          <ErrorText message={error?.message} centered />

          <PrimaryButton title="Verify" onPress={handleVerify} disabled={!isValidOtp(otp)} loading={isVerifying} />
          <ResendTimer onResend={handleResend} disabled={isBusy} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.large, paddingTop: spacing.small, gap: spacing.medium },
  message: { fontSize: fontSize.medium, fontFamily: fonts.regular, color: colors.text },
  phone: { fontSize: fontSize.large, fontFamily: fonts.semiBold, color: colors.text },
});
