import { useState } from 'react';

interface User {
  id: string;
  phone?: string;
  name?: string;
}

let globalUser: User | null = null;
let setGlobalUser: ((user: User | null) => void) | null = null;
let globalPhoneNumber: string = '';
let setGlobalPhoneNumber: ((phone: string) => void) | null = null;

export const useStore = () => {
  const [user, setUser] = useState<User | null>(globalUser);
  const [phoneNumber, setPhoneNumber] = useState<string>(globalPhoneNumber);
  
  if (!setGlobalUser) {
    setGlobalUser = (newUser: User | null) => {
      globalUser = newUser;
      setUser(newUser);
    };
  }
  
  if (!setGlobalPhoneNumber) {
    setGlobalPhoneNumber = (newPhone: string) => {
      globalPhoneNumber = newPhone;
      setPhoneNumber(newPhone);
    };
  }
  
  return {
    user,
    setUser: setGlobalUser,
    phoneNumber,
    setPhoneNumber: setGlobalPhoneNumber,
  };
};