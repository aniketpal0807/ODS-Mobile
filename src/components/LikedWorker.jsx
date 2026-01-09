import React, { useState,  useCallback} from 'react';
import { View, Text, FlatList, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import WorkerCard from './WorkerCard'; 
import { useAuth } from '../hooks/Auth';
import { BackendURL } from '../constants/config';


const FavoriteWorkersScreen = () => {

  const [workers, setWorkers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { userData, isLoggedIn } = useAuth()
  const isFavorite = true



    // Simulate API call
    const getLikedWorker = async()=>{
     try {
          
          const url = `http://${BackendURL}:3000/api/auth/getlikedworker`
                          const response = await fetch(url ,{
                          method:"POST",
                          headers:{
                              "Content-Type": "application/json",
                          },
                          body: JSON.stringify({userId:userData._id})
          
                      })
                      if(response.ok){
                          const resData = await response.json()
                          console.log("response ok ");
                          setWorkers(resData.workers)
                         
                        
                      }

        } catch (error) {
          console.error(error)
        }

    setTimeout(() => {
      
      setIsLoading(false);
    }, 1000);
}

useFocusEffect(
    useCallback(() => {
      setIsLoading(true);
      getLikedWorker();
    }, [userData?._id])
  );


  if (!isLoggedIn) {
    return (
      <View className="flex-1 justify-center items-center p-6 bg-gray-50">
        <Ionicons name="heart-outline" size={60} color="#9CA3AF" />
        <Text className="text-xl font-bold text-gray-600 mt-4">Login Required</Text>
        <Text className="text-base text-gray-400 mt-2 text-center">
         Please Login to See Your Saved Worker
        </Text>
      </View>
    );
}

  if (isLoading) {
    return (
      <View className="h-[80vh] justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text className="mt-3 text-base text-blue-500">Loading Favorites...</Text>
      </View>
    );
  }

  if (workers.length === 0) {
    console.log(workers);
    
    return (
      <View className="flex-1 justify-center items-center p-6 bg-gray-50">
        <Ionicons name="heart-outline" size={60} color="#9CA3AF" />
        <Text className="text-xl font-bold text-gray-600 mt-4">No Favorites Yet!</Text>
        <Text className="text-base text-gray-400 mt-2 text-center">
          Tap the heart icon on any worker's profile to add them here.
        </Text>
      </View>
    );
  }



  return (

    <View className=" h-[75vh] bg-gray-50 ">
      <FlatList
        data={workers}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (

          <WorkerCard 
            worker={item} 
            isFavorite={isFavorite}  
            onPress={() => console.log('Card pressed:', item.id)}
          />
        )}
   
        contentContainerStyle={{ paddingBottom: 20 , paddingTop: 20}} 
      />
    </View>
  );
}

export default FavoriteWorkersScreen;
