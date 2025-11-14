import ContinueButton from '@/components/verfication-screen/ContinueButton';
import OTPInput from '@/components/verfication-screen/OTPInput';
import VerificationHeader from '@/components/verfication-screen/VerificationHeader';
import { useStore } from '@/lib/store';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

export default function VerificationScreen() {
  const [otp, setOtp] = useState('');
  const { phoneNumber } = useStore();

  const handleOTPComplete = (code: string) => {
    setOtp(code);
  };

  const handleContinue = () => {
    console.log('OTP:', otp);
    // Handle verification logic
  };

  const handleBack = () => {
    // Handle back navigation
  };

  return (
    <View style={styles.container}>
      <VerificationHeader onBack={handleBack} phoneNumber={phoneNumber} />
      <OTPInput onComplete={handleOTPComplete} />
      <ContinueButton 
        onPress={handleContinue} 
        disabled={otp.length !== 4} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});