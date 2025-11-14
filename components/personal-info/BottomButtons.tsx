import React from 'react';
import { StyleSheet, View, TouchableOpacity, Text, PixelRatio } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const scale = PixelRatio.getFontScale();

interface BottomButtonsProps {
  onBack: () => void;
  onContinue: () => void;
}

export default function BottomButtons({ onBack, onContinue }: BottomButtonsProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Ionicons name="arrow-back" size={16 * scale} color="#666" />
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.continueButton} onPress={onContinue}>
        <Text style={styles.continueButtonText}>Continue</Text>
        <Ionicons name="arrow-forward" size={20 * scale} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 20 * scale,
    paddingVertical: 20 * scale,
    backgroundColor: '#fff',
    gap: 12 * scale,
    width: '100%',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    paddingVertical: 16 * scale,
    borderRadius: 25 * scale,
    flex: 1,
    gap: 8 * scale,
    minHeight: 50 * scale,
  },
  backButtonText: {
    fontSize: 16 * scale,
    color: '#666',
    fontWeight: '500',
  },
  continueButton: {
    backgroundColor: '#6b7280',
    paddingVertical: 16 * scale,
    borderRadius: 25 * scale,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 2,
    gap: 8 * scale,
    minHeight: 50 * scale,
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16 * scale,
    fontWeight: '500',
  },
});