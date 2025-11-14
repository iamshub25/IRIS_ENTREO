import { fonts, useAppFonts } from '@/constants/fonts';
import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';

const { width } = Dimensions.get('window');
const scale = width / 375;

export default function Divider() {

  const[fontsLoaded] = useAppFonts();
  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.line} />
      <Text style={styles.text}> Or </Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8 * scale,
    width: '100%',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#ddd',
  },
  text: {
    marginHorizontal: 32 * scale,
    fontSize: 12 * scale,
    fontFamily: fonts.regular,
    color: '#b3acacff',
  },
});