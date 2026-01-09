import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
} from "react-native";

import { useRouter } from "expo-router";
import { useAuth } from "../hooks/Auth";
import {useLocationFetcher} from "../hooks/useLocation"
import { SERVICES_DATA } from "./Data";

// Get screen width to calculate item size (optional but good practice for grids)
const { width } = Dimensions.get("window");
const ITEM_MARGIN = 16; // Margin on left and right of the whole grid
const ITEM_SPACING = 12; // Space between items
const NUM_COLUMNS = 2;

// Calculate item size dynamically
const itemWidth =
  (width - ITEM_MARGIN * 2 - ITEM_SPACING * (NUM_COLUMNS - 1)) / NUM_COLUMNS;


// --- Sub-Component for Single Item ---
const ServiceCard = ({ item, onItemPress, size }) => {
  // Determine the icon component dynamically
  const Icon = item.iconComponent;

  return (
    <TouchableOpacity
      onPress={() => onItemPress(item)}
      // Card styling: White background, rounded, shadow, margin
      className="bg-white rounded-lg shadow-md mb-3"
      style={{
        width: size,
        height: size, // Keeps the card square (optional)
        marginHorizontal: ITEM_SPACING / 2, // Half spacing on each side
      }}
    >
      <View className="flex-1 items-center justify-center p-4">
        {/* Icon Placeholder (Lucide Icon) */}
        {Icon ? (
          <Icon size={48} className={item.color} />
        ) : (
          // Fallback or Image component if you use URLs/local paths
          <View className="w-12 h-12 bg-gray-200 rounded-full mb-2" />
        )}

        {/* Service Name */}
        <Text className="text-gray-800 text-base font-semibold mt-3 text-center">
          {item.name}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

// --- Main FlatList Component ---
export default function ServiceGrid() {
  const [selectedCity, setSelectedCity] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const { userData } = useAuth();
  const { location, city, error, isLoading, fetchLocation } = useLocationFetcher();
  const router = useRouter();


  


    const handleItemPress = (item) => {
        // 1. Check for location loading state
        // if (isLoading) {
        //     Alert.alert("Location Loading", "Please wait while we determine your location or select a service again shortly.");
        //     return;
        // }

         // Calculate the profession value
         const professionValue = item.name.toLowerCase();
        console.log(city,location,error,isLoading);
        
        // 2. Determine the final city based on priority: Profile > GPS
        let finalCity = null;

        if (userData && userData.city) {
            // Priority 1: Use logged-in user's city
            finalCity = userData.city.toLowerCase();
            console.log("Using Profile City:", finalCity);
        } else if (city) {
            // Priority 2: Use GPS determined city
            finalCity = city.toLowerCase();
            console.log("Using GPS City:", finalCity);
        }

        // 3. Final Check and Navigation
        if (finalCity) {
            // Update state (optional, for UI debug only)
            setSelectedCity(finalCity);
            setSearchTerm(professionValue);

            console.log(
                `Navigating to search for: ${professionValue} in city: ${finalCity}`
            );

            // Use the local variables (finalCity, professionValue) directly for navigation
            router.push({
                pathname: "/workersearch",
                params: {
                    city: finalCity, // 💡 Using the prioritized city
                    profession: professionValue, 
                },
            });
        } else {
            // No city available (not logged in, and GPS failed/denied)
            Alert.alert(
                "City Required", 
                "We need your city to find services. Please ensure location services are enabled or log in."
            );
            // Optionally prompt for city input or redirect to location permission setup
        }
    };

  // Render function for FlatList items
  const renderItem = ({ item }) => (
    <ServiceCard item={item} onItemPress={handleItemPress} size={itemWidth} />
  );

  return (
    <View className="bg-[rgba(255,228,196,1)] shadow-[0px_5px_15px_rgba(0,0,0,0.35)]  mb-10 items-center">
      {/* Optional: Section Title */}
      <Text className="text-2xl font-bold text-gray-800 px-4 my-10">
        Popular Services Near You
      </Text>

      <FlatList
        className="mb-5"
        data={SERVICES_DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={NUM_COLUMNS} // 💡 Key property for 2-column grid
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          // Add margin only to the content container
          paddingHorizontal: ITEM_MARGIN - ITEM_SPACING / 2,
        }}
        columnWrapperStyle={{
          // Add margin between rows (optional)
          marginBottom: 12,
        }}
      />
    </View>
  );
}
