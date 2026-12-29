import { Image, StyleSheet, Text, View } from 'react-native';
import { fontSize, radius, sizes } from '../theme';

export default function DishImage({ image, compact = false }) {
  const sizeStyle = compact ? styles.compact : styles.large;

  if (image.emoji) {
    return (
      <View style={[styles.tile, sizeStyle, { backgroundColor: image.color }]}>
        <Text style={compact ? styles.emojiSmall : styles.emojiLarge} allowFontScaling={false}>
          {image.emoji}
        </Text>
      </View>
    );
  }

  return <Image source={image} style={[styles.photo, sizeStyle]} resizeMode="cover" />;
}

const styles = StyleSheet.create({
  tile: { alignItems: 'center', justifyContent: 'center' },
  photo: { overflow: 'hidden' },
  large: { width: '100%', height: sizes.dishImage, borderRadius: radius.large },
  compact: { width: sizes.thumbnail, height: sizes.thumbnail, borderRadius: radius.medium },
  emojiLarge: { fontSize: fontSize.emojiLarge },
  emojiSmall: { fontSize: fontSize.emojiSmall },
});
