/* ==========================================================================
   Worldwide Birthplace Catalog (Country -> State -> District / City)
   + Live Worldwide Geocoding (OpenStreetMap Nominatim) & Historical Timezone
   ========================================================================== */

(function () {
  const CITIES = [
    // --- INDIA: TAMIL NADU (All 38 Districts) ---
    { name: "Ariyalur", state: "Tamil Nadu", country: "India", lat: 11.1401, lon: 79.0786, tz: "Asia/Kolkata", offset: 330 },
    { name: "Chengalpattu", state: "Tamil Nadu", country: "India", lat: 12.6819, lon: 79.9888, tz: "Asia/Kolkata", offset: 330 },
    { name: "Chennai", state: "Tamil Nadu", country: "India", lat: 13.0827, lon: 80.2707, tz: "Asia/Kolkata", offset: 330 },
    { name: "Coimbatore", state: "Tamil Nadu", country: "India", lat: 11.0168, lon: 76.9558, tz: "Asia/Kolkata", offset: 330 },
    { name: "Cuddalore", state: "Tamil Nadu", country: "India", lat: 11.7480, lon: 79.7714, tz: "Asia/Kolkata", offset: 330 },
    { name: "Dharmapuri", state: "Tamil Nadu", country: "India", lat: 12.1211, lon: 78.1582, tz: "Asia/Kolkata", offset: 330 },
    { name: "Dindigul", state: "Tamil Nadu", country: "India", lat: 10.3624, lon: 77.9695, tz: "Asia/Kolkata", offset: 330 },
    { name: "Erode", state: "Tamil Nadu", country: "India", lat: 11.3410, lon: 77.7172, tz: "Asia/Kolkata", offset: 330 },
    { name: "Kallakurichi", state: "Tamil Nadu", country: "India", lat: 11.7384, lon: 78.9639, tz: "Asia/Kolkata", offset: 330 },
    { name: "Kanchipuram", state: "Tamil Nadu", country: "India", lat: 12.8185, lon: 79.6947, tz: "Asia/Kolkata", offset: 330 },
    { name: "Kanyakumari (Nagercoil)", state: "Tamil Nadu", country: "India", lat: 8.1833, lon: 77.4119, tz: "Asia/Kolkata", offset: 330 },
    { name: "Karur", state: "Tamil Nadu", country: "India", lat: 10.9601, lon: 78.0766, tz: "Asia/Kolkata", offset: 330 },
    { name: "Krishnagiri", state: "Tamil Nadu", country: "India", lat: 12.5186, lon: 78.2137, tz: "Asia/Kolkata", offset: 330 },
    { name: "Madurai", state: "Tamil Nadu", country: "India", lat: 9.9252, lon: 78.1198, tz: "Asia/Kolkata", offset: 330 },
    { name: "Mayiladuthurai", state: "Tamil Nadu", country: "India", lat: 11.1018, lon: 79.6520, tz: "Asia/Kolkata", offset: 330 },
    { name: "Nagapattinam", state: "Tamil Nadu", country: "India", lat: 10.7672, lon: 79.8449, tz: "Asia/Kolkata", offset: 330 },
    { name: "Namakkal", state: "Tamil Nadu", country: "India", lat: 11.2189, lon: 78.1677, tz: "Asia/Kolkata", offset: 330 },
    { name: "Nilgiris (Ooty)", state: "Tamil Nadu", country: "India", lat: 11.4102, lon: 76.6950, tz: "Asia/Kolkata", offset: 330 },
    { name: "Perambalur", state: "Tamil Nadu", country: "India", lat: 11.2342, lon: 78.8807, tz: "Asia/Kolkata", offset: 330 },
    { name: "Pudukkottai", state: "Tamil Nadu", country: "India", lat: 10.3797, lon: 78.8208, tz: "Asia/Kolkata", offset: 330 },
    { name: "Ramanathapuram", state: "Tamil Nadu", country: "India", lat: 9.3639, lon: 78.8395, tz: "Asia/Kolkata", offset: 330 },
    { name: "Ranipet", state: "Tamil Nadu", country: "India", lat: 12.9277, lon: 79.3193, tz: "Asia/Kolkata", offset: 330 },
    { name: "Salem", state: "Tamil Nadu", country: "India", lat: 11.6643, lon: 78.1460, tz: "Asia/Kolkata", offset: 330 },
    { name: "Sivaganga", state: "Tamil Nadu", country: "India", lat: 9.8433, lon: 78.4809, tz: "Asia/Kolkata", offset: 330 },
    { name: "Tenkasi", state: "Tamil Nadu", country: "India", lat: 8.9590, lon: 77.3152, tz: "Asia/Kolkata", offset: 330 },
    { name: "Thanjavur", state: "Tamil Nadu", country: "India", lat: 10.7870, lon: 79.1378, tz: "Asia/Kolkata", offset: 330 },
    { name: "Theni", state: "Tamil Nadu", country: "India", lat: 10.0104, lon: 77.4768, tz: "Asia/Kolkata", offset: 330 },
    { name: "Thoothukudi", state: "Tamil Nadu", country: "India", lat: 8.7642, lon: 78.1348, tz: "Asia/Kolkata", offset: 330 },
    { name: "Tiruchirappalli (Trichy)", state: "Tamil Nadu", country: "India", lat: 10.7905, lon: 78.7047, tz: "Asia/Kolkata", offset: 330 },
    { name: "Tirunelveli", state: "Tamil Nadu", country: "India", lat: 8.7139, lon: 77.7567, tz: "Asia/Kolkata", offset: 330 },
    { name: "Tirupathur", state: "Tamil Nadu", country: "India", lat: 12.4950, lon: 78.5678, tz: "Asia/Kolkata", offset: 330 },
    { name: "Tiruppur", state: "Tamil Nadu", country: "India", lat: 11.1085, lon: 77.3411, tz: "Asia/Kolkata", offset: 330 },
    { name: "Tiruvallur", state: "Tamil Nadu", country: "India", lat: 13.1438, lon: 79.9089, tz: "Asia/Kolkata", offset: 330 },
    { name: "Tiruvannamalai", state: "Tamil Nadu", country: "India", lat: 12.2253, lon: 79.0747, tz: "Asia/Kolkata", offset: 330 },
    { name: "Tiruvarur", state: "Tamil Nadu", country: "India", lat: 10.7661, lon: 79.6344, tz: "Asia/Kolkata", offset: 330 },
    { name: "Vellore", state: "Tamil Nadu", country: "India", lat: 12.9165, lon: 79.1325, tz: "Asia/Kolkata", offset: 330 },
    { name: "Viluppuram", state: "Tamil Nadu", country: "India", lat: 11.9401, lon: 79.4861, tz: "Asia/Kolkata", offset: 330 },
    { name: "Virudhunagar", state: "Tamil Nadu", country: "India", lat: 9.5680, lon: 77.9624, tz: "Asia/Kolkata", offset: 330 },
    { name: "Kumbakonam", state: "Tamil Nadu", country: "India", lat: 10.9617, lon: 79.3881, tz: "Asia/Kolkata", offset: 330 },
    { name: "Hosur", state: "Tamil Nadu", country: "India", lat: 12.7409, lon: 77.8253, tz: "Asia/Kolkata", offset: 330 },
    { name: "Sivakasi", state: "Tamil Nadu", country: "India", lat: 9.4533, lon: 77.8024, tz: "Asia/Kolkata", offset: 330 },

    // --- INDIA: OTHER STATES & UTs ---
    { name: "Puducherry", state: "Puducherry", country: "India", lat: 11.9416, lon: 79.8083, tz: "Asia/Kolkata", offset: 330 },
    { name: "Bengaluru", state: "Karnataka", country: "India", lat: 12.9716, lon: 77.5946, tz: "Asia/Kolkata", offset: 330 },
    { name: "Mysuru", state: "Karnataka", country: "India", lat: 12.2958, lon: 76.6394, tz: "Asia/Kolkata", offset: 330 },
    { name: "Mangaluru", state: "Karnataka", country: "India", lat: 12.9141, lon: 74.8560, tz: "Asia/Kolkata", offset: 330 },
    { name: "Hubballi", state: "Karnataka", country: "India", lat: 15.3647, lon: 75.1240, tz: "Asia/Kolkata", offset: 330 },
    { name: "Kochi", state: "Kerala", country: "India", lat: 9.9312, lon: 76.2673, tz: "Asia/Kolkata", offset: 330 },
    { name: "Thiruvananthapuram", state: "Kerala", country: "India", lat: 8.5241, lon: 76.9366, tz: "Asia/Kolkata", offset: 330 },
    { name: "Kozhikode", state: "Kerala", country: "India", lat: 11.2588, lon: 75.7804, tz: "Asia/Kolkata", offset: 330 },
    { name: "Thrissur", state: "Kerala", country: "India", lat: 10.5276, lon: 76.2144, tz: "Asia/Kolkata", offset: 330 },
    { name: "Palakkad", state: "Kerala", country: "India", lat: 10.7867, lon: 76.6548, tz: "Asia/Kolkata", offset: 330 },
    { name: "Hyderabad", state: "Telangana", country: "India", lat: 17.3850, lon: 78.4867, tz: "Asia/Kolkata", offset: 330 },
    { name: "Warangal", state: "Telangana", country: "India", lat: 17.9689, lon: 79.5941, tz: "Asia/Kolkata", offset: 330 },
    { name: "Visakhapatnam", state: "Andhra Pradesh", country: "India", lat: 17.6868, lon: 83.2185, tz: "Asia/Kolkata", offset: 330 },
    { name: "Vijayawada", state: "Andhra Pradesh", country: "India", lat: 16.5062, lon: 80.6480, tz: "Asia/Kolkata", offset: 330 },
    { name: "Tirupati", state: "Andhra Pradesh", country: "India", lat: 13.6288, lon: 79.4192, tz: "Asia/Kolkata", offset: 330 },
    { name: "Guntur", state: "Andhra Pradesh", country: "India", lat: 16.3067, lon: 80.4365, tz: "Asia/Kolkata", offset: 330 },
    { name: "Mumbai", state: "Maharashtra", country: "India", lat: 19.0760, lon: 72.8777, tz: "Asia/Kolkata", offset: 330 },
    { name: "Pune", state: "Maharashtra", country: "India", lat: 18.5204, lon: 73.8567, tz: "Asia/Kolkata", offset: 330 },
    { name: "Nagpur", state: "Maharashtra", country: "India", lat: 21.1458, lon: 79.0882, tz: "Asia/Kolkata", offset: 330 },
    { name: "Nashik", state: "Maharashtra", country: "India", lat: 19.9975, lon: 73.7898, tz: "Asia/Kolkata", offset: 330 },
    { name: "Ahmedabad", state: "Gujarat", country: "India", lat: 23.0225, lon: 72.5714, tz: "Asia/Kolkata", offset: 330 },
    { name: "Surat", state: "Gujarat", country: "India", lat: 21.1702, lon: 72.8311, tz: "Asia/Kolkata", offset: 330 },
    { name: "Vadodara", state: "Gujarat", country: "India", lat: 22.3072, lon: 73.1812, tz: "Asia/Kolkata", offset: 330 },
    { name: "New Delhi", state: "Delhi", country: "India", lat: 28.6139, lon: 77.2090, tz: "Asia/Kolkata", offset: 330 },
    { name: "Gurugram", state: "Haryana", country: "India", lat: 28.4595, lon: 77.0266, tz: "Asia/Kolkata", offset: 330 },
    { name: "Noida", state: "Uttar Pradesh", country: "India", lat: 28.5355, lon: 77.3910, tz: "Asia/Kolkata", offset: 330 },
    { name: "Lucknow", state: "Uttar Pradesh", country: "India", lat: 26.8467, lon: 80.9462, tz: "Asia/Kolkata", offset: 330 },
    { name: "Varanasi", state: "Uttar Pradesh", country: "India", lat: 25.3176, lon: 82.9739, tz: "Asia/Kolkata", offset: 330 },
    { name: "Jaipur", state: "Rajasthan", country: "India", lat: 26.9124, lon: 75.7873, tz: "Asia/Kolkata", offset: 330 },
    { name: "Udaipur", state: "Rajasthan", country: "India", lat: 24.5854, lon: 73.7125, tz: "Asia/Kolkata", offset: 330 },
    { name: "Chandigarh", state: "Chandigarh", country: "India", lat: 30.7333, lon: 76.7794, tz: "Asia/Kolkata", offset: 330 },
    { name: "Amritsar", state: "Punjab", country: "India", lat: 31.6340, lon: 74.8723, tz: "Asia/Kolkata", offset: 330 },
    { name: "Indore", state: "Madhya Pradesh", country: "India", lat: 22.7196, lon: 75.8577, tz: "Asia/Kolkata", offset: 330 },
    { name: "Bhopal", state: "Madhya Pradesh", country: "India", lat: 23.2599, lon: 77.4126, tz: "Asia/Kolkata", offset: 330 },
    { name: "Kolkata", state: "West Bengal", country: "India", lat: 22.5726, lon: 88.3639, tz: "Asia/Kolkata", offset: 330 },
    { name: "Bhubaneswar", state: "Odisha", country: "India", lat: 20.2961, lon: 85.8245, tz: "Asia/Kolkata", offset: 330 },
    { name: "Patna", state: "Bihar", country: "India", lat: 25.5941, lon: 85.1376, tz: "Asia/Kolkata", offset: 330 },
    { name: "Ranchi", state: "Jharkhand", country: "India", lat: 23.3441, lon: 85.3096, tz: "Asia/Kolkata", offset: 330 },
    { name: "Raipur", state: "Chhattisgarh", country: "India", lat: 21.2514, lon: 81.6296, tz: "Asia/Kolkata", offset: 330 },
    { name: "Guwahati", state: "Assam", country: "India", lat: 26.1445, lon: 91.7362, tz: "Asia/Kolkata", offset: 330 },
    { name: "Panaji", state: "Goa", country: "India", lat: 15.4909, lon: 73.8278, tz: "Asia/Kolkata", offset: 330 },
    { name: "Dehradun", state: "Uttarakhand", country: "India", lat: 30.3165, lon: 78.0322, tz: "Asia/Kolkata", offset: 330 },
    { name: "Shimla", state: "Himachal Pradesh", country: "India", lat: 31.1048, lon: 77.1734, tz: "Asia/Kolkata", offset: 330 },
    { name: "Srinagar", state: "Jammu and Kashmir", country: "India", lat: 34.0837, lon: 74.7973, tz: "Asia/Kolkata", offset: 330 },

    // --- WORLDWIDE: ASIA-PACIFIC & MIDDLE EAST ---
    { name: "Singapore", state: "Central Region", country: "Singapore", lat: 1.3521, lon: 103.8198, tz: "Asia/Singapore", offset: 480 },
    { name: "Kuala Lumpur", state: "Federal Territory", country: "Malaysia", lat: 3.1390, lon: 101.6869, tz: "Asia/Kuala_Lumpur", offset: 480 },
    { name: "Penang (George Town)", state: "Penang", country: "Malaysia", lat: 5.4164, lon: 100.3327, tz: "Asia/Kuala_Lumpur", offset: 480 },
    { name: "Colombo", state: "Western Province", country: "Sri Lanka", lat: 6.9271, lon: 79.8612, tz: "Asia/Colombo", offset: 330 },
    { name: "Jaffna", state: "Northern Province", country: "Sri Lanka", lat: 9.6615, lon: 80.0255, tz: "Asia/Colombo", offset: 330 },
    { name: "Dubai", state: "Dubai", country: "United Arab Emirates", lat: 25.2048, lon: 55.2708, tz: "Asia/Dubai", offset: 240 },
    { name: "Abu Dhabi", state: "Abu Dhabi", country: "United Arab Emirates", lat: 24.4539, lon: 54.3773, tz: "Asia/Dubai", offset: 240 },
    { name: "Sharjah", state: "Sharjah", country: "United Arab Emirates", lat: 25.3463, lon: 55.4209, tz: "Asia/Dubai", offset: 240 },
    { name: "Riyadh", state: "Riyadh", country: "Saudi Arabia", lat: 24.7136, lon: 46.6753, tz: "Asia/Riyadh", offset: 180 },
    { name: "Jeddah", state: "Makkah", country: "Saudi Arabia", lat: 21.4858, lon: 39.1925, tz: "Asia/Riyadh", offset: 180 },
    { name: "Doha", state: "Doha", country: "Qatar", lat: 25.2854, lon: 51.5310, tz: "Asia/Qatar", offset: 180 },
    { name: "Muscat", state: "Muscat", country: "Oman", lat: 23.5880, lon: 58.3829, tz: "Asia/Muscat", offset: 240 },
    { name: "Manama", state: "Capital", country: "Bahrain", lat: 26.2285, lon: 50.5860, tz: "Asia/Bahrain", offset: 180 },
    { name: "Kuwait City", state: "Al Asimah", country: "Kuwait", lat: 29.3759, lon: 47.9774, tz: "Asia/Kuwait", offset: 180 },
    { name: "Tokyo", state: "Tokyo", country: "Japan", lat: 35.6762, lon: 139.6503, tz: "Asia/Tokyo", offset: 540 },
    { name: "Osaka", state: "Osaka", country: "Japan", lat: 34.6937, lon: 135.5023, tz: "Asia/Tokyo", offset: 540 },
    { name: "Seoul", state: "Seoul", country: "South Korea", lat: 37.5665, lon: 126.9780, tz: "Asia/Seoul", offset: 540 },
    { name: "Bangkok", state: "Bangkok", country: "Thailand", lat: 13.7563, lon: 100.5018, tz: "Asia/Bangkok", offset: 420 },
    { name: "Jakarta", state: "Jakarta", country: "Indonesia", lat: -6.2088, lon: 106.8456, tz: "Asia/Jakarta", offset: 420 },
    { name: "Sydney", state: "New South Wales", country: "Australia", lat: -33.8688, lon: 151.2093, tz: "Australia/Sydney", offset: 600 },
    { name: "Melbourne", state: "Victoria", country: "Australia", lat: -37.8136, lon: 144.9631, tz: "Australia/Melbourne", offset: 600 },
    { name: "Brisbane", state: "Queensland", country: "Australia", lat: -27.4705, lon: 153.0260, tz: "Australia/Brisbane", offset: 600 },
    { name: "Perth", state: "Western Australia", country: "Australia", lat: -31.9505, lon: 115.8605, tz: "Australia/Perth", offset: 480 },
    { name: "Auckland", state: "Auckland", country: "New Zealand", lat: -36.8485, lon: 174.7633, tz: "Pacific/Auckland", offset: 720 },

    // --- WORLDWIDE: EUROPE ---
    { name: "London", state: "England", country: "United Kingdom", lat: 51.5072, lon: -0.1276, tz: "Europe/London", offset: 0 },
    { name: "Manchester", state: "England", country: "United Kingdom", lat: 53.4808, lon: -2.2426, tz: "Europe/London", offset: 0 },
    { name: "Birmingham", state: "England", country: "United Kingdom", lat: 52.4862, lon: -1.8904, tz: "Europe/London", offset: 0 },
    { name: "Edinburgh", state: "Scotland", country: "United Kingdom", lat: 55.9533, lon: -3.1883, tz: "Europe/London", offset: 0 },
    { name: "Berlin", state: "Berlin", country: "Germany", lat: 52.5200, lon: 13.4050, tz: "Europe/Berlin", offset: 60 },
    { name: "Munich", state: "Bavaria", country: "Germany", lat: 48.1351, lon: 11.5820, tz: "Europe/Berlin", offset: 60 },
    { name: "Frankfurt", state: "Hesse", country: "Germany", lat: 50.1109, lon: 8.6821, tz: "Europe/Berlin", offset: 60 },
    { name: "Paris", state: "Île-de-France", country: "France", lat: 48.8566, lon: 2.3522, tz: "Europe/Paris", offset: 60 },
    { name: "Lyon", state: "Auvergne-Rhône-Alpes", country: "France", lat: 45.7640, lon: 4.8357, tz: "Europe/Paris", offset: 60 },
    { name: "Rome", state: "Lazio", country: "Italy", lat: 41.9028, lon: 12.4964, tz: "Europe/Rome", offset: 60 },
    { name: "Milan", state: "Lombardy", country: "Italy", lat: 45.4642, lon: 9.1900, tz: "Europe/Rome", offset: 60 },
    { name: "Madrid", state: "Madrid", country: "Spain", lat: 40.4168, lon: -3.7038, tz: "Europe/Madrid", offset: 60 },
    { name: "Barcelona", state: "Catalonia", country: "Spain", lat: 41.3874, lon: 2.1686, tz: "Europe/Madrid", offset: 60 },
    { name: "Amsterdam", state: "North Holland", country: "Netherlands", lat: 52.3676, lon: 4.9041, tz: "Europe/Amsterdam", offset: 60 },
    { name: "Rotterdam", state: "South Holland", country: "Netherlands", lat: 51.9244, lon: 4.4777, tz: "Europe/Amsterdam", offset: 60 },
    { name: "Zurich", state: "Zurich", country: "Switzerland", lat: 47.3769, lon: 8.5417, tz: "Europe/Zurich", offset: 60 },
    { name: "Dublin", state: "Leinster", country: "Ireland", lat: 53.3498, lon: -6.2603, tz: "Europe/Dublin", offset: 0 },
    { name: "Moscow", state: "Moscow", country: "Russia", lat: 55.7558, lon: 37.6173, tz: "Europe/Moscow", offset: 180 },
    { name: "Saint Petersburg", state: "Saint Petersburg", country: "Russia", lat: 59.9311, lon: 30.3609, tz: "Europe/Moscow", offset: 180 },

    // --- WORLDWIDE: AMERICAS & AFRICA ---
    { name: "New York", state: "New York", country: "United States", lat: 40.7128, lon: -74.0060, tz: "America/New_York", offset: -300 },
    { name: "Los Angeles", state: "California", country: "United States", lat: 34.0522, lon: -118.2437, tz: "America/Los_Angeles", offset: -480 },
    { name: "San Francisco", state: "California", country: "United States", lat: 37.7749, lon: -122.4194, tz: "America/Los_Angeles", offset: -480 },
    { name: "San Jose", state: "California", country: "United States", lat: 37.3382, lon: -121.8863, tz: "America/Los_Angeles", offset: -480 },
    { name: "Chicago", state: "Illinois", country: "United States", lat: 41.8781, lon: -87.6298, tz: "America/Chicago", offset: -360 },
    { name: "Dallas", state: "Texas", country: "United States", lat: 32.7767, lon: -96.7970, tz: "America/Chicago", offset: -360 },
    { name: "Houston", state: "Texas", country: "United States", lat: 29.7604, lon: -95.3698, tz: "America/Chicago", offset: -360 },
    { name: "Austin", state: "Texas", country: "United States", lat: 30.2672, lon: -97.7431, tz: "America/Chicago", offset: -360 },
    { name: "Seattle", state: "Washington", country: "United States", lat: 47.6062, lon: -122.3321, tz: "America/Los_Angeles", offset: -480 },
    { name: "Atlanta", state: "Georgia", country: "United States", lat: 33.7490, lon: -84.3880, tz: "America/New_York", offset: -300 },
    { name: "Boston", state: "Massachusetts", country: "United States", lat: 42.3601, lon: -71.0589, tz: "America/New_York", offset: -300 },
    { name: "Toronto", state: "Ontario", country: "Canada", lat: 43.6532, lon: -79.3832, tz: "America/Toronto", offset: -300 },
    { name: "Ottawa", state: "Ontario", country: "Canada", lat: 45.4215, lon: -75.6972, tz: "America/Toronto", offset: -300 },
    { name: "Vancouver", state: "British Columbia", country: "Canada", lat: 49.2827, lon: -123.1207, tz: "America/Vancouver", offset: -480 },
    { name: "Montreal", state: "Quebec", country: "Canada", lat: 45.5017, lon: -73.5673, tz: "America/Toronto", offset: -300 },
    { name: "Calgary", state: "Alberta", country: "Canada", lat: 51.0447, lon: -114.0719, tz: "America/Edmonton", offset: -420 },
    { name: "Mexico City", state: "CDMX", country: "Mexico", lat: 19.4326, lon: -99.1332, tz: "America/Mexico_City", offset: -360 },
    { name: "Guadalajara", state: "Jalisco", country: "Mexico", lat: 20.6597, lon: -103.3496, tz: "America/Mexico_City", offset: -360 },
    { name: "São Paulo", state: "São Paulo", country: "Brazil", lat: -23.5505, lon: -46.6333, tz: "America/Sao_Paulo", offset: -180 },
    { name: "Rio de Janeiro", state: "Rio de Janeiro", country: "Brazil", lat: -22.9068, lon: -43.1729, tz: "America/Sao_Paulo", offset: -180 },
    { name: "Johannesburg", state: "Gauteng", country: "South Africa", lat: -26.2041, lon: 28.0473, tz: "Africa/Johannesburg", offset: 120 },
    { name: "Cape Town", state: "Western Cape", country: "South Africa", lat: -33.9249, lon: 18.4241, tz: "Africa/Johannesburg", offset: 120 },
    { name: "Durban", state: "KwaZulu-Natal", country: "South Africa", lat: -29.8587, lon: 31.0218, tz: "Africa/Johannesburg", offset: 120 },
    { name: "Nairobi", state: "Nairobi", country: "Kenya", lat: -1.2921, lon: 36.8219, tz: "Africa/Nairobi", offset: 180 },
    { name: "Cairo", state: "Cairo", country: "Egypt", lat: 30.0444, lon: 31.2357, tz: "Africa/Cairo", offset: 120 }
  ];

  // Country-level default IANA timezone lookup for worldwide Nominatim results
  const COUNTRY_TZ = {
    in: { tz: "Asia/Kolkata", offset: 330 },
    sg: { tz: "Asia/Singapore", offset: 480 },
    my: { tz: "Asia/Kuala_Lumpur", offset: 480 },
    lk: { tz: "Asia/Colombo", offset: 330 },
    ae: { tz: "Asia/Dubai", offset: 240 },
    sa: { tz: "Asia/Riyadh", offset: 180 },
    qa: { tz: "Asia/Qatar", offset: 180 },
    om: { tz: "Asia/Muscat", offset: 240 },
    kw: { tz: "Asia/Kuwait", offset: 180 },
    bh: { tz: "Asia/Bahrain", offset: 180 },
    gb: { tz: "Europe/London", offset: 0 },
    ie: { tz: "Europe/Dublin", offset: 0 },
    de: { tz: "Europe/Berlin", offset: 60 },
    fr: { tz: "Europe/Paris", offset: 60 },
    it: { tz: "Europe/Rome", offset: 60 },
    es: { tz: "Europe/Madrid", offset: 60 },
    nl: { tz: "Europe/Amsterdam", offset: 60 },
    ch: { tz: "Europe/Zurich", offset: 60 },
    ru: { tz: "Europe/Moscow", offset: 180 },
    jp: { tz: "Asia/Tokyo", offset: 540 },
    kr: { tz: "Asia/Seoul", offset: 540 },
    th: { tz: "Asia/Bangkok", offset: 420 },
    id: { tz: "Asia/Jakarta", offset: 420 },
    au: { tz: "Australia/Sydney", offset: 600 },
    nz: { tz: "Pacific/Auckland", offset: 720 },
    za: { tz: "Africa/Johannesburg", offset: 120 },
    ke: { tz: "Africa/Nairobi", offset: 180 },
    eg: { tz: "Africa/Cairo", offset: 120 },
    br: { tz: "America/Sao_Paulo", offset: -180 },
    mx: { tz: "America/Mexico_City", offset: -360 }
  };

  function getCountries(query) {
    const q = (query || "").trim().toLowerCase();
    const unique = [...new Set(CITIES.map((c) => c.country))].sort();
    return q ? unique.filter((c) => c.toLowerCase().includes(q)) : unique;
  }

  function getStates(country, query) {
    const cFilter = (country || "").trim().toLowerCase();
    const q = (query || "").trim().toLowerCase();
    const list = cFilter
      ? CITIES.filter((c) => c.country.toLowerCase().includes(cFilter))
      : CITIES;
    const unique = [...new Set(list.map((c) => c.state))].sort();
    return q ? unique.filter((s) => s.toLowerCase().includes(q)) : unique;
  }

  function getDistricts(country, state, query) {
    const cFilter = (country || "").trim().toLowerCase();
    const sFilter = (state || "").trim().toLowerCase();
    const q = (query || "").trim().toLowerCase();
    return CITIES.filter((c) => {
      const mc = !cFilter || c.country.toLowerCase().includes(cFilter);
      const ms = !sFilter || c.state.toLowerCase().includes(sFilter);
      const mq = !q || c.name.toLowerCase().includes(q);
      return mc && ms && mq;
    }).slice(0, 12);
  }

  function parseLocalDateParts(dateStr) {
    const s = String(dateStr || "").trim();
    if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(s)) {
      const [y, m, d] = s.split("-").map(Number);
      return { y, m, d };
    }
    if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(s)) {
      // Strictly mm/dd/yyyy (never swap month and day when day <= 12)
      const [m, d, y] = s.split("/").map(Number);
      return { y, m, d };
    }
    return null;
  }

  function parseLocalTimeParts(timeStr) {
    const s = String(timeStr || "12:00").trim().toUpperCase();
    const ampm = s.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/);
    if (ampm) {
      let hh = parseInt(ampm[1], 10);
      const mm = parseInt(ampm[2], 10);
      if (ampm[3] === "AM" && hh === 12) hh = 0;
      else if (ampm[3] === "PM" && hh !== 12) hh += 12;
      return { hh, mm };
    }
    const [hh, mm] = s.split(":").map(Number);
    return { hh: Number.isFinite(hh) ? hh : 12, mm: Number.isFinite(mm) ? mm : 0 };
  }

  /**
   * Compute exact UTC offset in minutes for an IANA timezone at a local date/time.
   */
  function getTimezoneOffsetMinutes(ianaTz, dateStr, timeStr, fallbackOffset) {
    if (!ianaTz || typeof Intl === "undefined" || !Intl.DateTimeFormat) {
      return fallbackOffset ?? 330;
    }
    try {
      const dp = parseLocalDateParts(dateStr);
      if (!dp) return fallbackOffset ?? 330;
      const tp = parseLocalTimeParts(timeStr);
      const roughUtc = new Date(Date.UTC(dp.y, dp.m - 1, dp.d, tp.hh, tp.mm, 0));
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: ianaTz,
        timeZoneName: "shortOffset",
        year: "numeric"
      }).formatToParts(roughUtc);
      const tzPart = parts.find((p) => p.type === "timeZoneName")?.value || "";
      const match = tzPart.match(/GMT([+-])(\d{1,2})(?::?(\d{2}))?/);
      if (match) {
        const sign = match[1] === "-" ? -1 : 1;
        return sign * (parseInt(match[2], 10) * 60 + parseInt(match[3] || "0", 10));
      }
      if (tzPart === "GMT" || tzPart === "UTC") return 0;
    } catch (_) {}
    return fallbackOffset ?? 330;
  }

  function formatOffsetLabel(offsetMinutes) {
    const sign = offsetMinutes >= 0 ? "+" : "-";
    const abs = Math.abs(offsetMinutes);
    const hh = String(Math.floor(abs / 60)).padStart(2, "0");
    const mm = String(abs % 60).padStart(2, "0");
    return `UTC${sign}${hh}:${mm}`;
  }

  function guessTimezoneForCoords(countryCode, lon) {
    const cc = (countryCode || "").toLowerCase();
    if (COUNTRY_TZ[cc]) return COUNTRY_TZ[cc];
    // Approximate US / Canada bands by longitude if country is US or CA
    if (cc === "us" || cc === "ca") {
      if (lon < -114) return { tz: "America/Los_Angeles", offset: -480 };
      if (lon < -102) return { tz: "America/Denver", offset: -420 };
      if (lon < -86) return { tz: "America/Chicago", offset: -360 };
      return { tz: "America/New_York", offset: -300 };
    }
    return { tz: null, offset: Math.round((lon / 15) * 2) * 30 };
  }

  async function searchRemoteWorldwide(country, state, district) {
    const parts = [district, state, country].map((s) => (s || "").trim()).filter(Boolean);
    if (!parts.length) return [];
    const q = parts.join(", ");
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=6&q=${encodeURIComponent(q)}`
      );
      if (!res.ok) return [];
      const items = await res.json();
      return items.map((it) => {
        const lat = parseFloat(it.lat);
        const lon = parseFloat(it.lon);
        const addr = it.address || {};
        const cityName =
          addr.city || addr.town || addr.village || addr.state_district || addr.county || it.display_name.split(",")[0];
        const st = addr.state || addr.region || state || "";
        const co = addr.country || country || "";
        const tzInfo = guessTimezoneForCoords(addr.country_code, lon);
        return {
          name: cityName,
          state: st,
          country: co,
          lat,
          lon,
          tz: tzInfo.tz,
          offset: tzInfo.offset
        };
      });
    } catch (_) {
      return [];
    }
  }

  window.VEDIC_CITIES = {
    list: CITIES,
    getCountries,
    getStates,
    getDistricts,
    searchRemoteWorldwide,
    getTimezoneOffsetMinutes,
    formatOffsetLabel
  };
})();
