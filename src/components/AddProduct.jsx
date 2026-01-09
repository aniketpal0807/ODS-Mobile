import { useRouter } from 'expo-router';
import React from 'react';
import { TouchableOpacity, Text } from 'react-native';


const AddButton = () => {

  const router = useRouter()

  const handlePress = ()=>{
    router.push("/store/addproduct")
  }

  return (
    <TouchableOpacity
      // --- Button Styling ---
      className=" w-16 h-16 absolute bottom-0 left-[41%] rounded-full bg-blue-400 shadow-lg   items-center  "
      onPress={handlePress}
      
    >
      {/* --- Plus Icon Styling --- */}
      <Text className="text-white text-6xl text-center font-extrabold leading-none">
        +
      </Text>
    </TouchableOpacity>
  );
};

export default AddButton;