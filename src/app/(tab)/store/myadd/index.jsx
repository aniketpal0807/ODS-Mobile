import { View, Text } from 'react-native'
import React from 'react'
import MyAdd from '../../../../components/MyAdd'
import StoreNavbar from '../../../../components/StoreNavbar'

const index = () => {
  return (
    <View>
      <StoreNavbar/>
      <MyAdd/>
    </View>
  )
}

export default index