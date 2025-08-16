// server/index.js - FINAL CORRECTED VERSION

const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const axios = require('axios');
const cors = require('cors');
const connectDB = require('./config/db');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/auth', require('./routes/auth'));
app.use('/api/locations', require('./routes/locations'));

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

wss.on('connection', ws => {
  console.log('--- Client connected to WebSocket ---');

  ws.on('message', async message => {
    let requestData;
    try {
        requestData = JSON.parse(message);
        console.log('Received location request for:', requestData.payload);
    } catch (error) {
        console.error('ERROR: Failed to parse incoming JSON message.', message.toString());
        return;
    }

    if (requestData.type === 'location' && requestData.payload) {
        const { city, lat, lon } = requestData.payload;
        
        let weatherUrl, forecastUrl;

        if (city) {
            weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`;
            forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`;
        } else if (lat && lon) {
            weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${process.env.WEATHER_API_KEY}&units=metric`;
            forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${process.env.WEATHER_API_KEY}&units=metric`;
        } else {
            console.log('Invalid location payload. Ignoring.');
            return;
        }

        console.log('Fetching data from OpenWeatherMap...');
        try {
            const [weatherResponse, forecastResponse] = await Promise.all([
                axios.get(weatherUrl),
                axios.get(forecastUrl)
            ]);
            
            const combinedData = {
                weather: weatherResponse.data,
                forecast: forecastResponse.data,
            };

            if (ws.readyState === WebSocket.OPEN) {
                console.log('Successfully fetched data. Sending to client.');
                ws.send(JSON.stringify(combinedData));
            }
        } catch (error) { // <--- THIS WAS THE SYNTAX ERROR (had a period instead of parenthesis)
            console.error('!!!!!! ERROR FETCHING WEATHER DATA !!!!!!!');
            if (error.response) {
                console.error('Status:', error.response.status);
                console.error('Data:', error.response.data);
            } else {
                console.error('Error:', error.message);
            }
            
            if (ws.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify({ error: "Could not fetch weather data from the external API." }));
            }
        }
    }
  });

  ws.on('close', () => console.log('--- Client disconnected ---'));
  ws.on('error', (error) => console.error('--- WebSocket error event ---', error));
});

server.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));