import React, { createContext, useContext, useEffect, useState } from "react";
import { Text, View } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { BackendURL } from "../constants/config";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [token, setToken] = useState(null); 
  const [isAuthReady, setIsAuthReady] = useState(false);
  
  const isLoggedIn = !!token;

  // --- TOKEN HANDLING 

  const saveToken = async (tokenKey, newToken) => {
    setToken(newToken);
    await AsyncStorage.setItem(tokenKey, newToken); 
    
  };

  const deleteToken = async (tokenKey) => {
    setToken(null);
    setUserData(null);
    await AsyncStorage.removeItem(tokenKey);
    
  };

  // --- AUTHENTICATION & DATA FETCHING ---

  const userAuthentication = async (current_token) => {
    if (!current_token) return;
    
    try {
      const response = await fetch(`http://${BackendURL}:3000/api/auth/userdata`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${current_token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setUserData(data);
       
      } else {
        await deleteToken("UserToken");
      
      }
    } catch (error) {
      console.error("User Authentication Error:", error);
    }
  };

  const logoutUser = async () => {
    await deleteToken("UserToken");
  };



  useEffect(() => {
    const loadToken = async () => {
      try {

        const storedToken = await AsyncStorage.getItem("UserToken"); 
        
        if (storedToken) {
          setToken(storedToken);
        }
      } catch (e) {
        console.error("Failed to load token from storage:", e);
      } finally {
        setIsAuthReady(true); 
      }
    };

    loadToken();
  }, []); 


  useEffect(() => {
    if (token) {
        userAuthentication(token);
    } else if (isAuthReady) {
        setUserData(null);
    }
  }, [token, isAuthReady]); 


  return (
    <AuthContext.Provider
      value={{
        userData,
        saveToken, 
        deleteToken,
        logoutUser,
        isLoggedIn,
        token,
        isAuthReady,
      }}
    >
   
      {isAuthReady ? children : <View><Text>Initializing Authentication...</Text></View>}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const authContextValue = useContext(AuthContext);

  if (!authContextValue) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return authContextValue;
};
