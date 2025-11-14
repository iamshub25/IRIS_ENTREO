import { useFonts } from 'expo-font';
import React from 'react';
import { Image, PixelRatio, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const scale = PixelRatio.getFontScale();

interface SocialButtonProps {
  provider: 'google' | 'facebook';
  onPress: () => void;
}

export default function SocialButton({ provider, onPress }: SocialButtonProps) {
  const isGoogle = provider === 'google';
  const [fontsLoaded] = useFonts({
      'Poppins-Bold': require('../../assets/fonts/poppins/Poppins-Bold.ttf'),
      'Poppins-Regular': require('../../assets/fonts/poppins/Poppins-Regular.ttf'),
      'Poppins-Medium': require('../../assets/fonts/poppins/Poppins-Medium.ttf'),
    });

    if(!fontsLoaded) {
      return null;
    }
  
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <View style={styles.iconContainer}>
        {isGoogle ? (
          <Image 
            source={{ uri: 'https://res.cloudinary.com/dyd30abcs/image/upload/v1763039197/Platform_Google_Color_Original_nxxpbq.png' }}
            style={styles.socialImage}
          />
        ) : (
          <Image 
            source={{ uri: 'https://res.cloudinary.com/dyd30abcs/image/upload/v1763039211/Platform_Facebook_Color_Original_pi7vfh.png' }}
            style={styles.socialImage}
          />
        )}
      </View>
      <Text style={styles.text}>
        Continue with {isGoogle ? 'Google' : 'Facebook'}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#fff',
    paddingVertical: 16 * scale,
    paddingHorizontal: 20 * scale,
    borderRadius: 30 * scale,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8 * scale,
    borderWidth: 1,
    borderColor: '#ddd',
    width: '100%',
    minHeight: 56 * scale,
    marginTop: 8 * scale
  },
  iconContainer: {
    width: 24 * scale,
    height: 24 * scale,
    borderRadius: 20 * scale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8 * scale,
  },
  socialImage: {
    width: 20 * scale,
    height: 20 * scale,
    resizeMode: 'contain',
  },
  text: {
    fontSize: 14 * scale,
    color: '#000',
    textAlign: 'center',
    fontFamily: 'Poppins-Medium',
  },
});