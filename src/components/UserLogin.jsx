import { Picker } from '@react-native-picker/picker';
import { Lock, Mail, MapPin, Phone, User } from 'lucide-react-native'; // Icons
import { useState } from 'react';
import {
    Alert,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { BackendURL } from '../constants/config';
import { useAuth } from "../hooks/Auth";
import { CITIES } from './Data';

// --- DUMMY DATA (for Register City Picker) ---


// --- Reusable Input Field Component ---
const FormInput = ({ icon, placeholder, value, onChangeText, keyboardType = 'default', secureTextEntry = false }) => (
    <View className="flex-row items-center bg-white rounded-lg p-3 mb-4 shadow-sm border border-gray-200">
        {icon}
        <TextInput
            className="flex-1 ml-3 text-lg focus:outline-none text-gray-700" 
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
            secureTextEntry={secureTextEntry}
            placeholderTextColor="#9ca3af"
        />
    </View>
);

// --- Reusable Picker Component (Only for City) ---
const FormPicker = ({ icon, selectedValue, onValueChange, items, placeholderColor = '#9ca3af' }) => (
    <View className="flex-row items-center bg-white rounded-lg p-1 mb-4 shadow-sm border border-gray-200">
        {icon}
        <View className="flex-1 ml-3 h-14 overflow-hidden justify-center">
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
// --- USER AUTHENTICATION SCREEN COMPONENT ---
// -----------------------------------------------------------

export default function AuthScreen() {
    // State to toggle between 'login' and 'register'
    const [isLoginScreen, setIsLoginScreen] = useState(true); 
    const {saveToken, isLoggedIn} = useAuth()

    // 1. LOGIN State Object
    const [loginData, setLoginData] = useState({
        phone: '',
        password: '',
    });

    // 2. REGISTER State Object
    const [registerData, setRegisterData] = useState({
        name: '',
        phone: '',
        email: '',
        city: CITIES[0],
        password: '',
    });

    // Handler for Login Form changes
    const handleLoginChange = (field, value) => {
        setLoginData(prevData => ({
            ...prevData,
            [field]: value,
        }));
    };

    // Handler for Register Form changes
    const handleRegisterChange = (field, value) => {
        setRegisterData(prevData => ({
            ...prevData,
            [field]: value,
        }));
    };

    // --- Handlers ---

    const handleLogin = async() => {
        if (!loginData.phone || !loginData.password) {
            Alert.alert("Error", "Please enter Mobile Number and Password.");
            console.log("Error", "Please enter Mobile Number and Password.");
            return;
        }

        try {
            console.log("enter Mobile Number and Password.");
             const url = `http://${BackendURL}:3000/api/auth/user-login`
            const response = await fetch(url ,{
                method:"POST",
                headers:{
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(loginData)

            })
            console.log("Sucessfully");
            console.log("Sucessfully");
            
            if(response.ok){
            const resData = await response.json()
            console.log("Sucessfully Login" , resData.token);
            await saveToken("UserToken",resData.token)
            // setIsLogedIn(true)
            
                
            }            

        } catch (error) {
            console.error(error)
        }

        // --- Mock Login Logic ---
        console.log("Login Attempt:", loginData);
        Alert.alert("Login Successful! 👋", `Welcome back, User with phone: ${loginData.phone}`);
        
        // Reset form
        setLoginData({ phone: '', password: '' });
    };

    const handleRegister = async() => {
        if (
            !registerData.name ||
            !registerData.phone ||
            !registerData.email ||
            !registerData.password ||
            registerData.city === CITIES[0]
        ) {
            Alert.alert("Error", "Please fill all fields and select a valid city.");
            return;
        }

        try {
              const url = `http://${BackendURL}:3000/api/auth/user-register`
                const response = await fetch(url ,{
                method:"POST",
                headers:{
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(registerData)

            })
            if(response.ok){
                const resData = await response.json()
                console.log(resData);
                await saveToken("UserToken",resData.token) 
                // setIsLogedIn(true)              
                // setIsRegisterView(false)
              
            }
        } catch (error) {
            console.error(error)
        }

        // --- Mock Registration Logic ---
        console.log("Registration Attempt:", registerData);
        Alert.alert("Registration Successful! 🎉", `Account created for ${registerData.name}. Please log in.`);
        
        // Switch to login screen after successful registration
        setIsLoginScreen(true);

        // Clear register form fields
        setRegisterData({
            name: '',
            phone: '',
            email: '',
            city: CITIES[0],
            password: '',
        });
    };

    // --- Render Components ---

    const renderLoginForm = () => (
        <>
            <Text className="text-3xl font-extrabold text-center text-gray-800 mb-8">
                User Login
            </Text>

            {/* Phone No */}
            <FormInput
                icon={<Phone size={20} className="text-gray-500" />}
                placeholder="Mobile No"
                value={loginData.phone}
                onChangeText={(text) => handleLoginChange('phone', text)}
                keyboardType="phone-pad"
            />

            {/* Password */}
            <FormInput
                icon={<Lock size={20} className="text-gray-500" />}
                placeholder="Password"
                value={loginData.password}
                onChangeText={(text) => handleLoginChange('password', text)}
                secureTextEntry={true}
            />

            {/* Login Button */}
            <TouchableOpacity
                onPress={handleLogin}
                className="bg-green-600 rounded-lg py-4 mt-6 shadow-md active:bg-green-700"
            >
                <Text className="text-white text-lg font-bold text-center uppercase tracking-wider">
                    Login
                </Text>
            </TouchableOpacity>

            {/* Switch to Register */}
            <TouchableOpacity 
                onPress={() => setIsLoginScreen(false)} 
                className="mt-4 p-2"
            >
                <Text className="text-center text-blue-600 font-semibold text-base">
                    New User? Register
                </Text>
            </TouchableOpacity>
        </>
    );

    const renderRegisterForm = () => (
        <>
            <Text className="text-3xl font-extrabold text-center text-gray-800 mb-6">
                User Register
            </Text>

            <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
                {/* Name */}
                <FormInput
                    icon={<User size={20} className="text-gray-500" />}
                    placeholder="Name"
                    value={registerData.name}
                    onChangeText={(text) => handleRegisterChange('name', text)}
                />

                {/* Mobile No */}
                <FormInput
                    icon={<Phone size={20} className="text-gray-500" />}
                    placeholder="Mobile No"
                    value={registerData.phone}
                    onChangeText={(text) => handleRegisterChange('phone', text)}
                    keyboardType="phone-pad"
                />

                {/* Email */}
                <FormInput
                    icon={<Mail size={20} className="text-gray-500" />}
                    placeholder="Email"
                    value={registerData.email}
                    onChangeText={(text) => handleRegisterChange('email', text)}
                    keyboardType="email-address"
                />

                {/* City (Picker) */}
                <FormPicker
                    icon={<MapPin size={20} className="text-gray-500 ml-2" />}
                    selectedValue={registerData.city}
                    // Note: City value is stored as-is (e.g., "New Delhi"). Apply .toLowerCase() on submission if required by backend.
                    onValueChange={(value) => handleRegisterChange('city', value)}
                    items={CITIES}
                />
                
                {/* Password */}
                <FormInput
                    icon={<Lock size={20} className="text-gray-500" />}
                    placeholder="Password"
                    value={registerData.password}
                    onChangeText={(text) => handleRegisterChange('password', text)}
                    secureTextEntry={true}
                />

                {/* Register Button */}
                <TouchableOpacity
                    onPress={handleRegister}
                    className="bg-amber-600 rounded-lg py-4 mt-4 shadow-md active:bg-amber-700"
                >
                    <Text className="text-white text-lg font-bold text-center uppercase tracking-wider">
                        Register
                    </Text>
                </TouchableOpacity>
            </ScrollView>

            {/* Switch to Login */}
            <TouchableOpacity 
                onPress={() => setIsLoginScreen(true)} 
                className="mt-4 p-2"
            >
                <Text className="text-center text-blue-600 font-semibold text-base">
                    Already have an account? Login
                </Text>
            </TouchableOpacity>
        </>
    );

    // Main component structure
    return (
        <View className="h-[85vh] justify-center items-center bg-blue-50 p-4">
            <View className="w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-gray-200 p-6 pt-8">
                {isLoginScreen ? renderLoginForm() : renderRegisterForm()}
            </View>
        </View>
    );
}
