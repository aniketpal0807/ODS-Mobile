import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import {
  LogOut,
  Mail,
  Smartphone,
  MapPin,
  User,
  LogIn,
  Edit2,
  ClipboardList
} from 'lucide-react-native';
import { Link, useRouter } from 'expo-router';
// Assuming Auth.jsx is in '../hooks/Auth' based on your import
import {useAuth} from "../hooks/Auth" 
import Footer from './Footer';

const DUMMY_NAVIGATE = (screen) => console.log(`Navigating to ${screen}`);

export default function UserProfileScreen() {
  const { isLoggedIn, userData, logoutUser, isAuthReady } = useAuth();
  const router  = useRouter()
  
  // NOTE: isAuthReady from Auth.jsx tells us if the initial token check is complete.
  
  const handleLoginSignup = () => DUMMY_NAVIGATE('/auth');
  const handleLogout = () => {
    logoutUser();
    router.replace('/profile')
  };
  const handleEdit = () => DUMMY_NAVIGATE('/edit-profile');

    useEffect(() => {
    // If auth status is ready AND the user is logged in, redirect to the homepage.
    // This handles the case where the user lands on an old screen after logging in.
    if (isAuthReady && isLoggedIn) {
      console.log("User logged in. Redirecting to homepage /");
      router.replace('/profile'); // Use replace to prevent back navigation to the profile page
    }
  }, [isAuthReady, isLoggedIn, router]);



  // Placeholder for ODS Logo Image
  const ODS_LOGO = require('../assets/images/logo.png'); // 💡 अपने लोगो पथ से बदलें

  // --- TOP LOGO SECTION (Always Visible) ---
  const LogoHeader = () => (
    <View className="flex-row justify-between items-center px-6 py-4 bg-[rgba(239,196,144,0.896)] shadow-sm border-b border-gray-100">
      <View>
        {/* Placeholder for ODS Logo */}
        {/* <Image source={ODS_LOGO} className="w-16 h-8 resize-contain" /> */}
        <Text className="text-3xl font-extrabold text-green-700">ODS</Text>
      </View>
      
      {/* Edit Button (Only visible when logged in AND userData is loaded) */}
      {isLoggedIn && userData && (
        <TouchableOpacity 
          onPress={handleEdit}
          className="p-2 bg-gray-100 rounded-full active:bg-gray-200"
        >
          <Edit2 size={20} className="text-gray-600" />
        </TouchableOpacity>
      )}
    </View>
  );

  // --- LOGGED IN VIEW ---
  // We use the 'userData' prop inside this component, so we must be sure it's not null 
  // before rendering this function.
  const LoggedInProfile = () => (
    <ScrollView className="flex-1 bg-gray-50">
      
      {/* Profile Header (Photo, Name) */}
      <View className="p-6 bg-white shadow-md border-b border-gray-200 items-center">
        
        {/* Profile Photo Initial */}
        <View className="w-24 h-24 rounded-full border-4 border-green-500/50 mb-4 bg-green-100 items-center justify-center">
          {/* FIX 1: Using the safe array index method [0] */}
          <Text className="text-6xl font-abold text-green-700" >
            {userData.name?.[0].toUpperCase() || '?'}
          </Text>
        </View>
        
        {/* Name */}
        <Text className="text-2xl font-bold text-gray-800">
          {userData.name?.charAt(0).toUpperCase()+ userData.name?.slice(1)}
        </Text>
        
        {/* Role/Status */}
        <Text className="text-sm text-gray-500 mt-1">
          Customer Account
        </Text>
      </View>

      {/* Details Section */}
      <View className="p-6 mt-4 bg-white rounded-xl shadow-sm mx-4 space-y-4">
        
        {/* Email */}
        <View className="flex-row items-center space-x-3 py-4 border-b border-gray-100">
          <Mail size={20} className="text-green-600" />
          <Text className="text-lg text-gray-700 ml-3">{userData.email}</Text>
        </View>

        {/* Phone (Assuming userData contains phone, adjust property name as needed) */}
        <View className="flex-row items-center space-x-3 py-4 border-b border-gray-100">
          <Smartphone size={20} className="text-green-600" />
          <Text className="text-lg ml-3 text-gray-700">{userData.phone}</Text> 
        </View>

        {/* City (Assuming userData contains city, adjust property name as needed) */}
        <View className="flex-row items-start py-4 space-x-3">
          <MapPin size={20} className="text-green-600 mt-1" />
          <Text className="text-lg ml-3 text-gray-700 flex-1">{userData.city}</Text>
        </View>

        <TouchableOpacity
        onPress={()=>{router.replace("/store/myadd")}}
         className="flex-row items-start py-4 space-x-3">
          <ClipboardList size={20} className="text-green-600 mt-1" />
          <Text className="text-lg ml-3 text-gray-700 flex-1">My Adds</Text>
        </TouchableOpacity>

      </View>

      {/* Logout Button */}
      <TouchableOpacity
        onPress={handleLogout}
        className="flex-row items-center justify-center bg-red-500/90 rounded-xl p-4 mx-4 mt-8 shadow-lg"
      >
        <LogOut size={24} color= 'white' className=" mr-3" />
        <Text className="text-white text-lg ml-3 font-bold">
          Logout
        </Text>
      </TouchableOpacity>

      {/* Extra Space */}
      <View className="h-20" /> 
      <Footer/>
    </ScrollView>
  );

  // --- LOGGED OUT VIEW ---
  const LoggedOutPrompt = () => (
    <View className="flex-1" >
    <View className="flex-1 justify-center items-center p-8 bg-gray-50">
      <User size={80} className="text-gray-300 mb-6" />
      <Text className="text-xl font-semibold text-gray-700 mb-3 text-center">
        Access Your Profile
      </Text>
      <Text className="text-gray-500 text-base mb-8 text-center max-w-xs">
        Login or sign up to manage your bookings and personal information.
      </Text>

      <Link href={"profile/userlogin"} asChild>
      <TouchableOpacity
        onPress={handleLoginSignup}
        className="flex-row items-center bg-green-600 rounded-full p-4 shadow-md w-full max-w-xs justify-center active:bg-green-700"
      >
        <LogIn size={20} className="text-white mr-2" />
        <Text className="text-white text-lg font-bold">
          Login / Sign Up
        </Text>
      </TouchableOpacity>
      </Link>
    </View>
    <Footer/>
    </View>
  );
  
  // --- Loading State ---
  const LoadingState = () => (
    <View className="flex-1 justify-center items-center p-8 bg-gray-50">
        <Text className="text-lg text-gray-500">Loading profile data...</Text>
    </View>
  );


  // --- FINAL RENDER LOGIC (The Core Fix) ---
  return (
    <View className="flex-1 bg-white">
      {/* ODS Logo Header is Always Present */}
      <LogoHeader /> 
      
      {/* 1. If we're not ready, show Loading */}
      {!isAuthReady && <LoadingState />}
      
      {/* 2. If ready AND logged in AND we have user data, show the profile */}
      {isAuthReady && isLoggedIn && userData ? (
          <LoggedInProfile />
      ) : 
      /* 3. If ready AND not logged in, show the prompt */
      isAuthReady && !isLoggedIn ? (
          <LoggedOutPrompt />
      ) : null}
    </View>
  );
}