import React from 'react';
import { Dimensions, ImageBackground, PixelRatio, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fonts, useAppFonts } from '../../constants/fonts';

const { width, height } = Dimensions.get('window');
const scale = PixelRatio.getFontScale();

export default function AuthHeader() {
  const [fontsLoaded] = useAppFonts();
  const insets = useSafeAreaInsets();

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ImageBackground 
        source={{ uri: 'https://res.cloudinary.com/dyd30abcs/image/upload/v1763121195/Group_1171275041_onwpqd.png' }}
        style={styles.headerBackground}
        resizeMode="cover"
      />
      <View style={styles.textContent}>
        <Text style={styles.title}>Account</Text>
        <Text style={styles.subtitle}>Login/Create Account to be an entrepreneur</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  headerBackground: {
    height: height * 0.40,
    top: -4 * scale ,
    width: '100%',
  },
  textContent: {
    padding: 24,
    paddingTop: 20,
  },
  title: {
    fontSize: 25,
    color: '#000',
    fontFamily: fonts.semiBold
  },
  subtitle: {
    fontSize: 14,
    color: '#979393ff',
    fontFamily: fonts.regular,
  },
});