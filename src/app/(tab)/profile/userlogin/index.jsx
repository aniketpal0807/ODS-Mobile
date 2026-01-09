import { View, Text, ScrollView,KeyboardAvoidingView,Platform } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import UserLogin from '../../../../components/UserLogin'

const index = () => {
  return (
  <SafeAreaView>
       <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
               
            >
    <View className="flex-row justify-between items-center px-6 py-4 bg-[rgba(239,196,144,0.896)] shadow-sm border-b border-gray-100">
        <Text className="text-3xl font-extrabold text-green-700">ODS</Text>
    </View>
    <ScrollView>
    <UserLogin/>
    </ScrollView> 
    </KeyboardAvoidingView>
  </SafeAreaView>
  )
}

export default index