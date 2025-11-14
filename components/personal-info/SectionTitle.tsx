import React from 'react';
import { StyleSheet, Text, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const scale = width / 375;

interface SectionTitleProps {
  title: string;
}

export default function SectionTitle({ title }: SectionTitleProps) {
  return <Text style={styles.title}>{title}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 16 * scale,
    fontWeight: '600',
    color: '#000',
    marginBottom: 16 * scale,
    marginTop: 8 * scale,
  },
});