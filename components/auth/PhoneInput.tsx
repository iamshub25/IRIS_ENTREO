import Input from '@/components/blocks/inputs/Input';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { PixelRatio, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { fonts, useAppFonts } from '../../constants/fonts';
const scale = PixelRatio.getFontScale();

interface PhoneInputProps {
  onPhoneChange: (phone: string) => void;
  error?: string;
}

export default function PhoneInput({ onPhoneChange, error }: PhoneInputProps) {
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handlePhoneChange = (text: string) => {
    const digitsOnly = text.replace(/\D/g, '').slice(0, 10);
    setPhoneNumber(digitsOnly);
    onPhoneChange(`${countryCode}${digitsOnly}`);
  };

  const [fontsLoaded] = useAppFonts();
  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <View style={styles.phoneContainer}>
        <TouchableOpacity style={styles.countryCode}>
          <Text style={styles.countryCodeText}>{countryCode}</Text>
          <Text style={styles.dropdown}>
            <Ionicons name="chevron-down" size={14 * scale} color="#777676ff" />
          </Text>
        </TouchableOpacity>
        <View style={styles.inputWrapper}>
          <Input
            label="Mobile Number"
            value={phoneNumber}
            onChangeText={handlePhoneChange}
            keyboardType="phone-pad"
            placeholder="Enter your phone number"
            placeholderTextColor="#ccc"
            style={{ fontFamily: fonts.medium, fontSize: 12 }}
            containerStyle={{ marginBottom: 0 }}
            inputContainerStyle={[{ minHeight: 55 * scale, paddingTop: 15 * scale, paddingBottom: 5 * scale }, error && styles.inputError]}
            floating={true}
          />
        </View>
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16 * scale,
    width: '100%',
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  countryCode: {
    backgroundColor: '#EEF0F2',
    paddingHorizontal: 10 * scale,
    paddingVertical: 16 * scale,
    borderRadius: 30 * scale,
    marginRight: 12 * scale,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 55 * scale,
  },
  inputWrapper: {
    flex: 1,
    marginBottom: 0,
  },
  countryCodeText: {
    fontSize: 16 * scale,
    color: '#000',
    marginRight: 4 * scale,
    fontWeight: '600',
  },
  dropdown: {
    marginTop: 4 * scale,
  },
  inputError: {
    borderColor: '#ff4444',
  },
  errorText: {
    color: '#ff4444',
    fontSize: 12 * scale,
    marginTop: 8 * scale,
    textAlign: 'right',
    marginLeft: 80 * scale,
    fontFamily: fonts.regular,
  },

});