import { Redirect, router } from 'expo-router';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import OtpPage from '../components/OtpPage';
import { clearProfileError, sendPhoneOtp, verifyPhoneOtp } from '../store/profileSlice';

export default function VerifyPhoneScreen() {
  const dispatch = useDispatch();
  const { pending, status, error } = useSelector((state) => state.profile);

  useEffect(() => {
    return () => dispatch(clearProfileError());
  }, [dispatch]);

  if (!pending) return <Redirect href="/profile" />;

  async function handleVerify(otp) {
    const result = await dispatch(verifyPhoneOtp(otp));
    if (verifyPhoneOtp.fulfilled.match(result)) router.back();
  }

  async function handleResend() {
    const result = await dispatch(sendPhoneOtp(pending));
    return sendPhoneOtp.fulfilled.match(result);
  }

  return (
    <OtpPage
      title="Verify new number"
      phone={pending.phone}
      error={error}
      isBusy={status === 'sending' || status === 'verifying'}
      isVerifying={status === 'verifying'}
      onVerify={handleVerify}
      onResend={handleResend}
      onClearError={() => dispatch(clearProfileError())}
    />
  );
}
