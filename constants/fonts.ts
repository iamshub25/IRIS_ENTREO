import { useFonts } from 'expo-font';

export const useAppFonts = () => {
  return useFonts({
    'Poppins-Regular': require('../assets/fonts/poppins/Poppins-Regular.ttf'),
    'Poppins-Medium': require('../assets/fonts/poppins/Poppins-Medium.ttf'),
    'Poppins-Bold': require('../assets/fonts/poppins/Poppins-Bold.ttf'),
    'Poppins-SemiBold': require('../assets/fonts/poppins/Poppins-SemiBold.ttf'),
    'Poppins-Thin': require('../assets/fonts/poppins/Poppins-Thin.ttf'),
  });
};

export const fonts = {
  regular: 'Poppins-Regular',
  medium: 'Poppins-Medium',
  bold: 'Poppins-Bold',
  semiBold: 'Poppins-SemiBold',
  thin: 'Poppins-Thin',
};