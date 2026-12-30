import Ionicons from '@expo/vector-icons/Ionicons';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import AddressForm from '../components/AddressForm';
import EmptyState from '../components/EmptyState';
import ErrorText from '../components/ErrorText';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import TextLink from '../components/TextLink';
import { removeAddress } from '../store/addressSlice';
import { colors, fonts, fontSize, radius, shadow, sizes, spacing } from '../theme';

const TYPE_ICONS = { Home: 'home-outline', Work: 'briefcase-outline', Other: 'location-outline' };

export default function AddressScreen() {
  const dispatch = useDispatch();
  const address = useSelector((state) => state.address.address);
  const [isEditing, setIsEditing] = useState(address === null);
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

  function renderContent() {
    if (isEditing) {
      return <AddressForm address={address} onDone={() => setIsEditing(false)} />;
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
          <View style={styles.typeRow}>
            <Ionicons name={TYPE_ICONS[address.type]} size={sizes.icon} color={colors.primary} />
            <Text style={styles.type}>{address.type}</Text>
          </View>
          <Text style={styles.line}>{address.house}</Text>
          <Text style={styles.line}>{address.area}</Text>
          {address.landmark !== '' && <Text style={styles.line}>Landmark: {address.landmark}</Text>}
          <Text style={styles.line}>
            {address.city} - {address.pincode}
          </Text>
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
    gap: spacing.tiny,
    padding: spacing.large,
    borderRadius: radius.large,
    backgroundColor: colors.card,
    ...shadow,
  },
  typeRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.small, marginBottom: spacing.tiny },
  type: { fontSize: fontSize.large, fontFamily: fonts.bold, color: colors.text },
  line: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.text },
});
