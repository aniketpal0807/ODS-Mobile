import React from 'react';
import { View, Text, TouchableOpacity, Image, Alert, Linking } from 'react-native';
import {
  Instagram,
  Linkedin,
  YoutubeIcon,
  MessageCircle,
} from 'lucide-react-native';

// --- Local Assets ---
// 💡 IMPORTANT: Replace these with your actual image paths.
// For demonstration, I'm assuming paths like these:
const googlePlayImage = require('../assets/images/playstore.webp');
const appStoreImage = require('../assets/images/Appstore.png');
const odsLogoFooter = require('../assets/images/logo.png'); // Your ODS logo for the footer

// --- Dummy Navigation/Link Handlers ---
// In a real app, you would use React Navigation's `useNavigation` hook for internal links.
const handleLinkPress = (linkName) => {
  Alert.alert("Link Pressed", `Navigating to: ${linkName}`);
  // Example: navigation.navigate('AboutUs');
};

const handleSocialLinkPress = (platform) => {
  Alert.alert("Social Link", `Opening ${platform}`);
  // Example: Linking.openURL('https://wa.me/yournumber');
};


export default function Footer() {
  return (
    <View className="w-full bg-[rgba(239,196,144,0.896)] py-8 px-6 mt-8">
       <View className="border-t border-4 border-white w-full mb-6"/>
      {/* Social Media Icons */}
      <View className="flex-row justify-center gap-7 mb-8">
        <TouchableOpacity onPress={() => handleSocialLinkPress('WhatsApp')}>
          <MessageCircle size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleSocialLinkPress('Instagram')}>
          <Instagram size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleSocialLinkPress('YouTube')}>
          <YoutubeIcon size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleSocialLinkPress('LinkedIn')}>
          <Linkedin size={30} color="white" />
        </TouchableOpacity>
      </View>
      {/* Separator Line */}
      <View className="border-t border-4 border-white w-full mb-6" />

      {/* Copyright */}
      <Text className="text-white text-sm text-center">
        © 2025 GrowPath InfoTech Pvt Ltd. All Rights Reserved.
      </Text>
    </View>
  );
}