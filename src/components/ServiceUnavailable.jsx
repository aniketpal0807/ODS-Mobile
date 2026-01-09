import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { ShieldOff, Mail, Send } from 'lucide-react-native'; // Icons
import { useLocalSearchParams } from 'expo-router';

// Component Props: { service: string, city: string }
export default function ServiceNotAvailableScreen() {
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { profession , city } = useLocalSearchParams();
    const handleNotifyMe = () => {
        if (!email || !email.includes('@')) {
            Alert.alert("Invalid Email", "Please enter a valid email address.");
            return;
        }

        setIsSubmitting(true);
        // Simulate an API call to register the user for notifications
        setTimeout(() => {
            setIsSubmitting(false);
            Alert.alert(
                "Thank You!",
                `We have registered your email (${email}) for notifications regarding ${profession} services in ${city}. We'll keep you updated!`
            );
            setEmail('');
        }, 1500);
    };

    // Main layout
    return (
        <View className=" items-center h-[75vh] justify-center p-6 bg-gray-50">
            <View className="w-full max-w-sm p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
                
                {/* --- 1. ICON AND HEADER --- */}
                <View className="items-center mb-8">
                    {/* Large Red Icon */}
                    <View className="p-4 rounded-full bg-red-100/80 mb-6 border-2 border-red-200">
                        <ShieldOff size={40} className="text-red-600" />
                    </View>
                    
                    {/* Main Title */}
                    <Text className="text-3xl font-extrabold text-gray-900 text-center mb-3">
                        Service Not Available
                    </Text>
                    
                    {/* Specific Detail */}
                    <Text className="text-lg text-gray-700 text-center">
                        "<Text className="font-bold text-red-600 capitalize">{profession}</Text>" is not yet offered in <Text className="font-bold text-red-600 capitalize">{city}</Text>.
                    </Text>
                </View>

                {/* --- 2. REGISTRATION MESSAGE BOX --- */}
                <View className="border-l-4 border-amber-500 bg-amber-50 p-4 rounded-lg mb-8 shadow-sm">
                    <Text className="text-sm text-gray-700">
                        We are working hard to expand our coverage! Please register your interest below, and we'll send you an email the moment we launch services in your area.
                    </Text>
                </View>

                {/* --- 3. EMAIL INPUT --- */}
                <View className="flex-row items-center bg-white rounded-xl p-3 border border-gray-300 shadow-sm mb-6">
                    <Mail size={20} color={"gray"} />
                    <TextInput
                        className="flex-1 text-base ml-2 text-gray-700 h-10"
                        placeholder="Enter your email for notification"
                        placeholderTextColor="#9ca3af"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        editable={!isSubmitting}
                    />
                </View>

                {/* --- 4. NOTIFY BUTTON --- */}
                <TouchableOpacity
                    onPress={handleNotifyMe}
                    disabled={isSubmitting}
                    className={`flex-row items-center justify-center rounded-xl p-4 shadow-lg ${isSubmitting ? 'bg-green-600/70' : 'bg-green-600 active:bg-green-700'}`}
                >
                    <Send size={20} color="white" />
                    <Text className="text-white text-lg ml-2 font-bold">
                        {isSubmitting ? 'Registering...' : 'Notify Me When Available'}
                    </Text>
                </TouchableOpacity>

            </View>
        </View>
    );
}
