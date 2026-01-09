import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';

// --- DATA ---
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
const PLACEHOLDER_IMAGE_URI = 'https://placeholder.com/100/F3F4F6/000000?text=ODS';

// --- Category Item Renderer ---
const CategoryItem = ({ item, onPress }) => (
  <TouchableOpacity
    onPress={() => onPress(item)}
    // 💡 CHANGE: Set a fixed, small width (e.g., w-24 or 96px) suitable for horizontal scrolling
    className="w-24 p-1.5" 
    activeOpacity={0.7}
  >
    <View className="flex-col items-center">
      {/* Image Container */}
      <View 
        className="
          w-full aspect-square 
          bg-gray-100 
          rounded-md 
          shadow-sm 
          items-center 
          justify-center 
          overflow-hidden 
          p-2
        "
      >
        {/* If the image source is still commented out, we use the text fallback */}
        {/* Use the placeholder image if you want to see the image slot */}
        {/* <Image 
          source={{ uri: PLACEHOLDER_IMAGE_URI }} 
          className="w-full h-full" 
          resizeMode="contain" 
        /> */}
        <Text>{item.name.charAt(0)}</Text>
      </View>
      
      {/* Name/Label */}
      <Text 
        className="
          text-center 
          text-xs 
          text-gray-700 
          mt-2 
        
        "
        numberOfLines={2}
      >
        {item.name}
      </Text>
    </View>
  </TouchableOpacity>
);

// --- Main Component ---
const CategoryGrid = () => {
  const router  = useRouter()


  const handleCategoryPress = (category) => {
    router.push({
            pathname: "/store/searchproduct", // The destination URL
            params: {
                category:category.name
            }
        });


    console.log(`Category Selected: ${category.name}`);
  };



  return (
    <View className="flex-1 bg-white p-2">
      <FlatList
        data={CATEGORIES_DATA}
        renderItem={({ item }) => <CategoryItem item={item} onPress={handleCategoryPress} />}
        keyExtractor={(item) => item.id}
        
        // 💡 NEW PROP: Enable horizontal scrolling
        horizontal={true}
        
        // 💡 CHANGE: Use numColumns to force items into vertical groups (which scrolls horizontally)
        numRows={2} 
        
        showsHorizontalScrollIndicator={false} // Use horizontal scroll indicator for horizontal list
        
        // Ensure the list items are stacked correctly.
        // We use flexWrap: 'wrap' implicitly with numColumns. 
        contentContainerStyle={{ 
            paddingHorizontal: 4,
            // Add margin to the bottom to ensure space for the second row
            paddingBottom: 10 
        }} 
      />
    </View>
  );
};

export default CategoryGrid;