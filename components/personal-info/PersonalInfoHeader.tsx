import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, PixelRatio, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');
const scale = PixelRatio.getFontScale();

export default function PersonalInfoHeader() {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleBack} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24 * scale} color="#000" />
      </TouchableOpacity>
      <Text style={styles.title}>Personal Information</Text>
      <TouchableOpacity style={styles.helpButton}>
        <Text style={styles.helpText}>Help</Text>
        <Ionicons name="help-circle-outline" size={16 * scale} color="#007AFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20 * scale,
    paddingTop: height * 0.06,
    paddingBottom: 20 * scale,
    backgroundColor: '#E6E8F1',
    width: '100%',
  },
  backButton: {
    padding: 8 * scale,
  },
  title: {
    fontSize: 18 * scale,
    fontWeight: '600',
    color: '#000',
    flex: 1,
    textAlign: 'center',
    marginLeft: -40 * scale,
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4 * scale,
  },
  helpText: {
    fontSize: 14 * scale,
    color: '#007AFF',
    fontWeight: '500',
  },
});