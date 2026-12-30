import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, fontSize, sizes, spacing } from '../theme';

const TYPE_ICONS = { Home: 'home-outline', Work: 'briefcase-outline', Other: 'location-outline' };

export default function AddressDetails({ address }) {
  return (
    <View style={styles.details}>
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
  );
}

const styles = StyleSheet.create({
  details: { gap: spacing.tiny },
  typeRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.small, marginBottom: spacing.tiny },
  type: { fontSize: fontSize.large, fontFamily: fonts.bold, color: colors.text },
  line: { fontSize: fontSize.body, fontFamily: fonts.regular, color: colors.text },
});
