// This code should live on your Node.js backend server (e.g., within an Express route)
import axios from "axios";

// ⚠️ IMPORTANT: Replace with your actual Google Maps API Key (Use environment variables!)
const GOOGLE_API_KEY = 'AIzaSyD4SkTCaCtwfqls69NLorNyIM_elhnSoHM'; 

/**
 * Converts a single address into { lat, lng } coordinates.
 * @param {string} address - The street address or location name.
 * @returns {object|null} - { lat, lng } or null on failure.
 */
async function geocodeAddress(address) {
    const GEOCODE_URL = 'https://maps.googleapis.com/maps/api/geocode/json';
    try {
        const response = await axios.get(GEOCODE_URL, {
            params: {
                address: address,
                key: GOOGLE_API_KEY,
            },
        });
        
        if (response.data.status === 'OK' && response.data.results.length > 0) {
            const location = response.data.results[0].geometry.location;
            return { lat: location.lat, lng: location.lng };
        }
        return null;
    } catch (error) {
        console.error(`Geocoding failed for address "${address}":`, error.message);
        return null;
    }
}


/**
 * 1. Geocodes all addresses.
 * 2. Calculates road distances using the Distance Matrix API.
 * 3. Sorts workers by distance in ascending order.
 * * @param {string} userAddress - The user's starting address.
 * @param {Array<object>} workerList - Array of worker objects, each with an 'address' field.
 * @returns {Array<object>} - Sorted list of workers with added distance/duration properties.
 */
async function getSortedWorkersByAddress (userAddress, workerList) {
    // --- Step 1: Geocode All Addresses ---
    
    // Geocode User Address (Origin)
    const userCoords = await geocodeAddress(userAddress);
    if (!userCoords) {
        throw new Error("Could not geocode user location. Cannot proceed with sorting.");
    }

    // Geocode Worker Addresses (Destinations)
    const workersWithCoords = [];
    for (const worker of workerList) {
        const coords = await geocodeAddress(worker.address);
        
        workersWithCoords.push({
            ...worker,
            lat: coords ? coords.lat : null,
            lng: coords ? coords.lng : null,
            // Flag invalid coords for later filtering/sorting
            isValid: !!coords, 
        });
    }

    const validWorkers = workersWithCoords.filter(w => w.isValid);
    if (!validWorkers.length) {
        return []; // No valid workers to process
    }

    // --- Step 2: Calculate Distances ---

    const origin = `${userCoords.lat},${userCoords.lng}`;
    const destinations = validWorkers.map(w => `${w.lat},${w.lng}`).join('|');
    
    const DISTANCE_MATRIX_URL = 'https://maps.googleapis.com/maps/api/distancematrix/json';

    try {
        const response = await axios.get(DISTANCE_MATRIX_URL, {
            params: {
                origins: origin,
                destinations: destinations,
                key: GOOGLE_API_KEY,
                units: 'metric',
                mode: 'driving'
            },
        });

        const results = response.data;
        if (results.status !== 'OK') {
            console.error("Distance Matrix API returned status:", results.status);
            // Fallback: return unsorted but valid list
            return validWorkers; 
        }

        const distances = results.rows[0].elements;

        // --- Step 3: Merge and Sort ---
        
        const sortedWorkers = validWorkers.map((worker, index) => {
            const distanceElement = distances[index];
            
            if (distanceElement.status === 'OK') {
                return {
                    ...worker,
                    distanceMeters: distanceElement.distance.value, // Value in meters for sorting
                    distanceText: distanceElement.distance.text,   // e.g., "5.2 km"
                    durationText: distanceElement.duration.text    // e.g., "15 mins"
                };
            }
            // If API failed for this specific worker, assign a very high distance
            return { ...worker, distanceMeters: Infinity, distanceText: 'N/A' };
        });

        // Sort the workers in Ascending Order (Nearest first)
        sortedWorkers.sort((a, b) => a.distanceMeters - b.distanceMeters);

        return sortedWorkers;

    } catch (error) {
        console.error("Failed to fetch distances:", error.message);
        throw new Error("Backend service failed to calculate distances.");
    }
}

export default getSortedWorkersByAddress 