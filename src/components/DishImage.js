import { Image, StyleSheet } from 'react-native';
import { colors, radius, sizes } from '../theme';

export default function DishImage({ image, size = 'large' }) {
  return <Image source={image} style={[styles.photo, styles[size]]} resizeMode="cover" />;
}

const styles = StyleSheet.create({
  photo: { backgroundColor: colors.subtle },
  large: { width: '100%', height: sizes.dishImage, borderRadius: radius.medium },
  medium: { width: '100%', height: sizes.popularImage, borderRadius: radius.medium },
  small: { width: sizes.thumbnail, height: sizes.thumbnail, borderRadius: radius.medium },
  round: { width: sizes.foodImage, height: sizes.foodImage, borderRadius: radius.round },
});
