import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { PixelRatio, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { fonts, useAppFonts } from '../../constants/fonts';
const scale = PixelRatio.getFontScale();

interface GetCodeButtonProps {
  onPress: () => void;
  loading?: boolean;
}


export default function GetCodeButton({ onPress, loading = false }: GetCodeButtonProps) {
  const [fontsLoaded] = useAppFonts();
  
   if (!fontsLoaded) return null;
  return (
    <TouchableOpacity 
      style={[styles.button, loading && styles.disabledButton]} 
      onPress={onPress}
      disabled={loading}
    >
      <Text style={styles.buttonText}>
        {loading ? 'Sending...' : 'Get Code'}
      </Text>
      <Text style={styles.dropdown}>
        <Ionicons name="arrow-forward" size={18 * scale} color="#fff" />
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#737A7E',
    paddingVertical: 14 * scale,
    paddingHorizontal: 24 * scale,
    borderRadius: 35 * scale,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20 * scale,
    width: '100%',
    minHeight: 56 * scale,
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16 * scale,
    fontWeight: '500',
    marginRight: 8 * scale,
    fontFamily: fonts.regular
  },
  dropdown: {
    fontSize: 18 * scale,
    color: '#fff',
    marginTop: 2 * scale
  },

});