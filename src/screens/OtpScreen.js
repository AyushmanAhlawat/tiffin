import { Redirect } from 'expo-router';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import OtpPage from '../components/OtpPage';
import { clearError, sendOtp, verifyOtp } from '../store/authSlice';

export default function OtpScreen() {
  const dispatch = useDispatch();
  const { pending, status, error } = useSelector((state) => state.auth);

  useEffect(() => {
    return () => dispatch(clearError());
  }, [dispatch]);

  if (!pending) return <Redirect href="/" />;

  async function handleResend() {
    const result = await dispatch(sendOtp(pending));
    return sendOtp.fulfilled.match(result);
  }

  return (
    <OtpPage
      title="Verify your number"
      phone={pending.phone}
      error={error}
      isBusy={status === 'sending' || status === 'verifying'}
      isVerifying={status === 'verifying'}
      onVerify={(otp) => dispatch(verifyOtp(otp))}
      onResend={handleResend}
      onClearError={() => dispatch(clearError())}
    />
  );
}
