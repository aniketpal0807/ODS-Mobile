import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import React, { useEffect, useState, useCallback } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Picker } from "@react-native-picker/picker";
import { ChevronDown, LocateFixed } from "lucide-react-native";
import { BackendURL } from "../../../../../constants/config";

// Assuming you have installed and implemented useLocationFetcher correctly
import { useLocationFetcher } from "../../../../../hooks/useLocation";
import { useAuth } from '../../../../../hooks/Auth'
 
// --- DATA: Company Lookup ---
const CATEGORY_COMPANIES = {
  Cars: [
    "Brand",
    "Maruti Suzuki",
    "Hyundai",
    "Tata Motors",
    "Mahindra",
    "Honda",
    "Toyota",
    "Kia",
    "MG",
    "Other",
  ],
  Properties: [
    "Brand",
    "DLF",
    "Godrej Properties",
    "Prestige Group",
    "Lodha Group",
    "Sobha Ltd.",
    "L&T Realty",
    "Other",
  ],
  Mobiles: [
    "Brand",
    "Samsung",
    "Apple",
    "Xiaomi",
    "OnePlus",
    "Vivo",
    "Oppo",
    "Realme",
    "Google",
    "Other",
  ],
  Jobs: [
    "Brand",
    "Naukri",
    "LinkedIn",
    "Indeed",
    "Monster",
    "TimesJobs",
    "Glassdoor",
    "Other",
  ],
  Fashion: [
    "Brand",
    "Zara",
    "H&M",
    "Levi's",
    "Adidas",
    "Nike",
    "Myntra",
    "Ajio",
    "Other",
  ],
  Bikes: [
    "Brand",
    "Hero MotoCorp",
    "Honda (2W)",
    "Bajaj Auto",
    "TVS Motor",
    "Royal Enfield",
    "Suzuki (2W)",
    "KTM",
    "Other",
  ],
  "Electronics & Appliances": [
    "Brand",
    "LG",
    "Samsung",
    "Sony",
    "Whirlpool",
    "Haier",
    "Panasonic",
    "Voltas",
    "BPL",
    "Other",
  ],
  "Commercial Vehicles & S...": [
    "Brand",
    "Tata Motors (CV)",
    "Ashok Leyland",
    "Mahindra (CV)",
    "Eicher",
    "VECV",
    "BharatBenz",
    "Other",
  ],
  Furniture: [
    "Brand",
    "IKEA",
    "Pepperfry",
    "Urban Ladder",
    "Wakefit",
    "Furlenco",
    "Godrej Interio",
    "Other",
  ],
  Pets: [
    "Brand",
    "Pedigree",
    "Royal Canin",
    "Whiskas",
    "Hills Science Diet",
    "Drools",
    "Heads Up For Tails",
    "Other",
  ],
};

// --- CustomPicker Component ---
const CustomPicker = ({ label, data, onValueChange }) => {
  const initialValue = data && data.length > 0 ? data[0] : "";
  const [selectedValue, setSelectedValue] = useState(initialValue);

  useEffect(() => {
    if (data && data.length > 0 && selectedValue === "") {
      setSelectedValue(data[0]);
    }
  }, [data]);

  const handleValueChange = (itemValue) => {
    setSelectedValue(itemValue);
    onValueChange(itemValue);
  };

  return (
    <View className="mb-4">
      {label && (
        <Text className="text-sm font-medium text-gray-700 mb-1">
          {label} <Text className="text-red-500">*</Text>
        </Text>
      )}
      <View
        className={`w-full h-12 border rounded-lg bg-white justify-center relative border-gray-400`}
      >
        <Picker
          selectedValue={selectedValue}
          onValueChange={handleValueChange}
          style={{ backgroundColor: "transparent" }}
          itemStyle={{ height: 48 }}
        >
          {(data || []).map((item) => (
            <Picker.Item
              key={item}
              label={item}
              value={item}
              color={item === "Brand" ? "#9CA3AF" : "#1F2937"}
            />
          ))}
        </Picker>
        <View className="absolute right-3 top-0 bottom-0 justify-center pointer-events-none">
          <ChevronDown size={20} color="#6B7280" />
        </View>
      </View>
    </View>
  );
};

// -------------------------------------------------------------------
// --- MAIN PRODUCT FORM COMPONENT ---
// -------------------------------------------------------------------

