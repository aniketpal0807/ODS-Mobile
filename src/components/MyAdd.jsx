import { View, Text, ScrollView, ActivityIndicator, Pressable } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useAuth } from '../hooks/Auth'
import { BackendURL } from '../constants/config'
import { useRouter } from 'expo-router'
import Capitalize from '../hooks/Capitalize'

const MyAdd = () => {
  const { userData } = useAuth()
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const URL = `http://${BackendURL}:3000/api/auth/myadds`
  const router  = useRouter()
  // ------------------------------------------------------------


  const getdata = async (id) => {
    setLoading(true);
    const userId = {
      sellerId: id
    }
    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userId),
      });

      if (response.ok) {
        const result = await response.json();
        console.log("Success:", result);
        setData(result);
      } else {
         console.error("API Error fetching ads:", response.status);
         setData([]);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  }

  // --- 2. CONDITIONAL LOGIC INSIDE useEffect ---
  // This useEffect now runs every time userData changes.
  useEffect(() => {
    // Only attempt to fetch data if the user is authenticated (userData._id exists)
    if (userData && userData._id) {
      getdata(userData._id);
    } else {
      // If user logs out, stop loading and clear data immediately
      setLoading(false);
      setData([]);
    }
  }, [userData]) // Dependency array watches userData for changes

  // --- 3. CONDITIONAL RENDERING (The Early Return is now SAFE) ---
  if (!userData || !userData._id) {
    return (
      <View className="flex-1 justify-center items-center p-6 bg-gray-50">
        <View className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm border border-red-200">
          <Text className="text-6xl text-center mb-4 text-red-500">🔒</Text>
          <Text className="text-2xl font-extrabold text-center text-gray-800 mb-2">
            Authentication Required
          </Text>
          <Text className="text-base text-center text-gray-500">
            Please log in or sign up to view and manage your posted advertisements.
          </Text>
        </View>
      </View>
    );
  }

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#4F46E5" />
        <Text className="mt-4 text-lg text-gray-600">Loading your posts...</Text>
      </View>
    );
  }

  // Check if data is empty after loading
  if (data.length === 0) {
    return (
      <View className="flex-1 justify-center items-center p-6 bg-gray-50">
        <View className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm border border-indigo-200">
          <Text className="text-6xl text-center mb-4" style={{ color: '#4F46E5' }}>📝</Text>
          <Text className="text-2xl font-extrabold text-center text-gray-800 mb-2">
            Nothing Posted Yet!
          </Text>
          <Text className="text-base text-center text-gray-500">
            It looks like you haven't listed any ads yet. Tap the 'New Ad' button to start selling.
          </Text>
        </View>
      </View>
    );
  }
  
  // Display the list of ads
  return (
    <ScrollView className="flex-1 bg-gray-50 p-4">
      <Text className="text-4xl font-extrabold text-gray-600 text-center mb-4">My Ads</Text>
      {data.map((ad) => (
        <Pressable 
          key={ad._id}
          // Placeholder action: In a real app, this would navigate to the ad detail screen
          onPress={()=>{router.push({
            pathname: "/store/searchproduct/productinfo", // The destination URL
            params: {
                id:ad._id
            }
        });}}
          // Visual feedback on press using the style function
          style={({ pressed }) => [
            {
              backgroundColor: pressed ? '#F3F4F6' : '#FFFFFF', // Light gray background when pressed
              transform: [{ scale: pressed ? 0.99 : 1 }], // Slight shrink effect
            },
            // Apply the static NativeWind classes as a base style object
            {
              padding: 20,
              marginBottom: 16,
              borderRadius: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.1,
              shadowRadius: 6,
              elevation: 8,
              borderColor: '#F3F4F6',
              borderWidth: 1,
            }
          ]}
        >
          <Text className="text-xl font-bold text-gray-900 mb-1">{Capitalize(ad.title)}</Text>
          <Text className="text-lg font-extrabold text-indigo-600 mb-2">
            ₹{ad.price.toLocaleString()}
          </Text>
          
          <View className="flex-row justify-between mt-3 pt-3 border-t border-gray-100">
            <Text className="text-sm text-gray-500">
              <Text className="font-medium text-gray-700">Category:</Text> {Capitalize(ad.category)}
            </Text>
            <Text className="text-sm text-gray-500">
              <Text className="font-medium text-gray-700">Location:</Text> {Capitalize(ad.location)}
            </Text>
          </View>
          
          <Text className="text-xs text-gray-400 mt-3 self-end">
            Posted: {new Date(ad.createdAt).toLocaleDateString()}
          </Text>
        </Pressable>
      ))}

      <View className="h-20"></View>
    </ScrollView>
  )
}

export default MyAdd