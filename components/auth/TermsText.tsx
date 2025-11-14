import React from 'react';
import { Dimensions, StyleSheet, Text } from 'react-native';
import { fonts, useAppFonts } from '../../constants/fonts';

const { width } = Dimensions.get('window');
const scale = width / 375;

export default function TermsText() {
  const handleTermsPress = () => {
    // Handle terms of use navigation
    console.log('Terms of Use pressed');
  };

  const handlePrivacyPress = () => {
    // Handle privacy policy navigation
    console.log('Privacy Policy pressed');
  };

  const [fontsLoaded] = useAppFonts();
  if (!fontsLoaded) {
    return null;
  }

  return (
    <Text style={styles.text}>
      By continuing, I accept the{' '}
      <Text style={styles.link} onPress={handleTermsPress}>Terms of Uses</Text>
      {' & '}
      <Text style={styles.link} onPress={handlePrivacyPress}>Privacy Policy</Text>
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 10 * scale,
    color: '#9c9a9aff',
    textAlign: 'center',
    lineHeight: 20 * scale,
    marginTop: 8 * scale,
    paddingHorizontal: 10 * scale,
    fontFamily: fonts.regular,
  },
  link: {
    color: '#647CE1',
    textDecorationLine: 'underline',
    fontWeight: '500',
    fontFamily: fonts.medium,
  },
});