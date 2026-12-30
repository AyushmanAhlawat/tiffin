import { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import TextLink from './TextLink';
import { colors, fonts, fontSize, sizes } from '../theme';

const WAIT_SECONDS = 30;

export default function ResendTimer({ onResend, disabled }) {
  const [seconds, setSeconds] = useState(WAIT_SECONDS);

  useEffect(() => {
    if (seconds === 0) return;

    const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  async function handleResend() {
    const isSent = await onResend();
    if (isSent) setSeconds(WAIT_SECONDS);
  }

  if (seconds > 0) {
    return <Text style={styles.waiting}>Resend OTP in {seconds}s</Text>;
  }

  return <TextLink title="Resend OTP" onPress={handleResend} disabled={disabled} />;
}

const styles = StyleSheet.create({
  waiting: {
    minHeight: sizes.touch,
    textAlignVertical: 'center',
    fontSize: fontSize.medium,
    fontFamily: fonts.regular,
    color: colors.text,
    textAlign: 'center',
  },
});
