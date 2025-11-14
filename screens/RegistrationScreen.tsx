import UserTypeOption from '@/components/auth/UserTypeOption';
import React from 'react';
import { ImageBackground, PixelRatio, StatusBar, StyleSheet, Text, View } from 'react-native';

const scale = PixelRatio.getFontScale();
export default function RegistrationScreen() {
  const handleUserTypeSelect = (userType: string) => {
    console.log('Selected user type:', userType);
    // Navigate to next screen based on user type
  };
   
  return (
    <ImageBackground 
      source={{ uri: 'https://res.cloudinary.com/dyd30abcs/image/upload/v1761468103/Rectangle_2908_2_euhyou.png' }}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <StatusBar barStyle="light-content" backgroundColor="#4a5568" />
        
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Register with us!</Text>
            <Text style={styles.subtitle}>To start your journey choose an option below!</Text>
          </View>

          <View style={styles.optionsContainer}>
            <UserTypeOption
              icon="cube-outline"
              title="Entreo Entrepreneur"
              subtitle="Partner with us and earn up to $100.00 per Day"
              onPress={() => handleUserTypeSelect('entrepreneur')}
            />
            
            <UserTypeOption
              icon="briefcase-outline"
              title="Business Owner"
              subtitle="Partner with us and get your packages delivered super fast"
              onPress={() => handleUserTypeSelect('business')}
            />
            
            <UserTypeOption
              icon="person-outline"
              title="Normal User"
              subtitle="We will get it delivered for you!"
              onPress={() => handleUserTypeSelect('user')}
            />
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(74, 85, 104, 0.3)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20 * scale,
    paddingTop: 60 * scale,
  },
  header: {
    alignItems: 'center',
    marginBottom: 60 * scale,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8 * scale,
    marginTop:120 * scale
  },
  subtitle: {
    fontSize: 16 * scale,
    color: '#a0aec0',
    textAlign: 'center',
    marginBottom: 48 * scale,
  },
  optionsContainer: {
    gap: 16 * scale
  },
});