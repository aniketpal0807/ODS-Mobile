import { View, Text, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import StoreCards from "../../../../components/StoreCard";
import axios from "axios";
import { BackendURL } from "../../../../constants/config";
import StoreNavbar from "../../../../components/StoreNavbar";


const SearchProduct = () => {
  const [productData , setProductData] = useState([])
  const params = useLocalSearchParams();
  const category = params.category;
  const URL = `http://${BackendURL}:3000/api/auth/getcategoryadd`;
  const categoryType = {
   category:category.toLowerCase()
  }        
  const getAddData = async (cate) => {
    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(cate),
      });

      if (response.ok) {
        const result = await response.json();
        console.log("Success:",result);
        setProductData(result)
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAddData(categoryType);
  }, [category]);

  return (
    <View>
    <StoreNavbar/>
    <ScrollView className="flex-1">
      <Text className="text-3xl font-bold text-center py-2">{category}</Text>
      <StoreCards add_data={productData} />
    </ScrollView>
    </View>
  );
};

export default SearchProduct;
