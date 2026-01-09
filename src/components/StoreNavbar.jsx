import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { MapPin, Search, Mic, Heart, ClipboardList } from 'lucide-react-native';
import { useLocationFetcher } from '../hooks/useLocation';
import { useRouter } from 'expo-router';

// --- DUMMY DATA FOR SUGGESTIONS & LOCATION ---
const DUMMY_SEARCH_SUGGESTIONS = ['Bike for sale', 'Motorcycle repair', 'Bike accessories', 'Used phones'];
const DUMMY_STATES = ['Use Current Location', 'Uttar Pradesh', 'Maharashtra', 'Karnataka', 'Tamil Nadu'];

const StoreNavbar = ({ onMyAdsPress }) => {
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const router = useRouter()
  const { subdistrict:subdistrict,
          currentLocationName:currentLocationName,
          city: locationCity, 
          isLoading: isLocationLoading, 
          error: locationError 
      } = useLocationFetcher();


  // --- Search Logic ---
  const handleSearchChange = (text) => {
    setSearchText(text);
    // Show suggestions only if text is not empty and component is focused
    setShowSuggestions(text.length > 0);
  };
  
  const handleSuggestionPress = (suggestion) => {
    setSearchText(suggestion);
    setShowSuggestions(false);
    // You would typically call a parent search function here
    console.log(`Searching for: ${suggestion}`);
  };

  return (
    // SafeAreaView recommended wrapper for padding top
    <View className="bg-white p-4  border-b border-gray-200 z-50">
      
      {/* --- Top Row: Logo and Location --- */}
      <View className="flex-row items-center pb-2 justify-between mb-3 ">
        
        {/* Left Side: ODS Logo/Text */}
        <Text className="text-3xl font-bold text-green-800">
          ODS
        </Text>
        
        {/* Right Side: Location with Dropdown Trigger */}
        <TouchableOpacity 
          className="flex-row items-center p-1"
          onPress={() => setIsLocationOpen(isLocationOpen)}
        >
          <MapPin size={20} color="#0F172A" />
          <Text className="text-gray-900 text-base font-semibold ml-1 mr-1">
            {currentLocationName + ", " + subdistrict}
          </Text>
          <Text className="text-gray-500 text-lg">{isLocationOpen ? '▲' : '▼'}</Text>
        </TouchableOpacity>

        {/* --- Location Dropdown (Conditionally Rendered) --- */}
        {isLocationOpen && (
          <View className="absolute top-12 right-0 w-64 bg-white border border-gray-300 rounded-md shadow-xl z-50">
            {DUMMY_STATES.map((item, index) => (
              <TouchableOpacity
                key={index}
                className={`py-3 px-4 ${index < DUMMY_STATES.length - 1 ? 'border-b border-gray-100' : ''}`}
                onPress={() => {
                  console.log(`Location selected: ${item}`);
                  setIsLocationOpen(false);
                  // Implement actual location change logic here
                }}
              >
                <Text className={item === 'Use Current Location' ? 'text-blue-600 font-bold' : 'text-gray-800'}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* --- Second Row: Search Bar and Action Icons --- */}
      <View className="flex-row items-center space-x-3">
        
        {/* Search Input and Suggestions Container */}
        <View className="flex-1">
          <View 
            className="
              h-12 flex-row items-center 
              border border-gray-400 
              rounded-md px-3 bg-white
            "
          >
            {/* Search Icon */}
            <Search size={20} color="#64748B" />
            
            {/* Text Input */}
            <TextInput
              className="flex-1 text-lg ml-2 focus:outline-none"
              placeholder='Search "Bikes"'
              placeholderTextColor="#64748B"
              onChangeText={handleSearchChange}
              value={searchText}
              // Hide suggestions if input is unfocused
              onFocus={() => searchText.length > 0 && setShowSuggestions(true)}
              onBlur={() => {
                // Delay hiding suggestions to allow press events
                setTimeout(() => setShowSuggestions(false), 200); 
              }}
              keyboardAppearance="light"
            />
            
          </View>

          {/* --- Search Suggestions Dropdown --- */}
          {showSuggestions && (
            <View className="absolute top-12 left-0 right-0 bg-white border border-t-0 border-gray-300 rounded-b-md shadow-md z-40">
              {DUMMY_SEARCH_SUGGESTIONS.filter(s => 
                s.toLowerCase().includes(searchText.toLowerCase())
              ).map((suggestion, index) => (
                <TouchableOpacity
                  key={index}
                  className="py-3 px-4 border-b border-gray-100"
                  onPress={() => handleSuggestionPress(suggestion)}
                >
                  <Text className="text-gray-700">{suggestion}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* My Ads Icon (Replaces Bell) */}
        <TouchableOpacity onPress={()=>{router.replace("/store/myadd")}}>
          <ClipboardList size={34} color="#0F172A" />
        </TouchableOpacity>
        
      </View>
    </View>
  );
};

export default StoreNavbar;