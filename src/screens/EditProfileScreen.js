import Ionicons from '@expo/vector-icons/Ionicons';
import { router, usePreventRemove } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import ErrorText from '../components/ErrorText';
import PhoneInput from '../components/PhoneInput';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import TextField from '../components/TextField';
import { clearProfileError, resetProfile, saveProfile, sendPhoneOtp } from '../store/profileSlice';
import { colors, fonts, fontSize, sizes, spacing } from '../theme';
import { cleanEmail, cleanText, getEmailError, getNameError, getPhoneError } from '../utils/validation';

export default function EditProfileScreen() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { status, error } = useSelector((state) => state.profile);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [touched, setTouched] = useState({ name: false, email: false, phone: false });
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  const errors = { name: getNameError(name), email: getEmailError(email), phone: getPhoneError(phone) };
  const isFormValid = !errors.name && !errors.email && !errors.phone;
  const details = { name: cleanText(name), email: cleanEmail(email), phone };
  const isPhoneChanged = phone !== user.phone;
  const hasChanges = details.name !== user.name || details.email !== user.email || isPhoneChanged;
  const isBusy = status === 'saving' || status === 'sending';

  useEffect(() => {
    return () => dispatch(resetProfile());
  }, [dispatch]);

  usePreventRemove(hasChanges, ({ repeat }) => {
    if (isBusy) return;

    Alert.alert('Discard changes?', 'Your changes have not been saved.', [
      { text: 'Keep editing', style: 'cancel' },
      {
        text: 'Discard',
        style: 'destructive',
        onPress: () => {
          setName(user.name);
          setEmail(user.email);
          setPhone(user.phone);
          repeat();
        },
      },
    ]);
  });

  function shownError(field) {
    if (touched[field] && errors[field]) return errors[field];
    return error?.field === field ? error.message : '';
  }

  function markTouched(field) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function changeField(setValue, text) {
    setValue(text);
    dispatch(clearProfileError());
  }

  async function handleSave() {
    setTouched({ name: true, email: true, phone: true });
    if (!isFormValid || !hasChanges) return;

    if (isPhoneChanged) {
      const result = await dispatch(sendPhoneOtp(details));
      if (sendPhoneOtp.fulfilled.match(result)) router.push('/verify-phone');
    } else {
      dispatch(saveProfile(details));
    }
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Edit profile" />
      <KeyboardAvoidingView style={styles.screen} behavior="padding">
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled" alwaysBounceVertical={false}>
          <Text style={styles.intro}>A new mobile number is saved only after you enter the OTP we send to it.</Text>

          <TextField
            label="Full name"
            value={name}
            onChangeText={(text) => changeField(setName, text)}
            onBlur={() => markTouched('name')}
            error={shownError('name')}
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
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => phoneRef.current?.focus()}
          />
          <PhoneInput
            ref={phoneRef}
            label="Mobile number"
            value={phone}
            onChange={(text) => changeField(setPhone, text)}
            onBlur={() => markTouched('phone')}
            error={shownError('phone')}
            returnKeyType="done"
            onSubmitEditing={handleSave}
          />
        </ScrollView>

        <View style={styles.footer}>
          {status === 'saved' && !hasChanges && (
            <View style={styles.savedRow} accessibilityLiveRegion="polite">
              <Ionicons name="checkmark-circle" size={sizes.smallIcon} color={colors.primary} />
              <Text style={styles.savedText}>Your profile is saved</Text>
            </View>
          )}
          <ErrorText message={error && !error.field ? error.message : ''} centered />
          <PrimaryButton
            title={isPhoneChanged ? 'Send OTP to save' : 'Save'}
            icon={isPhoneChanged ? 'arrow-forward' : 'checkmark'}
            onPress={handleSave}
            disabled={!isFormValid || !hasChanges}
            loading={isBusy}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  form: { padding: spacing.large, paddingTop: spacing.small, gap: spacing.medium },
  intro: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.text },
  footer: { gap: spacing.small, paddingHorizontal: spacing.large, paddingVertical: spacing.medium },
  savedRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.tiny },
  savedText: { fontSize: fontSize.small, fontFamily: fonts.medium, color: colors.text },
});
