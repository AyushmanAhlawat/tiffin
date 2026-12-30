import Ionicons from '@expo/vector-icons/Ionicons';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import LoadingScreen from '../screens/LoadingScreen';
import { restoreSession } from '../store/authSlice';
import { colors, fonts } from '../theme';

const fontFiles = {
  [fonts.regular]: require('../../assets/fonts/Poppins-Regular.ttf'),
  [fonts.medium]: require('../../assets/fonts/Poppins-Medium.ttf'),
  [fonts.semiBold]: require('../../assets/fonts/Poppins-SemiBold.ttf'),
  [fonts.bold]: require('../../assets/fonts/Poppins-Bold.ttf'),
  [fonts.handwritten]: require('../../assets/fonts/Caveat-Bold.ttf'),
  ...Ionicons.font,
};

export default function AppNavigator() {
  const dispatch = useDispatch();
  const status = useSelector((state) => state.auth.status);
  const [fontsLoaded, fontError] = useFonts(fontFiles);
  const isLoggedIn = status === 'loggedIn';

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  if (status === 'restoring' || (!fontsLoaded && !fontError)) return <LoadingScreen />;

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Protected guard={!isLoggedIn} redirectTo="(tabs)">
        <Stack.Screen name="index" />
        <Stack.Screen name="register" />
        <Stack.Screen name="otp" />
      </Stack.Protected>
      <Stack.Protected guard={isLoggedIn} redirectTo="index">
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="restaurant/[id]" />
        <Stack.Screen name="cart" />
        <Stack.Screen name="edit-profile" />
        <Stack.Screen name="verify-phone" />
        <Stack.Screen name="address" />
        <Stack.Screen name="checkout" />
        <Stack.Screen name="order-placed/[id]" />
        <Stack.Screen name="order/[id]" />
      </Stack.Protected>
      <Stack.Screen name="terms" />
      <Stack.Screen name="privacy" />
      <Stack.Screen name="credits" />
    </Stack>
  );
}
