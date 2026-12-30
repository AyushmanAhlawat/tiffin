import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, radius, sizes } from '../theme';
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
        <Text style={styles.sign}>−</Text>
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
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={[styles.sign, isAtMax && styles.signDisabled]}>+</Text>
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
    borderRadius: radius.medium,
    backgroundColor: colors.primary,
  },
  button: { width: sizes.touch, minHeight: sizes.touch, alignItems: 'center', justifyContent: 'center' },
  pressed: { backgroundColor: colors.primaryPressed, borderRadius: radius.medium },
  sign: { fontSize: fontSize.heading, fontWeight: '700', color: colors.onPrimary },
  signDisabled: { opacity: 0.4 },
  quantity: { flex: 1, textAlign: 'center', fontSize: fontSize.medium, fontWeight: '700', color: colors.onPrimary },
});
