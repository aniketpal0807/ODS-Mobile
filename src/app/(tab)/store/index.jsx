import { View, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useEffect, useState } from 'react'

// Assuming these are your components:
import ModernAvailableSoon from '../../../components/AvailableSoon.jsx';
import AddButton from "../../../components/AddProduct.jsx"
import StoreNavbar from "../../../components/StoreNavbar.jsx"
import CategoryGrid from '../../../components/Storecategory.jsx';
import StoreCards from '../../../components/StoreCard.jsx';
import { BackendURL } from '../../../constants/config.jsx';


const Store = () => {

    const [data,setData] = useState([])
  const URL = `http://${BackendURL}:3000/api/auth/allproduct`;
  const getdata = async()=>{
  
    try {
      const response = await fetch(URL);
      if (response.ok) {
          const result = await response.json();
          console.log("Success:",result);
          // Assuming 'result' contains the 'sellerPhone' field
          setData(result)
          console.log(result);
          
        }

    } catch (error) {
      console.error(error)
    }

  }

  useEffect(()=>{
    getdata()
  },[])



  return (
    // The top-level container needs flex-1 to fill the whole screen
    <SafeAreaView className="flex-1 bg-white"> 
      
      {/* --- Navbar (Fixed Position at Top - Does NOT Scroll) --- */}
      <StoreNavbar 
        onLocationPress={() => console.log('Change Location')}
        onSearchChange={(text) => console.log('Search:', text)}
        onFavoritesPress={() => console.log('View Favorites')}
      />
      
      {/* --- Scrollable Content Area ---
        This main ScrollView handles the entire vertical scroll of the screen.
        All components placed inside it will scroll up and down together.
      */}
      <ScrollView className="flex-1"> 
        
        {/* 1. CategoryGrid: Scrolls horizontally internally (as designed) 
             but moves vertically with the rest of the screen content.
        */}
        <CategoryGrid/>
        
        {/* 2. StoreCards: MOVED INSIDE the ScrollView. This is necessary 
             to make the grid scroll vertically with the other content.
        */}
        <StoreCards add_data={data}/> 

        {/* --- Other Components --- */}
        
        
        {/* Ensure the last content isn't covered by the FAB */}
        <View className="h-20" /> 
      </ScrollView>
      
      {/* --- Floating Action Button (Fixed Position) --- */}
      <View className="">
        <AddButton/>
      </View>
      
    </SafeAreaView>
  )
}

export default Store