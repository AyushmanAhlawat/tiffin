import { Redirect, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import ErrorText from '../components/ErrorText';
import OtpInput from '../components/OtpInput';
import PrimaryButton from '../components/PrimaryButton';
import ResendTimer from '../components/ResendTimer';
import ScreenHeader from '../components/ScreenHeader';
import TextLink from '../components/TextLink';
import { clearError, sendOtp, verifyOtp } from '../store/authSlice';
import { colors, fonts, fontSize, spacing } from '../theme';
import { isValidOtp } from '../utils/validation';

export default function OtpScreen() {
  const dispatch = useDispatch();
  const { pending, status, error } = useSelector((state) => state.auth);
  const [otp, setOtp] = useState('');

  useEffect(() => {
    return () => dispatch(clearError());
  }, [dispatch]);

  if (!pending) return <Redirect href="/" />;

  const isBusy = status === 'sending' || status === 'verifying';

  function handleOtpChange(text) {
    setOtp(text);
    dispatch(clearError());
  }

  function handleVerify() {
    if (isValidOtp(otp)) dispatch(verifyOtp(otp));
  }

  async function handleResend() {
    setOtp('');
    const result = await dispatch(sendOtp(pending));
    return sendOtp.fulfilled.match(result);
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Verify your number" />
      <KeyboardAvoidingView style={styles.screen} behavior="padding">
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" alwaysBounceVertical={false}>
          <View>
            <Text style={styles.message}>Enter the 6-digit code sent to</Text>
            <Text style={styles.phone}>
              +91 {pending.phone.slice(0, 5)} {pending.phone.slice(5)}
            </Text>
          </View>
          <TextLink title="Change number" onPress={() => router.back()} />

          <OtpInput value={otp} onChange={handleOtpChange} hasError={error?.field === 'otp'} />
          <ErrorText message={error?.message} centered />

          <PrimaryButton
            title="Verify"
            onPress={handleVerify}
            disabled={!isValidOtp(otp)}
            loading={status === 'verifying'}
          />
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
