import React, { useState, useEffect, useRef } from 'react';
import SearchBar from '../components/SearchBAr';
import CurrentWeather from '../components/CurrentWeather';
import Forecast from '../components/Forecast';
import WeatherMap from '../components/WeatherMap';
import '../index.css';
// Import an icon for the error state
import { FaExclamationTriangle } from 'react-icons/fa';

// --- A dedicated, attractive loading component ---
const LoadingIndicator = ({ message }) => {
  const isError = message.toLowerCase().includes('could not') || message.toLowerCase().includes('lost');

  return (
    <div className="text-center text-white bg-black/20 backdrop-blur-md p-8 rounded-2xl shadow-lg flex flex-col items-center justify-center min-h-[300px]">
      {isError ? (
        <FaExclamationTriangle size={40} className="text-yellow-300 mb-4" />
      ) : (
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4"></div>
      )}
      <p className="text-xl font-semibold">{message}</p>
    </div>
  );
};


function WeatherPage() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [city, setCity] = useState('');
  const [loadingMessage, setLoadingMessage] = useState('Connecting to real-time weather service...');
  const [showWeather, setShowWeather] = useState(false); // State to control animation

  const ws = useRef(null);

  useEffect(() => {
    // --- WebSocket Connection Logic (unchanged) ---
    ws.current = new WebSocket('ws://localhost:5000');
    ws.current.onopen = () => {
      console.log('Connected to WebSocket server');
      setLoadingMessage('Getting your location...');
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
          const { latitude, longitude } = position.coords;
          ws.current.send(JSON.stringify({ type: 'location', payload: { lat: latitude, lon: longitude } }));
          setLoadingMessage('Fetching weather data...');
        },
        (error) => {
            console.error("Geolocation error:", error);
            setLoadingMessage('Could not get location. Searching for London instead...');
            // Default to a known city on geolocation failure
            ws.current.send(JSON.stringify({ type: 'location', payload: { city: 'London' } }));
        });
      } else {
        setLoadingMessage('Geolocation not supported. Searching for London...');
        ws.current.send(JSON.stringify({ type: 'location', payload: { city: 'London' } }));
      }
    };

    ws.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.weather && data.forecast) {
          setWeatherData(data.weather);
          const dailyForecasts = data.forecast.list.filter(item => item.dt_txt.includes("12:00:00"));
          setForecastData(dailyForecasts);
          setShowWeather(true); // Trigger the animation
        } else {
            setWeatherData(data);
            setShowWeather(true);
        }
      } catch (error) {
        console.error("Error parsing WebSocket message:", error);
        setLoadingMessage('There was an error processing weather data.');
      }
    };

    ws.current.onclose = () => {
      console.log('Disconnected from WebSocket server');
      setShowWeather(false);
      setLoadingMessage('Connection lost. Please refresh the page.');
    };

    ws.current.onerror = (error) => {
      console.error('WebSocket error:', error);
      setShowWeather(false);
      setLoadingMessage('Could not connect to the weather service.');
    };

    return () => {
      if (ws.current) ws.current.close();
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (city && ws.current && ws.current.readyState === WebSocket.OPEN) {
      setShowWeather(false); // Hide old data immediately
      setWeatherData(null);
      setForecastData([]);
      setLoadingMessage(`Searching for ${city}...`);
      ws.current.send(JSON.stringify({ type: 'location', payload: { city } }));
    } else {
      alert("Please enter a city or check the connection status.");
    }
  };

  return (
    // Use a softer, more elegant gradient for the background
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 p-4 font-sans">
      <div className="container mx-auto max-w-5xl">
        <header>
          <SearchBar city={city} setCity={setCity} handleSearch={handleSearch} />
        </header>
        
        {/* Conditional rendering for loading vs. weather data */}
        {!showWeather ? (
          <LoadingIndicator message={loadingMessage} />
        ) : (
          // Animate the weather data container when it appears
          <main className="space-y-8 animate-fade-in-up">
            <CurrentWeather weatherData={weatherData} />
            <Forecast forecastData={forecastData} />
            {weatherData.coord && <WeatherMap coordinates={weatherData.coord} />}
          </main>
        )}
      </div>
    </div>
  );
}

export default WeatherPage;