const ProductType = () => {
  const params = useLocalSearchParams();
  const {userData} = useAuth()
  const categoryType = params.type || "Cars";
  const router = useRouter()
  const [brandOptions, setBrandOptions] = useState([]);
  const [showCustomBrandInput, setShowCustomBrandInput] = useState(false);
  
  // Destructure properties from the location hook
  const {
    subdistrict,
    currentLocationName,
    isLoading: isLocationLoading,
    error: locationError,
    fetchLocation,
  } = useLocationFetcher();

  const [formData, setFormData] = useState({
    sellerId:userData._id,
    sellerName: "",
    phoneNumber: "",
    location: "",
    title: "",
    description: "",
    price: "",
    brand: "",
    customBrandName: "",
    category: categoryType,
  });

  // Handler for text inputs (Stores value as-is, lowercasing is done at submission)
  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  // Auto-fill location field when location hook data changes
  useEffect(() => {
    if (currentLocationName) {
      const sub = subdistrict ? ", " + subdistrict : "";
      const fullAddress = `${currentLocationName}${sub}`;

      // Only auto-fill if the location field is currently empty or was previously an error/loading message
      if (
        !formData.location ||
        formData.location.includes("Fetching location...")
      ) {
        handleChange("location", fullAddress);
      }
    }
  }, [currentLocationName, subdistrict, locationError]);

  // Hook to load brand options when the category changes
  useEffect(() => {
    const options = CATEGORY_COMPANIES[categoryType] || [];
    setBrandOptions(options);

    setFormData((prev) => ({
      ...prev,
      brand: options[0] || "",
      customBrandName: "",
      category: categoryType,
    }));
    setShowCustomBrandInput(false);
  }, [categoryType]);

  // Handler for Brand Picker logic
  const handleBrandChange = (value) => {
    handleChange("brand", value);
    setShowCustomBrandInput(value === "Other");
    if (value !== "Other") {
      handleChange("customBrandName", "");
    }
  };

  // Handler for Current Location (Triggers hook's fetch function)
  const handleUseCurrentLocation = () => {
    fetchLocation();
  };

  // Validation and Submission
  const handleSubmit = async () => {
    const isCustomBrandRequired =
      formData.brand === "Other" && !formData.customBrandName;

    // 1. Validation Checks
    if (
      !formData.title ||
      !formData.description ||
      !formData.price ||
      !formData.sellerName ||
      !formData.phoneNumber ||
      !formData.location ||
      formData.brand === "Brand" ||
      isCustomBrandRequired ||
      formData.phoneNumber.length < 10
    ) {
      console.log("if section in handle submit");
      
      Alert.alert(
        "Required Fields Missing",
        "Please fill in all mandatory fields correctly."
      );
      return;
    }

    // 2. Build the final payload and apply LOWERCASE standardization
    const finalBrandValue =
      formData.brand === "Other" ? formData.customBrandName : formData.brand;

    // Construct the final object, applying .toLowerCase() to all text fields
    const finalPayload = {
      sellerId:formData.sellerId,
      sellerName: formData.sellerName.toLowerCase(),
      location: formData.location.toLowerCase(),
      title: formData.title.toLowerCase(),
      description: formData.description.toLowerCase(),
      brand: finalBrandValue.toLowerCase(),
      category: formData.category.toLowerCase(),
      // Keeping raw/numeric values as-is
      phoneNumber: formData.phoneNumber,
      price: formData.price,
    };

    // --- Success and Console Log ---
    console.log("Submitting Final Ad Data (Lowercased):", finalPayload);
    Alert.alert(
      "Success",
      `Ad posted by ${finalPayload.sellerName} for brand: ${finalPayload.brand}`
    );

    try {
      const response = await fetch(
        `http://${BackendURL}:3000/api/auth/addproduct`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(finalPayload), // Sending the modified dataToSend object
        }
      );

      const responseBody = await response.text(); // Read as text first for debugging
      console.log("API Response Status:", response.status);
      console.log("API Response Body:", responseBody);

      if (response.ok) {
        Alert.alert(
          "Add publish Successful! ", );
         router.replace('/store') 
         setFormData({
    sellerName: "",
    phoneNumber: "",
    location: "",
    title: "",
    description: "",
    price: "",
    brand: "",
    customBrandName: "",
    category: categoryType,
  })
      } else {
        Alert.alert(
          "Add Publish Failed",
         
        );
      }
    } catch (error) {
      console.error("Error:", error);
      Alert.alert("Network Error", "Could not connect to the server.");
    }

    // You would now send 'finalPayload' to your backend API
  };

  return (
    <View className="flex-1 bg-gray-50">
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text className="text-2xl font-bold text-gray-800 mb-4">
          Post Ad for: {categoryType}
        </Text>

        {/* --- BRAND PICKER --- */}
        <CustomPicker
          label="Select Brand/Company"
          data={brandOptions}
          onValueChange={handleBrandChange}
        />

        {/* CONDITIONAL INPUT FIELD */}
        {showCustomBrandInput && (
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-1">
              Enter Brand Name <Text className="text-red-500">*</Text>
            </Text>
            <TextInput
              className="w-full h-12 border border-gray-400 rounded-lg p-3 bg-white text-base"
              placeholder="Enter the name of your brand"
              value={formData.customBrandName}
              onChangeText={(text) => handleChange("customBrandName", text)}
            />
          </View>
        )}

        {/* --- LOCATION INPUT FIELD --- */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-1">
            Location <Text className="text-red-500">*</Text>
          </Text>
          <View className="flex-row items-center w-full h-12 border border-gray-400 rounded-lg p-0 bg-white">
            <TextInput
              className="flex-1 h-full p-3 text-base"
              placeholder={
                isLocationLoading
                  ? "Fetching location..."
                  : "Enter Locality or Address"
              }
              value={formData.location}
              onChangeText={(text) => handleChange("location", text)}
              editable={!isLocationLoading}
            />
            <TouchableOpacity
              className="h-full px-3 bg-blue-500 rounded-r-lg justify-center items-center"
              onPress={handleUseCurrentLocation}
              disabled={isLocationLoading}
            >
              {isLocationLoading ? (
                <Text className="text-white text-sm">...</Text>
              ) : (
                <LocateFixed size={20} color="white" />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* --- SELLER NAME INPUT --- */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-1">
            Seller Name <Text className="text-red-500">*</Text>
          </Text>
          <TextInput
            className="w-full h-12 border border-gray-400 rounded-lg p-3 bg-white text-base"
            placeholder="Your Name"
            value={formData.sellerName}
            onChangeText={(text) => handleChange("sellerName", text)}
          />
        </View>

        {/* --- PHONE NUMBER INPUT --- */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-1">
            Phone Number <Text className="text-red-500">*</Text>
          </Text>
          <TextInput
            className="w-full h-12 border border-gray-400 rounded-lg p-3 bg-white text-base"
            placeholder="e.g., 9876543210"
            value={formData.phoneNumber}
            onChangeText={(text) => handleChange("phoneNumber", text)}
            keyboardType="phone-pad"
            maxLength={15}
          />
        </View>

        {/* --- Title Input --- */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-1">
            Ad Title <Text className="text-red-500">*</Text>
          </Text>
          <TextInput
            className="w-full h-12 border border-gray-400 rounded-lg p-3 bg-white text-base"
            placeholder="e.g., Samsung Galaxy S22 Ultra (1 year old)"
            value={formData.title}
            onChangeText={(text) => handleChange("title", text)}
          />
          <Text className="text-xs text-gray-500 mt-1">
            **Mention key features (brand, model, age, type, etc.) in the
            title.**
          </Text>
        </View>

        {/* --- Price Input --- */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-1">
            Price (₹) <Text className="text-red-500">*</Text>
          </Text>
          <TextInput
            className="w-full h-12 border border-gray-400 rounded-lg p-3 bg-white text-base"
            placeholder="e.g., 37700"
            value={formData.price}
            onChangeText={(text) => handleChange("price", text)}
            keyboardType="numeric"
          />
        </View>

        {/* --- Description Input --- */}
        <View className="mb-6">
          <Text className="text-sm font-medium text-gray-700 mb-1">
            Description <Text className="text-red-500">*</Text>
          </Text>
          <TextInput
            className="w-full border border-gray-400 rounded-lg p-3 bg-white text-base h-28"
            placeholder="Include condition (used/new), key features, and reason for selling."
            value={formData.description}
            onChangeText={(text) => handleChange("description", text)}
            multiline={true}
            textAlignVertical="top"
          />
        </View>

        {/* --- Submit Button --- */}
        <TouchableOpacity
          className="w-full h-12 bg-blue-600 rounded-lg justify-center items-center"
          onPress={handleSubmit}
        >
          <Text className="text-white text-lg font-semibold">Post My Ad</Text>
        </TouchableOpacity>

        <View className="h-20" />
      </ScrollView>
    </View>
  );
};

export default ProductType;
