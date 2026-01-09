import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';

const CATEGORIES_DATA = [
    { id: '1', name: 'Cars' },
    { id: '2', name: 'Properties' }, 
    { id: '3', name: 'Mobiles' },
    { id: '4', name: 'Jobs' },
    { id: '5', name: 'Fashion' },
    { id: '6', name: 'Bikes' },
    { id: '7', name: 'Electronics & Appliances' },
    { id: '8', name: 'Commercial Vehicles & S...' },
    { id: '9', name: 'Furniture' },
    { id: '10', name: 'Pets' },
];



// --- PLACEHOLDER IMAGE CONFIGURATION ---
// You would replace this with your actual image paths or URIs
const PLACEHOLDER_IMAGE_URI = 'https://placeholder.com/60/F3F4F6/000000?text=IMG'; 

// --- Category Item Renderer ---
const CategoryItem = ({ item, onPress }) => (
  <TouchableOpacity
    onPress={() => onPress(item)}
    className="w-1/2 p-1.5" 
    activeOpacity={0.7}
  >
    {/* --- The Card Box Container --- */}
    <View 
      className="
        w-full aspect-square 
        bg-gray-100 
        rounded-md 
        shadow-sm 
        items-center 
        justify-center 
        overflow-hidden 
        p-2 /* Adjusted padding for better fit of both elements */
      "
    >
      {/* 💡 IMAGE CODE (Currently commented out) */}
      {/* <Image 
        source={{ uri: PLACEHOLDER_IMAGE_URI }} // Replace with actual image source or item.image
        className="w-12 h-12 mb-2" // Adjust size and margin as needed
        resizeMode="contain" 
      />
      */}
      
      {/* 💡 Placeholder: First character of the name (as "icon") */}
      {/* We'll use a slightly smaller text for the icon, and give it some bottom margin */}
      <Text className="text-3xl font-bold text-blue-600 mb-2"> 
        {item.name.charAt(0)}
      </Text>
      
      {/* --- Full Name --- */}
      <Text 
        className="
          text-center 
          text-sm      /* Slightly smaller font for name, as the icon is bigger */
          font-semibold 
          text-gray-800 
        "
        numberOfLines={2} 
      >
        {item.name}
      </Text>
    </View>
  </TouchableOpacity>
);

// --- Main Component ---
const CategoryVerticalGrid = () => {

    const router = useRouter()
 



    const handleCategoryPress = (category) => {
        console.log(`Category Selected: ${category.name}`);
       
        
        router.replace( {
            pathname: "/store/addproduct/producttype", // The destination URL
            params: {
                type: category.name,
                
            }
        })
    };

    return (
      <View className="flex-1 bg-white p-2"> 
        <FlatList
          data={CATEGORIES_DATA}
          renderItem={({ item }) => <CategoryItem item={item} onPress={handleCategoryPress} />}
          keyExtractor={(item) => item.id}
          numColumns={2} 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ 
              paddingHorizontal: 0,
              paddingBottom: 10 
          }} 
        />
      </View>
    );
};

export default CategoryVerticalGrid;