import React from 'react';
import { PixelRatio, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

const scale = PixelRatio.getFontScale();

interface FormInputProps extends TextInputProps {
  label?: string;
}

export default function FormInput({ label, value, ...props }: FormInputProps) {
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        {label && <Text style={styles.floatingLabel}>{label}</Text>}
        <TextInput
          style={styles.input}
          value={value}
          {...props}
        />
      </View>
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
    backgroundColor: '#fff',
    borderRadius: 25 * scale,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingHorizontal: 20 * scale,
    paddingTop: 24 * scale,
    paddingBottom: 16 * scale,
    minHeight: 60 * scale,
  },
  floatingLabel: {
    position: 'absolute',
    top: -10 * scale,
    left: 28 * scale,
    fontSize: 12 * scale,
    color: '#999',
    backgroundColor: 'white',
    paddingHorizontal: 4,
  },
  input: {
    fontSize: 16 * scale,
    color: '#000',
    paddingTop: 0,
    paddingBottom: 0,
    textAlignVertical: 'center',
  },
});