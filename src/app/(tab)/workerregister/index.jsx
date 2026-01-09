import {
  View,
  Text,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import WorkerRegisterScreen from "../../../components/WorkerRegister"; // Assuming this path is correct

const WorkerRegisterIndex = () => {
  return (
    // 1. SafeAreaView for overall layout safety
    <SafeAreaView style={{ flex: 1 }} className="bg-orange-100">
      {/* 2. KeyboardAvoidingView wraps the entire content */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View className="py-4 px-6 shadow-xl border-1 bg-white">
          {/* Placeholder for ODS Logo */}
          <Text className="text-3xl font-extrabold text-green-700">ODS</Text>
        </View>

        {/* 3. ScrollView contains the content that needs to move */}
        <ScrollView
          className="flex-1" // Ensure ScrollView takes remaining space
          contentContainerStyle={{
            flexGrow: 1,
            paddingVertical: 10,
            paddingHorizontal: 4,
          }}
          keyboardShouldPersistTaps="handled" // Allows interaction outside text inputs
        >
          <WorkerRegisterScreen />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default WorkerRegisterIndex;
