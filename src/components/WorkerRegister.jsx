import { Picker } from '@react-native-picker/picker';
import { Briefcase, Mail, MapPin, Phone, User } from 'lucide-react-native'; // Icons
import { useState } from 'react';
import {
    Alert,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { BackendURL } from '../constants/config';
import { CITIES, SERVICE_OPTIONS } from './Data';




// --- Reusable Input Field Component ---
const FormInput = ({ icon, placeholder, value, onChangeText, keyboardType = 'default' }) => (
    <View className="flex-row items-center bg-white rounded-lg p-3 mb-4 shadow-sm border border-gray-200">
        {icon}
        <TextInput
            className="flex-1 ml-3 text-xl focus:outline-none text-gray-700"
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
            placeholderTextColor="#9ca3af"
        />
    </View>
);

// --- Reusable Picker Component (Only for Service and City) ---
const FormPicker = ({ icon, selectedValue, onValueChange, items, placeholderColor = '#9ca3af' }) => (
    <View className="flex-row items-center bg-white rounded-lg p-1 mb-4 shadow-sm border border-gray-200">
        {icon}
        <View className="flex-1 ml-3 h-16 overflow-hidden justify-center">
            <Picker
                selectedValue={selectedValue}
                onValueChange={onValueChange}
                style={{ height: '100%', color: selectedValue === items[0] ? placeholderColor : '#374151' }}
            >
                {items.map((item, index) => (
                    <Picker.Item 
                        key={index} 
                        label={item} 
                        value={item} 
                        color={item === items[0] ? placeholderColor : '#374151'} 
                    />
                ))}
            </Picker>
        </View>
    </View>
);

// -----------------------------------------------------------
// --- WORKER REGISTRATION SCREEN COMPONENT ---
// -----------------------------------------------------------

export default function WorkerRegisterScreen() {
    // Single State Object to manage all form data
    const [workerData, setWorkerData] = useState({
        profession: SERVICE_OPTIONS[0],
        city: CITIES[0],
        name: '',
        phone: '',
        email: '',
        experience: '',
    });

    // Universal handler for updating the state object
    const handleChange = (field, value) => {
        setWorkerData(prevData => ({
            ...prevData,
            [field]: value,
        }));
    };

    const handleSubmit = async() => {
        const { profession, name, phone, email, city, experience } = workerData;

        // Basic validation
        if (
            profession === SERVICE_OPTIONS[0] ||
            !name ||
            !phone ||
            !email ||
            city === CITIES[0] ||
            !experience
        ) {
   
            Alert.alert("Error", "Please fill all fields and select valid options.");
            return;
        }

        try {
    
            const response = await fetch(`http://${BackendURL}:3000/api/auth/worker-register`, {
                method:"POST",
                headers:{
                    "Content-Type": "application/json"
                },
                body:JSON.stringify(workerData) // Sending the modified dataToSend object
            })

            const responseBody = await response.text(); // Read as text first for debugging
            console.log("API Response Status:", response.status);
            console.log("API Response Body:", responseBody);
            
            if (response.ok) {
                Alert.alert(
                    "Registration Successful!",
                    `Worker: ${name} (${workerData.profession})\nCity: ${workerData.city}\nExperience: ${experience}`
                );
            } else {
                Alert.alert("Submission Failed", `Server returned status: ${response.status}. Details: ${responseBody.substring(0, 100)}...`);
            }

        } catch (error) {
            console.error("Registration Error:", error);
            Alert.alert("Network Error", "Could not connect to the server.");
        }

        // Optional: Reset form fields after successful submission
        setWorkerData({
            profession: SERVICE_OPTIONS[0],
            city: CITIES[0],
            name: '',
            phone: '',
            email: '',
            experience: '',
        });
    };

    return (
        <View className="h-[85vh] justify-center bg-orange-100 p-4">
            <View className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6 pt-8">
                <Text className="text-3xl font-extrabold text-center text-gray-800 mb-8">
                    Join as a Worker
                </Text>

                {/* 1. Select Service (Picker) - VALUE CONVERTED TO LOWERCASE */}
                <FormPicker
                    icon={<Briefcase size={20} className="text-gray-500 ml-2" />}
                    selectedValue={workerData.profession}
                    onValueChange={(value) => handleChange('profession', value)}
                    items={SERVICE_OPTIONS}
                />

                {/* 5. City (Picker) - VALUE CONVERTED TO LOWERCASE */}
                <FormPicker
                    icon={<MapPin size={20} className="text-gray-500 ml-2" />}
                    selectedValue={workerData.city}
                    onValueChange={(value) => handleChange('city', value)}
                    items={CITIES}
                />
                
                {/* 2. Name (TextInput) */}
                <FormInput
                    icon={<User size={20} className="text-gray-500" />}
                    placeholder="Name"
                    value={workerData.name}
                    onChangeText={(text) => handleChange('name', text)}
                />

                {/* 3. Mobile No (TextInput) */}
                <FormInput
                    icon={<Phone size={20} className="text-gray-500" />}
                    placeholder="Mobile No"
                    value={workerData.phone}
                    onChangeText={(text) => handleChange('phone', text)}
                    keyboardType="phone-pad"
                />

                {/* 4. Email (TextInput) */}
                <FormInput
                    icon={<Mail size={20} className="text-gray-500" />}
                    placeholder="Email"
                    value={workerData.email}
                    onChangeText={(text) => handleChange('email', text)}
                    keyboardType="email-address"
                />

                {/* 6. Experience (TextInput) */}
                <FormInput
                    icon={<Briefcase size={20} className="text-gray-500" />}
                    placeholder="Years of Experience (e.g., 5 years)"
                    value={workerData.experience}
                    onChangeText={(text) => handleChange('experience', text)}
                    keyboardType="numeric"
                />

                {/* Submit Button */}
                <TouchableOpacity
                    onPress={handleSubmit}
                    className="bg-amber-700/80 rounded-lg py-4 mt-6 shadow-md active:bg-amber-800"
                >
                    <Text className="text-white text-lg font-bold text-center uppercase tracking-wider">
                        Submit
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
