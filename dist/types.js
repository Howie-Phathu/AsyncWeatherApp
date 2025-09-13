"use strict";
// Shared types and interfaces for the Async Weather & News Dashboard
Object.defineProperty(exports, "__esModule", { value: true });
exports.displayDashboardData = exports.formatTimestamp = exports.API_CONFIG = void 0;
// API Configuration
exports.API_CONFIG = {
    WEATHER_API: 'https://api.open-meteo.com/v1/forecast',
    NEWS_API: 'https://dummyjson.com/posts',
    GEOCODING_API: 'https://geocoding-api.open-meteo.com/v1/search',
    DEFAULT_LOCATION: 'New York'
};
// Utility function to format timestamps
const formatTimestamp = () => {
    return new Date().toLocaleString();
};
exports.formatTimestamp = formatTimestamp;
// Utility function to display data in a readable format
const displayDashboardData = (data) => {
    console.log('\n🌤️  ASYNC WEATHER & NEWS DASHBOARD 🌤️');
    console.log('='.repeat(50));
    console.log(`📅 Last Updated: ${data.timestamp}`);
    console.log('\n🌡️  WEATHER INFORMATION');
    console.log('-'.repeat(30));
    console.log(`📍 Location: ${data.weather.location}`);
    console.log(`🌡️  Temperature: ${data.weather.temperature}°C`);
    console.log(`☁️  Description: ${data.weather.description}`);
    console.log(`💧 Humidity: ${data.weather.humidity}%`);
    console.log(`💨 Wind Speed: ${data.weather.windSpeed} km/h`);
    console.log('\n📰 LATEST NEWS HEADLINES');
    console.log('-'.repeat(30));
    data.news.forEach((article, index) => {
        console.log(`${index + 1}. ${article.title}`);
        console.log(`   By: ${article.author}`);
        console.log(`   Published: ${article.publishedAt}`);
        console.log(`   ${article.content.substring(0, 100)}...`);
        console.log('');
    });
    console.log('='.repeat(50));
};
exports.displayDashboardData = displayDashboardData;
//# sourceMappingURL=types.js.map