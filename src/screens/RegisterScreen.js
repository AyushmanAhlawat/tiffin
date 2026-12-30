import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import ErrorText from '../components/ErrorText';
import PhoneInput from '../components/PhoneInput';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import TextField from '../components/TextField';
import TextLink from '../components/TextLink';
import { clearError, sendOtp } from '../store/authSlice';
import { colors, fonts, fontSize, spacing } from '../theme';
import { cleanEmail, cleanName, cleanPhone, getEmailError, getNameError, getPhoneError } from '../utils/validation';

export default function RegisterScreen() {
  const params = useLocalSearchParams();
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.auth);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState(cleanPhone(String(params.phone ?? '')).slice(0, 10));
  const [touched, setTouched] = useState({ name: false, email: false, phone: false });
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  const errors = { name: getNameError(name), email: getEmailError(email), phone: getPhoneError(phone) };
  const isFormValid = !errors.name && !errors.email && !errors.phone;

  useEffect(() => {
    return () => dispatch(clearError());
  }, [dispatch]);

  function shownError(field) {
    if (touched[field] && errors[field]) return errors[field];
    return error?.field === field ? error.message : '';
  }

  function markTouched(field) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function changeField(setValue, text) {
    setValue(text);
    dispatch(clearError());
  }

  async function handleCreate() {
    setTouched({ name: true, email: true, phone: true });
    if (!isFormValid) return;

    const details = { mode: 'register', name: cleanName(name), email: cleanEmail(email), phone };
    const result = await dispatch(sendOtp(details));
    if (sendOtp.fulfilled.match(result)) router.push('/otp');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Create account" />
      <KeyboardAvoidingView style={styles.screen} behavior="padding">
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled" alwaysBounceVertical={false}>
          <Text style={styles.intro}>Order home-style meals in a few taps. We will send an OTP to verify your number.</Text>

          <TextField
            label="Full name"
            value={name}
            onChangeText={(text) => changeField(setName, text)}
            onBlur={() => markTouched('name')}
            error={shownError('name')}
            placeholder="e.g. Priya Verma"
            autoCapitalize="words"
            autoComplete="name"
            textContentType="name"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => emailRef.current?.focus()}
          />
          <TextField
            ref={emailRef}
            label="Email"
            value={email}
            onChangeText={(text) => changeField(setEmail, text)}
            onBlur={() => markTouched('email')}
            error={shownError('email')}
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => phoneRef.current?.focus()}
          />
          {error?.field === 'email' && error.code === 'taken' && (
            <TextLink title="Log in instead" onPress={() => router.back()} />
          )}
          <PhoneInput
            ref={phoneRef}
            label="Mobile number"
            value={phone}
            onChange={(text) => changeField(setPhone, text)}
            onBlur={() => markTouched('phone')}
            error={shownError('phone')}
            returnKeyType="done"
            onSubmitEditing={handleCreate}
          />
          {error?.field === 'phone' && error.code === 'taken' && (
            <TextLink title="Log in instead" onPress={() => router.back()} />
          )}

          <PrimaryButton
            title="Create account"
            icon="arrow-forward"
            onPress={handleCreate}
            disabled={!isFormValid}
            loading={status === 'sending'}
          />
          <ErrorText message={error && !error.field ? error.message : ''} centered />

          <View style={styles.switchRow}>
            <Text style={styles.switchText}>Already have an account?</Text>
            <TextLink title="Log in" onPress={() => router.back()} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  form: { padding: spacing.large, paddingTop: spacing.small, gap: spacing.medium },
  intro: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.text },
  switchRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' },
  switchText: { fontSize: fontSize.medium, fontFamily: fonts.regular, color: colors.text },
});
