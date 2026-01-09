import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
// Standard icons for Expo/RN, necessary for the filled/outline heart state
import { Ionicons } from '@expo/vector-icons'; 
// Lucide icons from your original import
import { Phone, Mail, MapPin, Briefcase, Clock } from "lucide-react-native";
import {useAuth} from "../hooks/Auth"
import { BackendURL } from "../constants/config";

// Define a default function for onToggleFavorite for robustness
const defaultToggleHandler = (id, isFav) => {
  console.log(`[TOGGLE ACTION] Worker ${id} toggled. New status: ${!isFav}`);
  // In a real app, this would be an actual state update or API call.
};

/**
 * Displays worker details and includes interactive buttons for contact 
 * and favoriting.
 * * Props:
 * - worker: Object containing worker data (name, phone, email, etc.)
 * - onPress: Function for the main card press action
 * - isFavorite: Boolean indicating if the worker is currently liked by the user
 * - onToggleFavorite: Function called when the heart icon is pressed.
 */
const WorkerCard = ({ 
    worker, 
    onPress, 
    isFavorite, 
    onToggleFavorite = defaultToggleHandler // Define default handler here
}) => {

  const {userData, isLoggedIn } = useAuth()


  const handleFav = async ()=>{
    if(!worker){
      return null
    }

    const data = {
      userId:userData._id,
      workerId:worker?._id,
    }

    try {
      
      const url = `http://${BackendURL}:3000/api/auth/likedworker`
                      const response = await fetch(url ,{
                      method:"PATCH",
                      headers:{
                          "Content-Type": "application/json",
                      },
                      body: JSON.stringify(data)
      
                  })
                  if(response.ok){
                      const resData = await response.json()
                      console.log("response ok ");
              
                      // setIsLogedIn(true)              
                      // setIsRegisterView(false)
                    
                  }



    } catch (error) {
      console.error(error)
    }


  }

  // --- Handlers for Native Communication ---
  const handleCall = () => {
    const url = `tel:${worker.phone}`;
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert(
          "Error",
          `Phone calls not supported on this device or invalid number: ${worker.phone}`
        );
      }
    });
  };

  const handleEmail = () => {
    const url = `mailto:${worker.email}`;
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert(
          "Error",
          `Email not supported on this device or invalid address: ${worker.email}`
        );
      }
    });
  };

  return (
    <TouchableOpacity
      onPress={onPress} // Main card action (e.g., go to detail page)
      className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 mb-6 mx-4 active:bg-gray-50 transition-all duration-150 ease-in-out"
    >
      

      <TouchableOpacity
   
        onPress={handleFav}
        className="absolute bottom-4 right-4 p-2 z-10 rounded-full bg-white shadow-md"
        aria-label={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
      >
        <Ionicons
          // Filled heart if isFavorite is true, outline heart otherwise
          name={isFavorite ? "heart" : "heart-outline"}
          size={28}
          // Red color for favorite, gray for not favorite
          color={isFavorite ? "#EF4444" : "#9CA3AF"} 
        />
      </TouchableOpacity>
      {/* --------------------------- */}


      <View className="flex-row items-center mb-4">
        {/* Worker Image */}
        {worker.imageUrl ? (
          <Image
            source={{ uri: worker.imageUrl }}
            className="w-20 h-20 rounded-full mr-4 border-2 border-amber-500"
          />
        ) : (
          <View className="w-20 h-20 rounded-full bg-orange-100 justify-center items-center mr-4 border-2 border-amber-500">
            <Text className="text-3xl font-bold text-amber-700">
              {worker.name?.charAt(0)}
            </Text>
          </View>
        )}

        {/* Name and Service */}
        <View className="flex-1">
          <Text className="text-2xl font-extrabold text-gray-800 mb-1">
            {worker.name}
          </Text>
          <View className="flex-row items-center">
            <Briefcase size={16} className="text-amber-600 mr-2" />
            <Text className="text-lg font-semibold text-amber-700">
              {worker.profession}
            </Text>
          </View>
        </View>
      </View>
      
      {/* Contact Information & Details */}
      {/* Adjusted padding on the main card container accounts for the button placement */}
      <View className="border-t border-gray-100 pt-4 mt-2 ">
        {/* Mobile (Clickable) */}
        <TouchableOpacity
          onPress={handleCall}
          className="flex-row items-center mb-1"
        >
          <Phone size={18} className="text-green-600 " />
          <Text className="text-base ml-3 text-green-700 font-medium underline">
            {worker.phone}
          </Text>
        </TouchableOpacity>
        
        {/* Email (Clickable) */}
        <TouchableOpacity
          onPress={handleEmail}
          className="flex-row items-center mb-1"
        >
          <Mail size={18} className="text-blue-600 " />
          <Text className="text-base ml-3 text-blue-700 font-medium underline">
            {worker.email}
          </Text>
        </TouchableOpacity>
        
        {/* City (Non-clickable) */}
        <View className="flex-row items-center mb-1">
          <MapPin size={18} className="text-gray-500 " />
          <Text className="text-base ml-3 text-gray-700">
            {worker.city?.charAt(0).toUpperCase() + worker.city?.slice(1)}
          </Text>
        </View>

        {/* Experience (Non-clickable) */}
        <View className="flex-row items-center">
          <Clock size={18} className="text-gray-500 " />
          <Text className="text-base ml-3 text-gray-700">
            {worker.experience} Experience
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default WorkerCard;
