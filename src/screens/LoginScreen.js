import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import ErrorText from '../components/ErrorText';
import Logo from '../components/Logo';
import PhoneInput from '../components/PhoneInput';
import PrimaryButton from '../components/PrimaryButton';
import TextLink from '../components/TextLink';
import { clearError, sendOtp } from '../store/authSlice';
import { colors, fontSize, radius, sizes, spacing } from '../theme';
import { getPhoneError, isValidPhone } from '../utils/validation';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.auth);
  const [phone, setPhone] = useState('');
  const [isPhoneTouched, setIsPhoneTouched] = useState(false);

  const phoneError = isPhoneTouched ? getPhoneError(phone) : '';
  const serverPhoneError = error?.field === 'phone' ? error.message : '';

  function handlePhoneChange(text) {
    setPhone(text);
    dispatch(clearError());
  }

  async function handleContinue() {
    setIsPhoneTouched(true);
    if (!isValidPhone(phone)) return;

    const result = await dispatch(sendOtp({ mode: 'login', name: '', email: '', phone }));
    if (sendOtp.fulfilled.match(result)) router.push('/otp');
  }

  function openRegister() {
    dispatch(clearError());
    router.push({ pathname: '/register', params: { phone } });
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior="padding">
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.large }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.banner, { paddingTop: insets.top + spacing.large }]}>
          <Text style={styles.foodRow} allowFontScaling={false} importantForAccessibility="no">
            🍛  🥘  🫓  🍮
          </Text>
          <Logo />
          <Text style={styles.brand}>Tiffin</Text>
          <Text style={styles.tagline}>Home-style meals, delivered hot</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.heading} accessibilityRole="header">
            Log in or sign up
          </Text>
          <PhoneInput
            value={phone}
            onChange={handlePhoneChange}
            onBlur={() => setIsPhoneTouched(true)}
            error={phoneError || serverPhoneError}
            returnKeyType="done"
            onSubmitEditing={handleContinue}
          />
          {error?.code === 'noAccount' && <TextLink title="Create an account" onPress={openRegister} />}
          <PrimaryButton
            title="Continue"
            onPress={handleContinue}
            disabled={!isValidPhone(phone)}
            loading={status === 'sending'}
          />
          <ErrorText message={error && !error.field ? error.message : ''} centered />

          <View style={styles.switchRow}>
            <Text style={styles.switchText}>New to Tiffin?</Text>
            <TextLink title="Register" onPress={openRegister} />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1 },
  banner: {
    minHeight: sizes.banner,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.small,
    paddingHorizontal: spacing.large,
    paddingBottom: spacing.large,
    backgroundColor: colors.primary,
    borderBottomLeftRadius: radius.banner,
    borderBottomRightRadius: radius.banner,
  },
  foodRow: { fontSize: fontSize.emojiSmall, marginBottom: spacing.small },
  brand: { fontSize: fontSize.title, fontWeight: '800', color: colors.onPrimary },
  tagline: { fontSize: fontSize.medium, color: colors.onPrimary, textAlign: 'center' },
  form: { padding: spacing.large, gap: spacing.medium },
  heading: { fontSize: fontSize.heading, fontWeight: '700', color: colors.text, textAlign: 'center' },
  switchRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' },
  switchText: { fontSize: fontSize.medium, color: colors.textLight },
});
