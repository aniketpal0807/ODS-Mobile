import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import "../../global.css"
import { AuthProvider } from '../hooks/Auth';
const RootStack = () => {
  return (
    <AuthProvider>
    <Stack screenOptions={{ headerShown: false}}>
        <Stack.Screen name='(tab)'/>
    </Stack>
    </AuthProvider>
  )
}

export default RootStack