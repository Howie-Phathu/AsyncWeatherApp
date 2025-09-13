// Shared types and interfaces for the Async Weather & News Dashboard

export interface WeatherData {
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  location: string;
}

export interface NewsData {
  title: string;
  content: string;
  author: string;
  publishedAt: string;
}

export interface DashboardData {
  weather: WeatherData;
  news: NewsData[];
  timestamp: string;
}

export interface ApiError {
  message: string;
  status?: number;
  url?: string;
}

// API Configuration
export const API_CONFIG = {
  WEATHER_API: 'https://api.open-meteo.com/v1/forecast',
  NEWS_API: 'https://dummyjson.com/posts',
  GEOCODING_API: 'https://geocoding-api.open-meteo.com/v1/search',
  DEFAULT_LOCATION: 'New York'
};

// Utility function to format timestamps
export const formatTimestamp = (): string => {
  return new Date().toLocaleString();
};

// Utility function to display data in a readable format
export const displayDashboardData = (data: DashboardData): void => {
  console.log('\n🌤️  ASYNC WEATHER & NEWS DASHBOARD 🌤️');
  console.log('=' .repeat(50));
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
  console.log('=' .repeat(50));
};
