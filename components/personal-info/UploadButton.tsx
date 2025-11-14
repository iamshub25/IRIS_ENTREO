import React from 'react';
import { StyleSheet, TouchableOpacity, Text, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const scale = width / 375;

interface UploadButtonProps {
  title: string;
  onPress: () => void;
}

export default function UploadButton({ title, onPress }: UploadButtonProps) {
  return (
    <TouchableOpacity style={styles.uploadButton} onPress={onPress}>
      <Ionicons name="cloud-upload-outline" size={20 * scale} color="#007AFF" />
      <Text style={styles.uploadText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 25 * scale,
    paddingVertical: 16 * scale,
    borderWidth: 2,
    borderColor: '#007AFF',
    borderStyle: 'dashed',
    gap: 8 * scale,
    marginBottom: 16 * scale,
    width: '100%',
    minHeight: 56 * scale,
  },
  uploadText: {
    fontSize: 16 * scale,
    color: '#007AFF',
    fontWeight: '500',
  },
});