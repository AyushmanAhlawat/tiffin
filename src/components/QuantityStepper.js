import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, fontSize, radius, sizes } from '../theme';
import { MAX_QUANTITY } from '../utils/validation';

export default function QuantityStepper({ name, quantity, onAdd, onRemove }) {
  const isAtMax = quantity >= MAX_QUANTITY;

  return (
    <View style={styles.stepper}>
      <Pressable
        onPress={onRemove}
        accessibilityRole="button"
        accessibilityLabel={`Remove one ${name}`}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Ionicons name="remove" size={sizes.icon} color={colors.onPrimary} />
      </Pressable>
      <Text style={styles.quantity} accessibilityLabel={`${quantity} in cart`}>
        {quantity}
      </Text>
      <Pressable
        onPress={onAdd}
        disabled={isAtMax}
        accessibilityRole="button"
        accessibilityLabel={`Add one ${name}`}
        accessibilityState={{ disabled: isAtMax }}
        style={({ pressed }) => [styles.button, pressed && styles.pressed, isAtMax && styles.buttonDisabled]}
      >
        <Ionicons name="add" size={sizes.icon} color={colors.onPrimary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  stepper: {
    width: sizes.stepperWidth,
    minHeight: sizes.touch,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.round,
    backgroundColor: colors.primary,
  },
  button: { width: sizes.touch, minHeight: sizes.touch, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6 },
  buttonDisabled: { opacity: 0.4 },
  quantity: { flex: 1, textAlign: 'center', fontSize: fontSize.medium, fontFamily: fonts.semiBold, color: colors.onPrimary },
});
