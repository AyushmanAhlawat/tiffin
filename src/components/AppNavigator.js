import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import LoadingScreen from '../screens/LoadingScreen';
import { restoreSession } from '../store/authSlice';
import { colors } from '../theme';

export default function AppNavigator() {
  const dispatch = useDispatch();
  const status = useSelector((state) => state.auth.status);
  const isLoggedIn = status === 'loggedIn';

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  if (status === 'restoring') return <LoadingScreen />;

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Protected guard={!isLoggedIn} redirectTo="home">
        <Stack.Screen name="index" />
        <Stack.Screen name="register" />
        <Stack.Screen name="otp" />
      </Stack.Protected>
      <Stack.Protected guard={isLoggedIn} redirectTo="index">
        <Stack.Screen name="home" />
        <Stack.Screen name="restaurant/[id]" />
        <Stack.Screen name="cart" />
      </Stack.Protected>
    </Stack>
  );
}
