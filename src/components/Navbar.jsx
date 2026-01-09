import { Picker } from '@react-native-picker/picker';
import { Link, useRouter } from 'expo-router';
import { Heart, Search } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Alert, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from "../hooks/Auth";
import { CITIES, SERVICE_OPTIONS } from './Data';

// Dummy Data
const cities = CITIES

// 💡 DUMMY SUGGESTIONS DATA 
const ALL_SERVICES = SERVICE_OPTIONS


// Dummy Navigation Function
const DUMMY_NAVIGATE = (path) => console.log("Navigating to:", path);

export default function CustomNavbar() {
    const [selectedCity, setSelectedCity] = useState(cities[0]);
    const [searchTerm, setSearchTerm] = useState('');
    const {userData} = useAuth()
    const router = useRouter()

  

    // --- Search Suggestion Logic ---
    const filteredSuggestions = useMemo(() => {
        const query = searchTerm.toLowerCase().trim();
        if (query.length < 2) return []; 
        
        const matches = ALL_SERVICES.filter(service => 
            service.toLowerCase().includes(query)
        );
        
        return matches.slice(0, 8);
    }, [searchTerm]);

    const handleSelectSuggestion = (suggestion) => {
        setSearchTerm(suggestion);
    };

    const handleSearch = () => {
        if(userData){
             setSelectedCity(userData.city)
        }
        if(selectedCity==cities[0]){
            Alert.alert("Please select the city first")
            return;
        }

        router.push({
            pathname: "/workersearch", // The destination URL
            params: {
                city: selectedCity,
                profession: searchTerm
            }
        });
        if (!searchTerm.trim()) {
            Alert.alert("Search Error", "Please enter a service or professional to search.");
            return;
        }
        console.log(`Searching for: "${searchTerm}" in city: ${selectedCity}`);
        setSearchTerm(''); 
    };

    const handleCityChange = (itemValue) => {
        setSelectedCity(itemValue);
    };

    const isSuggestionsVisible = filteredSuggestions.length > 0;

    return (
        <View
            // FINAL FIX: Z-index increased to z-30.
            className={`w-full bg-[rgba(239,196,144,0.896)] ${Platform.OS === 'ios' ? 'pt-10' : 'pt-2'} shadow-md z-30`} 
        >
            <View className="px-4 pb-3">
                {/* ======================= Row 1: Logo and City Picker ======================= */}
                <View className="flex-row items-center justify-between h-14">
                    {/* Logo */}
                    <Link href={"/"}>
                    <TouchableOpacity onPress={() => DUMMY_NAVIGATE('/')}>
                        {/* <Image
                            source={require('../assets/images/logo.png')}
                            className="w-20 h-20 rounded-full"
                            resizeMode="contain"
                            /> */}
                         <Text className="text-3xl font-extrabold text-green-700">ODS</Text>
                    </TouchableOpacity>
                    </Link>

                    {/* City Picker */}
                    <View className="flex-1 mx-4 max-w-[200px] bg-white rounded-lg border-2 border-gray-300 overflow-hidden justify-center">
                        <Picker
                            selectedValue={selectedCity}
                            onValueChange={handleCityChange}
                            className='h-[50px] bg-white text-[#4b5563]  rounded-lg focus:outline-none focus:border-2 focus:border-green-500'
                          
                        >
                            {cities.map((city) => (
                                <Picker.Item key={city} label={city} value={city} />
                            ))}
                        </Picker>
                    </View>

                    {/* Icons */}
                    <View className="flex-row items-center gap-4">
                        <TouchableOpacity onPress={() => router.replace("/favourite")}>
                            <Heart size={28} color="#4b5563" />
                        </TouchableOpacity>
                    </View>
                </View>
                {/* ====================================================================== */}

                {/* ======================= Row 2: Search Bar & Suggestions ======================= */}
                {/* RELATIVE CONTAINER FOR ABSOLUTE SUGGESTIONS */}
                <View className="relative w-full"> 
                    {/* Search Input and Button */}
                  <View 
        // 💡 फोकस होने पर हरे रंग का 2px बॉर्डर और shadow-lg लगाएं
        className="
            flex-row w-full mt-3 rounded-lg border border-gray-300 overflow-hidden shadow-md 
            focus:border-green-500 focus:border-2 focus:shadow-lg
        "
    >
                        <TextInput
                            value={searchTerm}
                            onChangeText={setSearchTerm}
                            placeholder="Search for services or professionals..."
                            placeholderTextColor="#6b7280"
                            
                            className="flex-1 outline-none bg-white py-3 px-4 text-base rounded-bl-lg rounded-tl-lg text-gray-800 focus:border-2 focus:border-green-500"
                            onSubmitEditing={handleSearch}
                            returnKeyType="search"
                        />
                        <TouchableOpacity
                            onPress={handleSearch}
                            className="items-center justify-center px-6 bg-gray-100 border-l border-gray-300"
                        >
                            <Search size={20} color="#4b5563" />
                        </TouchableOpacity>
                    </View>
                    
                    {/* SUGGESTIONS DROPDOWN */}
                    {isSuggestionsVisible && (
                        <View 
                            // Z-INDEX INCREASED ON DROPDOWN ITSELF (z-50)
                            className="absolute top-full w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-xl z-50 overflow-hidden" 
                            style={{ maxHeight: 200 }} 
                        >
                            <ScrollView keyboardShouldPersistTaps="handled">
                                {filteredSuggestions.map((suggestion, index) => (
                                    <TouchableOpacity
                                        key={index}
                                        onPress={() => handleSelectSuggestion(suggestion)}
                                        className="p-3 border-b border-gray-100 active:bg-gray-100"
                                    >
                                        <Text className="text-gray-800 text-base">
                                            {suggestion}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>
                    )}
                </View>
                {/* ====================================================================== */}

            </View>
        </View>
    );
}
