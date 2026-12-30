import { useRef, useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';
import ErrorText from './ErrorText';
import PrimaryButton from './PrimaryButton';
import TextField from './TextField';
import TextLink from './TextLink';
import { saveAddress } from '../store/addressSlice';
import { colors, fonts, fontSize, radius, sizes, spacing } from '../theme';
import { ADDRESS_TYPES, getAddressErrors, isValidAddress } from '../utils/validation';

const EMPTY_ADDRESS = { type: 'Home', house: '', area: '', landmark: '', city: '', pincode: '' };
const ALL_TOUCHED = { house: true, area: true, landmark: true, city: true, pincode: true };

export default function AddressForm({ address, onDone }) {
  const dispatch = useDispatch();
  const [values, setValues] = useState(address ?? EMPTY_ADDRESS);
  const [touched, setTouched] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const areaRef = useRef(null);
  const landmarkRef = useRef(null);
  const cityRef = useRef(null);
  const pincodeRef = useRef(null);

  const errors = getAddressErrors(values);
  const isFormValid = isValidAddress(values);

  function changeValue(field, text) {
    setValues((current) => ({ ...current, [field]: text }));
    setSaveError('');
  }

  function markTouched(field) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function shownError(field) {
    return touched[field] ? errors[field] : '';
  }

  async function handleSave() {
    setTouched(ALL_TOUCHED);
    if (!isFormValid) return;

    setIsSaving(true);
    const result = await dispatch(saveAddress(values));
    setIsSaving(false);

    if (saveAddress.fulfilled.match(result)) {
      onDone();
    } else {
      setSaveError('Could not save the address. Please try again.');
    }
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior="padding">
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled" alwaysBounceVertical={false}>
        <View style={styles.field}>
          <Text style={styles.label}>Save as</Text>
          <View style={styles.typeRow}>
            {ADDRESS_TYPES.map((type) => {
              const isSelected = values.type === type;

              return (
                <Pressable
                  key={type}
                  onPress={() => changeValue('type', type)}
                  accessibilityRole="radio"
                  accessibilityLabel={type}
                  accessibilityState={{ checked: isSelected }}
                  style={[styles.typeChip, isSelected && styles.typeChipSelected]}
                >
                  <Text style={[styles.typeText, isSelected && styles.typeTextSelected]}>{type}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <TextField
          label="House or flat"
          value={values.house}
          onChangeText={(text) => changeValue('house', text)}
          onBlur={() => markTouched('house')}
          error={shownError('house')}
          placeholder="e.g. Flat 402, Tower B"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => areaRef.current?.focus()}
        />
        <TextField
          ref={areaRef}
          label="Street or area"
          value={values.area}
          onChangeText={(text) => changeValue('area', text)}
          onBlur={() => markTouched('area')}
          error={shownError('area')}
          placeholder="e.g. Sector 18"
          autoComplete="street-address"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => landmarkRef.current?.focus()}
        />
        <TextField
          ref={landmarkRef}
          label="Landmark (optional)"
          value={values.landmark}
          onChangeText={(text) => changeValue('landmark', text)}
          onBlur={() => markTouched('landmark')}
          error={shownError('landmark')}
          placeholder="e.g. Near the metro station"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => cityRef.current?.focus()}
        />
        <TextField
          ref={cityRef}
          label="City"
          value={values.city}
          onChangeText={(text) => changeValue('city', text)}
          onBlur={() => markTouched('city')}
          error={shownError('city')}
          placeholder="e.g. Noida"
          autoCapitalize="words"
          autoComplete="postal-address-locality"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => pincodeRef.current?.focus()}
        />
        <TextField
          ref={pincodeRef}
          label="Pincode"
          value={values.pincode}
          onChangeText={(text) => changeValue('pincode', text.replace(/[^0-9]/g, ''))}
          onBlur={() => markTouched('pincode')}
          error={shownError('pincode')}
          placeholder="e.g. 201301"
          keyboardType="number-pad"
          maxLength={6}
          autoComplete="postal-code"
          returnKeyType="done"
          onSubmitEditing={handleSave}
        />
        <TextLink title="Cancel" onPress={onDone} disabled={isSaving} />
      </ScrollView>

      <View style={styles.footer}>
        <ErrorText message={saveError} centered />
        <PrimaryButton
          title="Save address"
          icon="checkmark"
          onPress={handleSave}
          disabled={!isFormValid}
          loading={isSaving}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  form: { padding: spacing.large, paddingTop: spacing.small, gap: spacing.medium },
  field: { gap: spacing.tiny },
  label: { fontSize: fontSize.small, fontFamily: fonts.medium, color: colors.text },
  typeRow: { flexDirection: 'row', gap: spacing.small },
  typeChip: {
    flex: 1,
    minHeight: sizes.touch,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.round,
    backgroundColor: colors.card,
  },
  typeChipSelected: { borderColor: colors.primary, backgroundColor: colors.primary },
  typeText: { fontSize: fontSize.body, fontFamily: fonts.medium, color: colors.text },
  typeTextSelected: { color: colors.onPrimary },
  footer: { gap: spacing.small, paddingHorizontal: spacing.large, paddingVertical: spacing.medium },
});
