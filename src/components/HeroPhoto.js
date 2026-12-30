import { Image, StyleSheet } from 'react-native';

export default function HeroPhoto({ source }) {
  return <Image source={source} style={styles.photo} resizeMode="cover" accessibilityIgnoresInvertColors />;
}

const styles = StyleSheet.create({
  photo: { position: 'absolute', left: 0, bottom: 0, width: '100%', height: 'auto', aspectRatio: 1, minHeight: '100%' },
});
