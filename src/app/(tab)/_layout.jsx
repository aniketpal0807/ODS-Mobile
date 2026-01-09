import React from 'react';
import { Tabs } from 'expo-router';
import { Home, User,ShoppingCart, // Store/Cart icon
  CreditCard,   // Card icon
  Store, } from 'lucide-react-native';

// Defines the root tab navigator for the application
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        // Customize the appearance of the entire tab bar
        tabBarActiveTintColor: '#4f46e5', // Indigo-600 (Active tab icon/label color)
        tabBarInactiveTintColor: '#6b7280', // Gray-500 (Inactive tab icon/label color)
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopColor: '#f3f4f6',
          height:70,
          paddingTop:10,
          shadowColor: '#000000', // 
          shadowOffset: {
            width: 0,
            height: -3, // 💡
         },
         shadowOpacity: 0.15, 
         shadowRadius: 4,  },
         tabBarLabelStyle: {
         fontSize: 12,
         fontWeight: '600',
        },
        // Hide the default header since most screens will have their own content
        headerShown: false, 
      }}
    >
      {/* 1. Home Screen */}
      <Tabs.Screen
        name="index" // Corresponds to app/index.jsx
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Home size={24} color={color} />,
        }}
      />

      {/* 2. Search Screen */}
      <Tabs.Screen
        name="store/index" // Corresponds to app/search.jsx
        options={{
          title: 'Store',
          tabBarIcon: ({ color }) => <Store size={24} color={color} />,
        }}
      />

      {/* 3. Profile Screen */}
      <Tabs.Screen
        name="profile/index" // Corresponds to app/profile.jsx
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <User size={24} color={color} />,
        }}
      />

      <Tabs.Screen name='workerregister/index' options={{href:null }} />

      <Tabs.Screen name="profile/userlogin/index"  options={{ href: null,}} />

      <Tabs.Screen name="workersearch/index"  options={{ href: null,}} />

      <Tabs.Screen name="unavailable/index"  options={{ href: null,}} />
      
      <Tabs.Screen name="favourite/index"  options={{ href: null,}} />

      <Tabs.Screen name="store/addproduct/index"  options={{ href: null,}} />

      <Tabs.Screen name="store/addproduct/producttype/index"  options={{ href: null,}} />

      <Tabs.Screen name="store/searchproduct/index"  options={{ href: null,}} />
      
      <Tabs.Screen name="store/searchproduct/productinfo/index"  options={{ href: null,}} />

      <Tabs.Screen name="store/myadd/index"  options={{ href: null,}} />

      
      {/* Ensure any modal screen is excluded from the tab bar navigation 
        if it's defined within the same directory.
        <Tabs.Screen name="modal" options={{ href: null }} /> 
      */}
    </Tabs>
  );
}