import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ContinueButtonProps {
  onPress?: () => void;
  disabled?: boolean;
}

export default function ContinueButton({ onPress, disabled }: ContinueButtonProps) {
  return (
    <TouchableOpacity 
      style={[styles.button, disabled && styles.disabled]} 
      onPress={onPress}
      disabled={disabled}
    >
      <View style={styles.buttonContent}>
        <Text style={styles.text}>Continue</Text>
        <Ionicons name="arrow-forward" size={20} color="#fff" style={styles.icon} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#6b7280',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 25,
    marginHorizontal: 20,
    marginTop: 32,
  },
  disabled: {
    opacity: 0.6,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  icon: {
    marginLeft: 8,
  },
});