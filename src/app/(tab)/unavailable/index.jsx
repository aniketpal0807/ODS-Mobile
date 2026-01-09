import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import ServiceNotAvailableScreen from '../../../components/ServiceUnavailable'
import Navbar from "../../../components/Navbar"

const index = () => {
  return (
    <SafeAreaView className="bg-gray-400">
        <Navbar/>
        <ServiceNotAvailableScreen/>
    </SafeAreaView>
  )
}

export default index