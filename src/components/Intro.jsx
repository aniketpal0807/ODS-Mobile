import React from 'react';
import { View, Text, ImageBackground, Dimensions } from 'react-native';


export default function IntroSection() {

    const imagePath = require('../assets/images/Intro.jpeg');
    
    return (
        <View className="w-full mb-10">
            <ImageBackground
                source={imagePath}
                className="w-full justify-center items-center"
                style={{
                    width: "100%",
                    height: 250, 
                }}
            >

                {/* CORRECTION: Ensure no conflicting z-index here */}
                <View className="absolute inset-0 bg-black/20" /> 

                <View className="relative px-6 items-center">
                    <Text className="text-gray-200 text-sm mb-2 text-center font-semibold">
                        Home / Muzaffarnagar
                    </Text>

                    <Text className="text-white text-3xl font-extrabold text-center leading-tight">
                        On Demand{'\n'}Home Services
                    </Text>

                    <Text className="text-gray-100 text-base mt-3 text-center">
                        Men's Therapies. Home Painting. Electricians. etc
                    </Text>
                </View>
            </ImageBackground>
        </View>
    );
}
