import { Link } from 'expo-router';
import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native';



const JoinUs = () => {
 const handleJoinAsWorker = () => {
    console.log("Join ODS as Worker button pressed!");

  };

  return (

    <View className='bg-[rgba(255,228,196,1)] shadow-[0px_5px_15px_rgba(0,0,0,0.35)] my-10'>
    <View className="w-[90vw] bg-white py-12 px-6 items-center m-auto my-16 rounded-3xl shadow-[0px_5px_15px_rgba(0,0,0,0.35)] ">
   
      <Text className="text-black text-3xl font-extrabold mb-4 text-center">
        {`Your Work,`+`\n` +`On Your Terms`}
      </Text>

      <Text className="text-gray-600 text-base leading-relaxed mb-8 text-center max-w-md">
        Join ODS and connect with clients seeking your expertise right in your city.
        It's a seamless way to grow your work, set your own schedule, and build a
        reputation for quality work.
      </Text>
 
      <Link href="/workerregister" asChild>
      <TouchableOpacity
        onPress={handleJoinAsWorker}
    
        className="bg-[rgba(255,228,196,1)] border-[3px] border-[rgba(239,196,144,0.896)] rounded-full px-8 py-4 shadow-md"
       
      >
        <Text className="text-gray-800 text-lg font-bold">
          Join ODS as Professional
        </Text>
      </TouchableOpacity>
      </Link>
    </View>
    </View>
  );
}

export default JoinUs