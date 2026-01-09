import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { Heart } from 'lucide-react-native'; // Icon for favoriting
import { useRouter } from 'expo-router';
import Capitalize from '../hooks/Capitalize';
// --- MOCK DATA ---


// --- Card Item Renderer ---
const CardItem = ({ item }) =>{ 

   const router  = useRouter()
   const handlepress = ()=>{
    router.push({
            pathname: "/store/searchproduct/productinfo", // The destination URL
            params: {
                id:item._id
            }
        });
  }


  return ( // The outer container takes up half the width (w-1/2) and adds slight horizontal padding.
  <TouchableOpacity 
    key={item.id}
    className="w-1/2 px-1 py-1"
    activeOpacity={0.8}
    onPress={handlepress}
  >
    {/* Inner Card Container: White background, rounded corners, shadow, and vertical margin */}
    <View className="bg-white rounded-lg overflow-hidden shadow-md my-1">
      
      {/* --- Image Area --- */}
      <View className="w-full aspect-[4/3] bg-gray-100 relative">
        <Image
          source={{ uri: item.imageUri }}
          className="w-full h-full"
          resizeMode="cover"
        />
        
        {/* Featured Tag (If applicable) */}
        {item.isFeatured && (
          <View className="absolute top-0 left-0 bg-red-600 px-2 py-1 rounded-br-lg">
            <Text className="text-white text-xs font-semibold">FEATURED</Text>
          </View>
        )}
        
        {/* Heart Icon (Top Right) */}
        <TouchableOpacity 
          className="absolute top-2 right-2 p-1 bg-black/30 rounded-full"
          onPress={() => console.log(`Toggle Favorite: ${item.id}`)}
        >
          <Heart size={20} color="white" fill="white" />
        </TouchableOpacity>
      </View>
      
      {/* --- Text Content Area --- */}
      <View className="p-2.5">
        
        {/* Price */}
        <Text className="text-lg font-bold text-gray-900 mb-1">
          {item.price}
        </Text>
        
        {/* Title/Description */}
        <Text className="text-sm text-gray-700 h-10" numberOfLines={2}>
          {Capitalize(item.title)}
        </Text>
        
        {/* Location */}
        <View className="flex-row items-center mt-1">
          <Text className="text-xs text-gray-500" numberOfLines={1}>
            {Capitalize(item.location)}
          </Text>
        </View>
      </View>
    </View>
  </TouchableOpacity>
);
}

// --- Main StoreCards Component ---
const StoreCards = ({add_data}) => {


  return (
    <View className=" bg-gray-50">
      <FlatList
        data={add_data}
        renderItem={({ item }) => <CardItem item={item} />}
        keyExtractor={(item) => item.id}
        
        // 🚨 Key Configuration for the Two-Column Grid 🚨
        numColumns={2}
        
        showsVerticalScrollIndicator={false}
        // Add horizontal padding to the list container for spacing from screen edges
        contentContainerStyle={{ paddingHorizontal: 4, paddingBottom: 100 }}
      />
    </View>
  );
};

export default StoreCards;