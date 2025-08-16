// src/components/WeatherMap.js

import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// --- Your API Key from OpenWeatherMap ---
const OWM_API_KEY = import.meta.env.VITE_OPENWEATHERMAP_API_KEY;

// --- Fix for default marker icon issue with webpack ---
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

// --- Component to dynamically change the map's view when coordinates change ---
const ChangeView = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
};

// --- Weather layers available from OpenWeatherMap ---
const weatherLayers = {
  temperature: `https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${OWM_API_KEY}`,
  precipitation: `https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${OWM_API_KEY}`,
  wind: `https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=${OWM_API_KEY}`,
  clouds: `https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${OWM_API_KEY}`,
};

const WeatherMap = ({ coordinates }) => {
  const [activeLayer, setActiveLayer] = useState('temperature');

  if (!coordinates) {
    return (
      <div className="mt-8 h-96 flex items-center justify-center bg-gray-800 rounded-lg shadow-lg">
        <p className="text-white text-lg">Loading map data...</p>
      </div>
    );
  }

  const position = [coordinates.lat, coordinates.lon];

  // --- Base map theme - Dark themes often make data visualization layers pop ---
  const darkMatterUrl = "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";
  const darkMatterAttribution = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors © <a href="https://carto.com/attributions">CARTO</a>';

  return (
    <div className="mt-8 rounded-2xl shadow-2xl overflow-hidden relative">
      <div className="h-96 w-full">
        <MapContainer center={position} zoom={10} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
          <ChangeView center={position} zoom={10} />
          
          {/* --- Base Map Layer (Using a dark theme) --- */}
          <TileLayer
            url={darkMatterUrl}
            attribution={darkMatterAttribution}
          />

          {/* --- Weather Overlay Layer --- */}
          {activeLayer && (
            <TileLayer
              key={activeLayer} // Important for React to re-render on change
              url={weatherLayers[activeLayer]}
              attribution='© <a href="https://openweathermap.org/">OpenWeatherMap</a>'
              opacity={0.7}
            />
          )}
          
          <Marker position={position}>
            <Popup>Current location</Popup>
          </Marker>
        </MapContainer>
      </div>
      
      {/* --- Controls Panel with Glassmorphism Effect --- */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-auto mt-3">
        <div className="bg-white/20 backdrop-blur-md p-2 flex justify-center space-x-2 rounded-full shadow-lg">
          {Object.keys(weatherLayers).map(layer => (
            <button
              key={layer}
              onClick={() => setActiveLayer(layer)}
              className={`
                px-4 py-2 text-sm font-semibold rounded-full capitalize transition-all duration-300 ease-in-out
                ${activeLayer === layer 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-white/30 text-gray-800 hover:bg-white/50'
                }
              `}
            >
              {layer}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherMap;