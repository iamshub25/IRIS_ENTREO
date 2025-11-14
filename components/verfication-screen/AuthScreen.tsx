import AuthHeader from '@/components/auth/AuthHeader';
import Divider from '@/components/auth/Divider';
import GetCodeButton from '@/components/auth/GetCodeButton';
import PhoneInput from '@/components/auth/PhoneInput';
import SocialButton from '@/components/auth/SocialButton';
import TermsText from '@/components/auth/TermsText';
import { useStore } from '@/lib/store';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Keyboard, PixelRatio, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const scale = PixelRatio.getFontScale();

export default function AuthScreen() {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const router = useRouter();
  const { setUser, setPhoneNumber } = useStore();
  const insets = useSafeAreaInsets();

  const handlePhoneChange = (newPhone: string) => {
    setPhone(newPhone);
    if (phoneError) {
      setPhoneError('');
    }
  };

  const handleGetCode = async () => {
    setPhoneError('');
    
    if (!phone) {
      setPhoneError('Please enter your phone number');
      return;
    }

    // Extract just the phone number part (remove +01 country code)
    const phoneOnly = phone.replace('+01', '');
    if (phoneOnly.length !== 10) {
      setPhoneError('Please enter 10 digit number!');
      return;
    }

    setLoading(true);
    try {
      // Store phone number in store
      setPhoneNumber(phone);
      // Simulate API call for getting verification code
      await new Promise(resolve => setTimeout(resolve, 1000));
      router.push('/verification');
    } catch (error: any) {
      Alert.alert('Error', 'Failed to send verification code');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook') => {
    try {
      // Simulate social login
      Alert.alert('Info', `${provider} login not implemented yet`);
    } catch (error: any) {
      Alert.alert('Error', `${provider} login failed`);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <AuthHeader />
        
        <View style={[styles.contentContainer, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          <View style={styles.formSection}>
            <PhoneInput onPhoneChange={handlePhoneChange} error={phoneError} />
            <GetCodeButton onPress={handleGetCode} loading={loading} />
            
            <Divider />
            
            <SocialButton 
              provider="google" 
              onPress={() => handleSocialLogin('google')} 
            />
            <SocialButton 
              provider="facebook" 
              onPress={() => handleSocialLogin('facebook')} 
            />
          </View>
          
          <TermsText />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    flex: 1,
    padding: 20,
    marginTop: -20,
    justifyContent: 'space-between',
  },
  formSection: {
    flex: 1,
    justifyContent: 'center',
  },
});