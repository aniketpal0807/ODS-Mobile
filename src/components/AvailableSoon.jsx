import React from 'react';
import { View, Text } from 'react-native';
import { Clock } from 'lucide-react-native'; 


export default function ModernAvailableSoon() {
  return (
    
    <View className="w-full h-[83vh] justify-center items-center p-10 "    >

      {/* <View className="absolute left-5 top- w-[90vw] h-[40vh] shadow-xl  inset-0 bg-yellow-100 rounded-xl opacity-75" /> */}

      <View className="relative bg-gray-500 rounded-xl shadow-xl  items-center justify-center p-10">
        

        <Clock size={64} className="text-orange-500 mb-4" />

        <Text className="text-orange-700 text-3xl font-extrabold mb-2 tracking-wide text-center">
          Coming Soon!
        </Text>


        <Text className="text-white text-base text-center leading-relaxed max-w-xs">
          We're working hard to bring you this amazing feature. Stay tuned for updates!
        </Text>
      </View>
    </View>
   
  );
}