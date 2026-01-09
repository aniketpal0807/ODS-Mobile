import { useState, useEffect, useCallback } from 'react';
import * as Location from 'expo-location';
import { Alert } from 'react-native';

/**
 * Custom hook to fetch user's current coordinates and reverse geocode 
 * to the most specific location available (Road, Village, or Colony Name).
 * * @returns {object} { 
 * location: { latitude, longitude } | null, 
 * currentLocationName: string | null, // The most specific name found
 * city: string | null, 
 * subdistrict: string | null, 
 * error: string | null, 
 * isLoading: boolean,
 * fetchLocation: function
 * }
 */
export const useLocationFetcher = () => {
    const [location, setLocation] = useState(null);
    const [currentLocationName, setCurrentLocationName] = useState(null); // Most specific name for display
    const [city, setCity] = useState(null);
    const [subdistrict, setSubdistrict] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const getCityFromCoords = useCallback(async (coords) => {
        try {
            const { latitude, longitude } = coords;
            
            // ⚠️ REPLACE THIS WITH A SECURE ENVIRONMENT VARIABLE
            const apiKey = "AIzaSyD4SkTCaCtwfqls69NLorNyIM_elhnSoHM"; 
            const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`;

            const response = await fetch(url);
            const data = await response.json();

            if (data.status === "OK" && data.results.length > 0) {
                const addressComponents = data.results[0].address_components;
                const fullAddress = data.results[0].formatted_address; 
                
                // Helper to find an administrative component by types
                const findComponent = (types) => {
                    return addressComponents.find(c => 
                        c.types.some(type => types.includes(type))
                    );
                };

                // 1. Fetch Specific Local Name (Highest Priority)
                // Looks for Road, Colony, or Sub-locality
                const localComponent = findComponent([
                    "route", 
                    "sublocality_level_1", 
                    "sublocality", 
                    "neighborhood"
                ]);
                const localName = localComponent ? localComponent.long_name : null;

                // 2. Fetch Subdistrict (Tehsil/Taluka)
                const subdistrictComponent = findComponent(["administrative_area_level_3"]);
                const subdistrictName = subdistrictComponent ? subdistrictComponent.long_name : null;

                // 3. Fetch City (Locality or Admin Level 2)
                const cityComponent = findComponent(["locality", "administrative_area_level_2"]);
                const cityName = cityComponent ? cityComponent.long_name : null;

                // Determine the best name to display (Road/Colony > Subdistrict > City > Full Address)
                const displayLocationName = localName || subdistrictName || cityName || fullAddress;

                // Update all states
                setCity(cityName);
                setSubdistrict(subdistrictName);
                setCurrentLocationName(displayLocationName);
                
                console.log(`📍 Found Location: ${displayLocationName}`);
                
            } else {
                throw new Error("No geocoding results found.");
            }
        } catch (err) {
            console.error("Geocoding failed:", err);
            setError("Could not determine specific location name.");
            setCity(null);
            setSubdistrict(null);
            setCurrentLocationName("Location Unknown");
        }
    }, []);


    // --- Main Location Fetch Function (Exposed to Component) ---
    const fetchLocation = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        
        try {
            // 1. Request Permission
            let { status } = await Location.requestForegroundPermissionsAsync();
            
            if (status !== 'granted') {
                const message = 'Permission to access location was denied.';
                setError(message);
                Alert.alert("Location Required", "Please grant location permissions in your device settings.");
                setIsLoading(false);
                return;
            }

            // 2. Retrieve Coordinates
            let locationData = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Medium });
            
            const { latitude, longitude } = locationData.coords;
            const newLocation = { latitude, longitude };
            
            setLocation(newLocation);
            
            // 3. Get Specific Names from Coordinates
            await getCityFromCoords(newLocation);

        } catch (err) {
            console.error("Location fetch failed:", err);
            setError("Failed to retrieve coordinates.");
        } finally {
            setIsLoading(false);
        }
    }, [getCityFromCoords]); 

    // Fetch location when the hook is first used (component mounts)
    useEffect(() => {
        fetchLocation();
    }, [fetchLocation]);

    // Return all location states and the fetch function
    return { location, currentLocationName, city, subdistrict, error, isLoading, fetchLocation };
};