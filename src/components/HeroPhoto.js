import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

export default function HeroPhoto({ source, shadeColor }) {
  const [photoSize, setPhotoSize] = useState(0);

  function handleLayout(event) {
    const { width, height } = event.nativeEvent.layout;
    setPhotoSize(Math.max(width, height));
  }

  return (
    <View style={styles.frame} onLayout={handleLayout}>
      <Image
        source={source}
        style={[styles.photo, { width: photoSize, height: photoSize }]}
        accessibilityIgnoresInvertColors
      />
      <View style={[styles.frame, { backgroundColor: shadeColor }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { ...StyleSheet.absoluteFillObject },
  photo: { position: 'absolute', right: 0, bottom: 0 },
});
