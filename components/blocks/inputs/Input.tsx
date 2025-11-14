import React, { useState } from 'react';
import { PixelRatio, StyleSheet, Text, TextInput, View } from 'react-native';
import { fonts, useAppFonts } from '../../../constants/fonts';

const scale = PixelRatio.getFontScale();

interface InputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  secureTextEntry?: boolean;
  placeholderTextColor?: string;
  style?: object;
  containerStyle?: object;
  inputContainerStyle?: object;
  floating?: boolean;
}

export default function Input({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  keyboardType = 'default',
  secureTextEntry = false,
  placeholderTextColor = '#999',
  style,
  containerStyle,
  inputContainerStyle,
  floating = true,
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [fontsLoaded] = useAppFonts();
  
  if (!fontsLoaded) return null;

  const isFloating = floating && (isFocused || value.length > 0);

  return (
    <View style={[styles.container, containerStyle]}>
      {!floating && label && <Text style={styles.simpleLabel}>{label}</Text>}
      <View style={[
        styles.inputContainer, 
        error && styles.inputError,
        !floating && styles.simpleContainer,
        isFloating && styles.floatingContainer,
        inputContainerStyle
      ]}>
        {floating && label && (
          <Text style={[styles.floatingLabel, isFloating && styles.floatingLabelActive]}>
            {isFloating ? label : placeholder}
          </Text>
        )}
        <TextInput
          key="unified-input"
          style={[
            styles.input, 
            floating && isFloating && styles.inputFloating,
            style
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={floating ? (isFloating ? placeholder : '') : placeholder}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          placeholderTextColor={placeholderTextColor}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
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
  inputContainer: {
    position: 'relative',
    backgroundColor: '#EEF0F2',
    borderRadius: 30 * scale,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingHorizontal: 20 * scale,
    paddingVertical: 12 * scale,
    height: 55 * scale,
    justifyContent: 'center',
  },
  simpleContainer: {
    paddingTop: 16 * scale,
    paddingBottom: 16 * scale,
  },
  floatingContainer: {
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: '#ff4444',
  },
  floatingLabel: {
    position: 'absolute',
    left: 20 * scale,
    top: 18 * scale,
    fontSize: 14 * scale,
    color: '#e0e0e0',
    fontFamily: fonts.medium,
  },
  floatingLabelActive: {
    top: -5 * scale,
    left: 18 * scale,
    fontSize: 12 * scale,
    backgroundColor: 'white',
    paddingHorizontal: 4,
    color: '#808185',
  },
  input: {
    fontSize: 14 * scale,
    color: '#000',
    fontFamily: fonts.medium,
  },
  inputFloating: {
    paddingTop: 4 * scale,
  },
  simpleLabel: {
    fontSize: 14 * scale,
    color: '#333',
    marginBottom: 8 * scale,
    fontFamily: fonts.medium,
  },
  errorText: {
    color: '#ff4444',
    fontSize: 12 * scale,
    marginTop: 8 * scale,
    textAlign: 'center',
    fontFamily: fonts.regular,
  },
});