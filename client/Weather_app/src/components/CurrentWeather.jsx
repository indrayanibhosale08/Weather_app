import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import locationService from '../services/locationService';

// Icons for a professional and visually clear UI
import { WiHumidity, WiStrongWind } from 'react-icons/wi';
import { FaStar } from 'react-icons/fa';

const CurrentWeather = ({ weatherData }) => {
  // Access the authentication token to check if a user is logged in
  const { token } = useContext(AuthContext);

  // If there's no weather data yet, don't render anything
  if (!weatherData) {
    return null;
  }

  // Extract data for cleaner access in the JSX
  const { name, main, weather, wind } = weatherData;
  const temperature = Math.round(main.temp);
  const weatherDescription = weather[0].description;
  // Using the @4x icon size for better resolution on all screens
  const weatherIcon = `https://openweathermap.org/img/wn/${weather[0].icon}@4x.png`;

  /**
   * Handles saving the current location to the user's dashboard.
   */
  const handleSaveLocation = async () => {
    // 1. Prevent saving if the user is not logged in
    if (!token) {
      alert("Please log in to save locations.");
      return;
    }
    try {
      // 2. Call the location service to make the API request to the backend
      const response = await locationService.save(name, token);
      alert(response.data.message || `${name} has been saved!`);
    } catch (error) {
      // 3. Handle errors, such as the location already being in the user's list
      const errorMessage = error.response?.data?.message || "Could not save location. It may already be in your list.";
      alert(errorMessage);
    }
  };

  return (
    // Main container with a gradient, glassmorphism, and rounded corners
    <div className="bg-gradient-to-br from-blue-400 to-purple-500 bg-opacity-80 backdrop-blur-lg rounded-2xl shadow-2xl p-6 md:p-8 text-white relative overflow-hidden">
      
      {/* City Name and the "Save Location" Button */}
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-4xl md:text-5xl font-bold tracking-wide">{name}</h2>
        
        {/* The "Save" button is only rendered if a user token exists */}
        {token && (
          <button
            onClick={handleSaveLocation}
            className="flex items-center justify-center p-3 bg-white/20 rounded-full transition-all duration-300 ease-in-out hover:bg-yellow-400 hover:text-white transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-yellow-300"
            title={`Save ${name}`}
          >
            <FaStar size={20} />
          </button>
        )}
      </div>

      {/* Main weather display: Large Icon and Temperature */}
      <div className="flex flex-col md:flex-row items-center justify-center md:justify-start -ml-4">
        <img src={weatherIcon} alt={weatherDescription} className="w-40 h-40" />
        <div className="flex items-start">
          <p className="text-7xl md:text-8xl font-extrabold">{temperature}</p>
          <span className="text-4xl font-light mt-2">°C</span>
        </div>
      </div>

      {/* Capitalized weather description */}
      <p className="text-2xl capitalize text-center md:text-left ml-2 mt-2 font-light">{weatherDescription}</p>

      {/* Additional Details Section (Humidity and Wind) with a divider */}
      <div className="mt-8 pt-6 border-t border-white/20 grid grid-cols-2 gap-4 text-center">
        <div className="flex flex-col items-center">
          <WiHumidity size={40} className="text-blue-200" />
          <p className="text-lg font-semibold mt-1">Humidity</p>
          <p className="text-xl font-bold">{main.humidity}%</p>
        </div>
        <div className="flex flex-col items-center">
          <WiStrongWind size={40} className="text-blue-200" />
          <p className="text-lg font-semibold mt-1">Wind Speed</p>
          <p className="text-xl font-bold">{wind.speed} m/s</p>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;