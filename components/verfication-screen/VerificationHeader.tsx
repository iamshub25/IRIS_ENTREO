import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface VerificationHeaderProps {
  onBack?: () => void;
  children?: React.ReactNode;
  phoneNumber?: string;
}

export default function VerificationHeader({ onBack, children, phoneNumber }: VerificationHeaderProps) {
  const router = useRouter();
  
  const handleBack = () => {
    console.log('Back button pressed');
    router.push('/auth');
  };
  
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleBack} style={styles.backButton}>
        <Text style={styles.backArrow}>‹</Text>
      </TouchableOpacity>
      
      <View style={styles.content}>
        <Text style={styles.title}>Verify Details</Text>
        <Text style={styles.subtitle}>Code sent to {phoneNumber || '+91 9974542032'}</Text>
      </View>
      
      <Image 
        source={{ uri: 'https://res.cloudinary.com/dyd30abcs/image/upload/v1761399963/Group_1171275037_c6cfeo.png' }}
        style={styles.dotsImage}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 50,
    backgroundColor: '#E6E8F1'
  },
  backButton: {
    padding: 4,
    top: 20
  },
  backArrow: {
    fontSize: 24,
    color: '#000',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    marginLeft: 16,
    padding:20,
    top:20
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  dotsImage: {
    top:60,
    right: 20,
    width: 70,
    height: 70,
    
    
  },
});