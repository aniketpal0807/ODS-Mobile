import { View, Text, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react'

import UserProfileScreen from '../../../components/ProfileScreen.jsx';

const Register = () => {
  return (
      <>
     <SafeAreaView className="flex-1 bg-black">
    <UserProfileScreen/>
    </SafeAreaView>
    </>
  )
}

export default Register