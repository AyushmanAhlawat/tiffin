import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import ErrorText from '../components/ErrorText';
import GoogleButton from '../components/GoogleButton';
import HeroPhoto from '../components/HeroPhoto';
import Logo from '../components/Logo';
import PhoneInput from '../components/PhoneInput';
import PrimaryButton from '../components/PrimaryButton';
import TextLink from '../components/TextLink';
import { clearError, sendOtp } from '../store/authSlice';
import { colors, fonts, fontSize, heroShare, radius, spacing } from '../theme';
import { getPhoneError, isValidPhone } from '../utils/validation';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.auth);
  const [phone, setPhone] = useState('');
  const [isPhoneTouched, setIsPhoneTouched] = useState(false);
  const [isGoogleNoticeVisible, setIsGoogleNoticeVisible] = useState(false);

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
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.medium }]}
        keyboardShouldPersistTaps="handled"
        alwaysBounceVertical={false}
      >
        <View style={[styles.hero, { minHeight: height * heroShare.login, paddingTop: insets.top + spacing.small }]}>
          <HeroPhoto source={require('../../assets/food/hero-login.jpg')} shadeColor={colors.heroShadeDark} />
          <Logo />
          <Text style={styles.heroTitle}>Cravings Made Easy</Text>
          <Text style={styles.heroText}>Fresh ingredients, great taste, delivered to your door.</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.heading} accessibilityRole="header">
            Good Food. Better Mood.
          </Text>
          <Text style={styles.intro}>
            Enter your mobile number to get started and explore delicious food near you.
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
            icon="arrow-forward"
            onPress={handleContinue}
            disabled={!isValidPhone(phone)}
            loading={status === 'sending'}
          />
          <ErrorText message={error && !error.field ? error.message : ''} centered />

          <View style={styles.orRow}>
            <View style={styles.orLine} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.orLine} />
          </View>
          <GoogleButton onPress={() => setIsGoogleNoticeVisible(true)} />
          {isGoogleNoticeVisible && (
            <Text style={styles.smallText} accessibilityLiveRegion="polite">
              Google login is coming soon
            </Text>
          )}

          <View style={styles.row}>
            <Text style={styles.smallText}>New to Tiffin?</Text>
            <TextLink title="Register" onPress={openRegister} />
          </View>

          <View>
            <Text style={styles.smallText}>By continuing, you agree to our</Text>
            <View style={styles.row}>
              <TextLink title="Terms of Service" onPress={() => router.push('/terms')} />
              <Text style={styles.smallText}>and</Text>
              <TextLink title="Privacy Policy" onPress={() => router.push('/privacy')} />
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1 },
  hero: {
    gap: spacing.tiny,
    paddingHorizontal: spacing.large,
    paddingBottom: spacing.medium,
    overflow: 'hidden',
    backgroundColor: colors.primary,
    borderBottomLeftRadius: radius.hero,
    borderBottomRightRadius: radius.hero,
  },
  heroTitle: {
    maxWidth: '50%',
    fontSize: fontSize.title,
    lineHeight: fontSize.title + spacing.small,
    fontFamily: fonts.bold,
    color: colors.onPrimary,
  },
  heroText: { maxWidth: '44%', fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.onPrimary },
  form: { paddingHorizontal: spacing.large, paddingTop: spacing.medium, gap: spacing.small },
  heading: { fontSize: fontSize.heading, fontFamily: fonts.bold, color: colors.text, textAlign: 'center' },
  intro: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.text, textAlign: 'center' },
  orRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.medium },
  orLine: { flex: 1, height: 1, backgroundColor: colors.textLight },
  orText: { fontSize: fontSize.small, fontFamily: fonts.medium, color: colors.text },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' },
  smallText: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.text, textAlign: 'center' },
});
