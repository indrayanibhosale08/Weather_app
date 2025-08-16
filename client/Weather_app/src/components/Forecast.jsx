import React from 'react';

const Forecast = ({ forecastData }) => {
  if (!forecastData || forecastData.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">5-Day Forecast</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {forecastData.map((day) => {
          const date = new Date(day.dt * 1000);
          const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
          const temperature = Math.round(day.main.temp);
          // The official icon URL structure from OpenWeatherMap
          const icon = `https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`;
          const description = day.weather[0].description;

          return (
            <div
              // Use a unique value from the data like the timestamp for the key
              key={day.dt}
              className="flex flex-col items-center justify-between p-4 bg-white/30 backdrop-blur-md rounded-xl shadow-lg
                         transform hover:scale-105 transition-transform duration-300 ease-in-out
                         border border-white/20"
            >
              <p className="text-lg font-semibold text-gray-700">{dayName}</p>
              <img src={icon} alt={description} className="w-20 h-20" />
              <p className="text-2xl font-bold text-gray-900">{temperature}°C</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Forecast;