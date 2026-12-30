import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import AddressDetails from '../components/AddressDetails';
import AddressForm from '../components/AddressForm';
import EmptyState from '../components/EmptyState';
import ErrorText from '../components/ErrorText';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import TextLink from '../components/TextLink';
import { removeAddress } from '../store/addressSlice';
import { colors, radius, shadow, spacing } from '../theme';

export default function AddressScreen() {
  const dispatch = useDispatch();
  const { from } = useLocalSearchParams();
  const isFromCheckout = from === 'checkout';
  const address = useSelector((state) => state.address.address);
  const [isEditing, setIsEditing] = useState(address === null || isFromCheckout);
  const [isRemoving, setIsRemoving] = useState(false);
  const [removeError, setRemoveError] = useState('');

  async function handleRemove() {
    setIsRemoving(true);
    setRemoveError('');
    const result = await dispatch(removeAddress());
    setIsRemoving(false);

    if (removeAddress.rejected.match(result)) {
      setRemoveError('Could not remove the address. Please try again.');
    }
  }

  function confirmRemove() {
    Alert.alert('Remove address?', 'You will need to add it again before your next order.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: handleRemove },
    ]);
  }

  function finishEditing() {
    if (isFromCheckout) {
      router.back();
    } else {
      setIsEditing(false);
    }
  }

  function renderContent() {
    if (isEditing) {
      return <AddressForm address={address} onDone={finishEditing} />;
    }

    if (!address) {
      return (
        <EmptyState
          emoji="📍"
          title="No delivery address"
          message="Add your address so we know where to bring your food."
          buttonTitle="Add address"
          onPress={() => setIsEditing(true)}
        />
      );
    }

    return (
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <AddressDetails address={address} />
        </View>

        <PrimaryButton title="Edit address" icon="create-outline" onPress={() => setIsEditing(true)} disabled={isRemoving} />
        <TextLink title={isRemoving ? 'Removing...' : 'Remove address'} onPress={confirmRemove} disabled={isRemoving} />
        <ErrorText message={removeError} centered />
      </ScrollView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <ScreenHeader title="Delivery address" />
      {renderContent()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { gap: spacing.medium, padding: spacing.large, paddingTop: spacing.small },
  card: {
    padding: spacing.large,
    borderRadius: radius.large,
    backgroundColor: colors.card,
    ...shadow,
  },
});
