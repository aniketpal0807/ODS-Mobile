import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Linking } from 'react-native';
import Icon from 'react-native-vector-icons/Feather'; 
import UserIcon from 'react-native-vector-icons/FontAwesome'; 
// Assuming this is used in the parent component and passed down via props or is globally available
import { BackendURL } from '../../../../../constants/config'; 

const InfoCard = ({data})=>{

   const cardClasses = 'bg-white p-4 mx-2 my-2 rounded-lg shadow-md'; 
   const imgUrl ='https://m.media-amazon.com/images/I/71d7rfSl0wL._SL1500_.jpg'

    // Function to handle the call action
    const handleCallSeller = () => {
        if (data.phoneNumber) {
            Linking.openURL(`tel:${data.phoneNumber}`);
            console.log(data.phoneNumber);       
        }
    };


 return (
    <ScrollView className="flex-1 bg-gray-100">
      
      {/* 1. PRODUCT IMAGE SECTION (Existing) */}
      <View className="w-full h-[400px] bg-white mb-2 relative">
        <Image 
          source={{ uri: imgUrl }} 
          className="w-full h-full"
          resizeMode="cover"
        />
        {/* Navigation Arrows */}
        <TouchableOpacity className="absolute top-1/2 -translate-y-4 left-2 bg-black/40 rounded-full p-2">
            <Icon name="chevron-left" size={30} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity className="absolute top-1/2 -translate-y-4 right-2 bg-black/40 rounded-full p-2">
            <Icon name="chevron-right" size={30} color="#fff" />
        </TouchableOpacity>
        {/* '1/2' Indicator */}
        <Text className="absolute bottom-2 right-2 bg-black/60 text-white px-2 py-1 rounded text-sm">1/2</Text>
      </View>
      
      {/* 2. DETAILS SECTION (Existing) */}
      <View className={cardClasses}>
        <Text className="text-lg font-semibold mb-2 text-gray-800">Details</Text>
        <View className="flex-row justify-between mb-1">
          <Text className="text-base text-gray-600">Brand</Text>
          <Text className="text-base font-medium text-gray-800">{data.brand}</Text>
        </View>
        <View className="h-px bg-gray-200 my-2" />
        
        <Text className="text-lg font-semibold mt-2 mb-1 text-gray-800">Description</Text>
        <Text className="text-base text-gray-800">{data.description}</Text>
      </View>

      {/* 3. PRICE & ACTIONS SECTION (Existing) */}
      <View className={cardClasses}>
        <View className="flex-row justify-between items-center mb-1">
          <Text className="text-4xl font-bold text-gray-900">₹ {data.price}</Text>
          <View className="flex-row">
            <TouchableOpacity className="px-2">
              <Icon name="share-2" size={24} color="#333" />
            </TouchableOpacity>
            <TouchableOpacity className="px-2">
              <Icon name="heart" size={24} color="#333" />
            </TouchableOpacity>
          </View>
        </View>
        
        <Text className="text-lg text-gray-800 mb-1">{data.title}</Text>
        <View className="flex-row justify-between mt-1">
          <Text className="text-sm text-gray-500">{data.location}</Text>
          <Text className="text-sm text-gray-500">{data.date}</Text>
        </View>
      </View>

      {/* 4. SELLER INFO SECTION (Modified) */}
      <TouchableOpacity 
        className={`${cardClasses} flex-row items-center justify-between`} 
        onPress={() => console.log('View Profile')}
      >
        <View className="flex-row items-center flex-1">
          {/* Yellow User Avatar */}
          <View className="w-12 h-12 rounded-full bg-yellow-400 justify-center items-center mr-3">
            <UserIcon name="user" size={25} color="#333" /> 
          </View>
          
          <View className="flex-col">
            <Text className="text-sm text-gray-600">Posted by <Text className="font-bold text-black">{data.sellerName}</Text></Text>
            {/* Display Seller Phone Number */}
            {data.sellerPhone && (
                <Text className="text-sm text-gray-600">
                    Phone: <Text className="font-bold text-black">{data.sellerPhone}</Text>
                </Text>
            )}
            {/* <Text className="text-xs text-gray-500">Member since {data.memberSince}</Text> */}
          </View>
        </View>
        
        {/* Items Listed Count and Chevron */}
        <View className="flex-row items-center">
            <View className="items-center mr-3">
                <Text className="text-lg font-bold text-black">{data.itemsListed}</Text>
                <Text className="text-xs text-gray-500">Items listed</Text>
            </View>
            <Icon name="chevron-right" size={24} color="#333" />
        </View>

      </TouchableOpacity>
      
      {/* 5. CONTACT BUTTONS SECTION (NEW) */}
      <View className=" justify-between p-2 mx-2 my-2 mt-4">
            <TouchableOpacity 
                className="flex-1 bg-green-600 p-4 rounded-lg flex-row items-center justify-center mr-1"
                onPress={handleCallSeller} // Use the call handler
            >
                <Icon name="phone" size={20} color="#fff" />
                <Text className="text-white font-bold text-base ml-2">Call Seller</Text>
            </TouchableOpacity>

        </View>  
      <View className="h-10" /> 
    </ScrollView>
 );

   }


// The ProductListingCard component remains the same, assuming your backend
// will now fetch and return the 'sellerPhone' field as part of the product data.

const ProductListingCard = () => {
    // Common NativeWind classes for a card
    // NOTE: Imported 'Linking' for 'tel' functionality at the top of InfoCard
    const [data, setProductData] = useState({})

   const params = useLocalSearchParams() 
   const id = params.id
   const productId = {
     id:id
    } 
   const getProductInfo = async(id)=>{
    const URL = `http://${BackendURL}:3000/api/auth/productinfo`;
    
    try {
      const response = await fetch(URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(id),
        });

        if (response.ok) {
          const result = await response.json();
          console.log("Success:",result);
          // Assuming 'result' contains the 'sellerPhone' field
          setProductData(result)
        }



    } catch (error) {
      console.error(error)
    }

   }
   
   useEffect(()=>{
    if (id) {
        getProductInfo(productId)
    }
   },[id])

   return(
    <InfoCard data={data}/>
   )

};

export default ProductListingCard;