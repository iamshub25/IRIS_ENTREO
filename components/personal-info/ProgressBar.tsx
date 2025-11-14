import React from 'react';
import { StyleSheet, View, PixelRatio } from 'react-native';

const scale = PixelRatio.getFontScale();

interface ProgressBarProps {
  progress?: number;
}

export default function ProgressBar({ progress = 30 }: ProgressBarProps) {
  return (
    <View style={styles.container}>
      <View style={[styles.progressBar, { width: `${progress}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20 * scale,
    marginBottom: 10 * scale,
    backgroundColor: '#f8f9fa',
    width: '100%',
  },
  progressBar: {
    height: 3 * scale,
    backgroundColor: '#007AFF',
    borderRadius: 2 * scale,
  },
});