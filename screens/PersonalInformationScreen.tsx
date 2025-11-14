import Divider from '@/components/auth/Divider';
import BottomButtons from '@/components/personal-info/BottomButtons';
import FormInput from '@/components/personal-info/FormInput';
import PersonalInfoHeader from '@/components/personal-info/PersonalInfoHeader';
import ProgressBar from '@/components/personal-info/ProgressBar';
import SectionTitle from '@/components/personal-info/SectionTitle';
import UploadButton from '@/components/personal-info/UploadButton';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, StatusBar, StyleSheet, TextInput, View } from 'react-native';

const { width } = Dimensions.get('window');
const scale = Math.min(width / 375, 1.2);

export default function PersonalInformationScreen() {
  const [name, setName] = useState('Sarthak Sahni');
  const [email, setEmail] = useState('Sarthak.sahni1999@gmail.com');
  const [idNumber, setIdNumber] = useState('');
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleContinue = () => {
    console.log('Personal Info:', { name, email, idNumber });
  };

  const handleUploadProfile = () => {
    console.log('Upload Profile Picture pressed');
  };

  const handleUploadID = () => {
    console.log('Upload ID pressed');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      
      <PersonalInfoHeader />
      <ProgressBar progress={30} />

      <View style={styles.content}>
        <SectionTitle title="Basic Details" />
        
        <FormInput
          label="What is your name?"
          value={name}
          onChangeText={setName}
        />
        
        <FormInput
          label="Email ID"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <UploadButton title="Upload Profile Picture" onPress={handleUploadProfile} />

        <Divider />
        
        <SectionTitle title="ID Details" />
        
        <View style={styles.grayInput}>
          <TextInput
            style={styles.grayInputText}
            placeholder="ID Number"
            value={idNumber}
            onChangeText={setIdNumber}
            placeholderTextColor="#999"
          />
        </View>
        <UploadButton title="Upload ID" onPress={handleUploadID} />
      </View>

      <BottomButtons onBack={handleBack} onContinue={handleContinue} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    width: '100%',
  },
  content: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20 * scale,
    borderTopRightRadius: 20 * scale,
    paddingHorizontal: 20 * scale,
    paddingTop: 32 * scale,
    width: '100%',
  },
  grayInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 25 * scale,
    paddingHorizontal: 20 * scale,
    paddingVertical: 16 * scale,
    marginBottom: 16 * scale,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    width: '100%',
  },
  grayInputText: {
    fontSize: 16 * scale,
    color: '#000',
  },
});