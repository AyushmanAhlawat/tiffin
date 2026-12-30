import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { colors, fonts, fontSize, radius, sizes, spacing } from '../theme';

export default function CategoryChips({ options, selectedId, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      style={styles.scroll}
    >
      {options.map((option) => {
        const isSelected = option.id === selectedId;

        return (
          <Pressable
            key={option.id}
            onPress={() => onSelect(option.id)}
            accessibilityRole="button"
            accessibilityLabel={`Show ${option.name}`}
            accessibilityState={{ selected: isSelected }}
            style={[styles.chip, isSelected && styles.chipSelected]}
          >
            <Text style={[styles.label, isSelected && styles.labelSelected]}>{option.name}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0, flexShrink: 0 },
  row: { gap: spacing.small, paddingHorizontal: spacing.medium, paddingVertical: spacing.small },
  chip: {
    minHeight: sizes.touch,
    justifyContent: 'center',
    paddingHorizontal: spacing.large,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.round,
    backgroundColor: colors.card,
  },
  chipSelected: { borderColor: colors.primary, backgroundColor: colors.primary },
  label: { fontSize: fontSize.body, fontFamily: fonts.medium, color: colors.text },
  labelSelected: { color: colors.onPrimary },
});
