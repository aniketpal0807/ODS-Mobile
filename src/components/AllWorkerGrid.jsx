import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import React, { useEffect, useState } from "react";
import WorkerCard from "./WorkerCard"; 
import { BackendURL } from "../constants/config";
import { useAuth } from "../hooks/Auth" 
import { useLocationFetcher } from "../hooks/useLocation"; 


    const AllWorkerGrid = () => {
    const [workers, setWorkers] = useState([]);
    const [isAppLoading, setIsAppLoading] = useState(true); 
    const { isLoggedIn, userData } = useAuth(); 


    const { 
        city: locationCity, 
        isLoading: isLocationLoading, 
        error: locationError 
    } = useLocationFetcher();


    const finalCity = locationCity || userData?.city;
    
   
    useEffect(() => {
      
        if (isLocationLoading) {
           
            return; 
        }

        if (!finalCity && !isLoggedIn) {
            setWorkers([]); 
            setIsAppLoading(false);
           
            return;
        }
        
        
        if (!finalCity) {
            setWorkers([]); 
            setIsAppLoading(false);
            console.log("Error: Cannot fetch workers. No city available.");
            return;
        }
        
        const getWorkers = async (cityValue) => {
            setIsAppLoading(true);
            
            try {
                const response = await fetch(`http://${BackendURL}:3000/api/auth/allworkers`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                   
                    body: JSON.stringify({ city: cityValue.toLowerCase() }), 
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result = await response.json();
                setWorkers(result); 
             ;
                
            } catch (error) {
                console.error("Fetch failed:", error);
                setWorkers([]); 
            } finally {
                setIsAppLoading(false);
            }
        };

     
        getWorkers(finalCity);
        
     
    }, [isLoggedIn, finalCity, isLocationLoading]); 

  
    const handleCardPress = (worker) => {
        console.log("Worker Card Pressed:", worker.name);
    };

 
    const renderContent = () => {
       
        if (!isLoggedIn && !finalCity && !isAppLoading && !isLocationLoading) {
            return (
                <View className="flex-1 justify-center items-center p-10 min-h-[200px]">
                    <Text className="text-xl text-gray-700 mt-4 text-center font-bold">
                        Please log in to view nearby service workers.
                    </Text>
                </View>
            );
        }

        
        if (isAppLoading || isLocationLoading) {
            return (
                <View className="flex-1 justify-center items-center p-10 min-h-[300px]">
                    <ActivityIndicator size="large" color="#059669" />
                    <Text className="text-base text-gray-500 mt-4">
                        {isLocationLoading ? 'Determining your location...' : 'Loading available workers...'}
                    </Text>
                </View>
            );
        }


        if (!finalCity) {
            return (
                <View className="flex-1 justify-center items-center p-10 min-h-[300px] bg-red-50">
                    <Text className="text-lg text-red-700 font-bold text-center">
                        Location Access Required!
                    </Text>
                    <Text className="text-base text-red-600 mt-2 text-center">
                        Please enable location services or ensure your profile has a saved city to search.
                    </Text>
                </View>
            );
        }

      
        if (workers.length === 0) {
            const displayCity = finalCity.charAt(0).toUpperCase() + finalCity.slice(1).toLowerCase();
            return (
                <View className="flex-1 justify-center items-center p-10 min-h-[300px]">
                    <Text className="text-lg text-gray-700 text-center">
                        No workers found in **{displayCity}**. Try adjusting your location!
                    </Text>
                </View>
            );
        }

        const displayCity = finalCity.charAt(0).toUpperCase() + finalCity.slice(1).toLowerCase();

        return (
            <View>
                <Text className="text-xl font-bold text-center m-4 mt-8 ">Best Workers in {displayCity}</Text>

                <View className="px-4 pt-4">
                    {workers.map((worker) => (
                        <WorkerCard
                            key={worker.id} 
                            worker={worker}
                            onPress={() => handleCardPress(worker)}
                        />
                    ))}
                </View>
            </View>
        );
    };

    const contentClass = (workers.length === 0 && !isAppLoading && !isLocationLoading) ? 'flex-grow justify-center' : '';

    return (
        <ScrollView 
            className="flex-1 bg-[rgba(255,228,196,1)]" 
            contentContainerClassName={contentClass}
        >
            {renderContent()}
        </ScrollView>
    );
};


export default AllWorkerGrid;