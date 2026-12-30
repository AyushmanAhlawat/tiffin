import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, radius, sizes } from '../theme';

export default function DishImage({ image, size = 'large' }) {
  const sizeStyle = styles[size];
  const emojiStyle = size === 'small' || size === 'round' ? styles.emojiSmall : styles.emojiLarge;

  if (image.emoji) {
    return (
      <View style={[styles.tile, sizeStyle]}>
        <Text style={emojiStyle} allowFontScaling={false}>
          {image.emoji}
        </Text>
      </View>
    );
  }

  return <Image source={image} style={[styles.tile, sizeStyle]} resizeMode="cover" />;
}

const styles = StyleSheet.create({
  tile: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.subtle },
  large: { width: '100%', height: sizes.dishImage, borderRadius: radius.medium },
  medium: { width: '100%', height: sizes.popularImage, borderRadius: radius.medium },
  small: { width: sizes.thumbnail, height: sizes.thumbnail, borderRadius: radius.medium },
  round: { width: sizes.foodImage, height: sizes.foodImage, borderRadius: radius.round },
  emojiLarge: { fontSize: fontSize.emojiLarge },
  emojiSmall: { fontSize: fontSize.emojiSmall },
});
