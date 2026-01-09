import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import LikedWorker from "../../../components/LikedWorker"
import Navbar from "../../../components/Navbar"


const index = () => {
  return (
   <SafeAreaView>
     <Navbar/>
    <LikedWorker/>
   </SafeAreaView>
  )
}

export default index