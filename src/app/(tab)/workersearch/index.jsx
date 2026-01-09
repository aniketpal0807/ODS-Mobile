import { View, Text, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import WorkerCard from "../../../components/WorkerCard";
import Navbar from "../../../components/Navbar";
import { BackendURL } from "../../../constants/config";



const Index = () => {
  const params = useLocalSearchParams();
  const { city, profession } = params;
  const [workers , setWorkers] = useState([])
  const router = useRouter()

  const userData = {
    profession:profession.toLowerCase(),
    city:city.toLowerCase(),
  }

  console.log(city, profession);
  console.log(userData);

  
useEffect(() => {
    const getWorkers = async () => {
        try {
      
            if (!userData.city || !userData.profession) return; 

            const response = await fetch(`http://${BackendURL}:3000/api/auth/workers`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            
            console.log("Success:", result);
            
            if(result && result.length>0){
              setWorkers(result); 
            } else{
               router.replace({
                pathname: "/unavailable", 
                params: {
                    profession: profession,
                    city: city,
                }
            });
            }
        

        } catch (error) {
            console.error("Fetch failed:", error);
            setWorkers([]); 
        }
    };


    getWorkers();

    return 
    
}, [city, profession]); // Dependencies are correct



  const handleCardPress = (worker) => {
    console.log("Worker Card Pressed:", worker.name);
    // You can navigate to a detailed worker profile screen here
    // e.g., router.push(`/worker/${worker.id}`);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-500">
      <Navbar />

      <ScrollView className=" flex-1 py-6 bg-gray-200">
        <View>
          {workers.map((worker) => (
            <WorkerCard
              key={worker.id}
              worker={worker}
              onPress={() => handleCardPress(worker)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Index;
