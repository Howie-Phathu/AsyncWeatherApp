// Callback Version - Demonstrating callback-based asynchronous programming
// This version shows "callback hell" and how callbacks work with the Node.js event loop

import * as https from 'https';
import { WeatherData, NewsData, DashboardData, ApiError, API_CONFIG, formatTimestamp, displayDashboardData } from './types';

// Callback-based HTTP request function
function makeCallbackRequest(url: string, callback: (error: ApiError | null, data?: any) => void): void {
  const request = https.get(url, (response) => {
    let data = '';

    response.on('data', (chunk) => {
      data += chunk;
    });

    response.on('end', () => {
      try {
        const parsedData = JSON.parse(data);
        callback(null, parsedData);
      } catch (error) {
        callback({
          message: `Failed to parse JSON: ${error}`,
          url: url
        });
      }
    });
  });

  request.on('error', (error) => {
    callback({
      message: `Request failed: ${error.message}`,
      url: url
    });
  });

  request.setTimeout(10000, () => {
    request.destroy();
    callback({
      message: 'Request timeout after 10 seconds',
      url: url
    });
  });
}

// Geocoding function to get coordinates from city name using callbacks
function getCoordinatesCallback(cityName: string, callback: (error: ApiError | null, coordinates?: { latitude: number; longitude: number }) => void): void {
  const geocodingUrl = `${API_CONFIG.GEOCODING_API}?name=${encodeURIComponent(cityName)}&count=1&language=en`;
  
  console.log(`🗺️  Getting coordinates for: ${cityName}`);
  
  makeCallbackRequest(geocodingUrl, (error, data) => {
    if (error) {
      callback(error);
      return;
    }

    try {
      if (data.results && data.results.length > 0) {
        const { latitude, longitude } = data.results[0];
        callback(null, { latitude, longitude });
      } else {
        callback({
          message: `Location "${cityName}" not found`,
          url: geocodingUrl
        });
      }
    } catch (error) {
      callback({
        message: `Failed to process geocoding data: ${error}`,
        url: geocodingUrl
      });
    }
  });
}

// Fetch weather data using callbacks
function fetchWeatherCallback(location: string, callback: (error: ApiError | null, weather?: WeatherData) => void): void {
  console.log('🌤️  Fetching weather data...');
  
  // First get coordinates from city name
  getCoordinatesCallback(location, (geoError, coordinates) => {
    if (geoError) {
      callback(geoError);
      return;
    }

    // Now fetch weather using coordinates
    const weatherUrl = `${API_CONFIG.WEATHER_API}?latitude=${coordinates!.latitude}&longitude=${coordinates!.longitude}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m`;
    
    makeCallbackRequest(weatherUrl, (error, data) => {
      if (error) {
        callback(error);
        return;
      }

      try {
        const weather: WeatherData = {
          temperature: data.current_weather.temperature,
          description: data.current_weather.weathercode === 0 ? 'Clear sky' : 'Cloudy',
          humidity: data.hourly.relativehumidity_2m[0],
          windSpeed: data.current_weather.windspeed,
          location: location
        };
        callback(null, weather);
      } catch (error) {
        callback({
          message: `Failed to process weather data: ${error}`,
          url: weatherUrl
        });
      }
    });
  });
}

// Fetch news data using callbacks
function fetchNewsCallback(callback: (error: ApiError | null, news?: NewsData[]) => void): void {
  const newsUrl = `${API_CONFIG.NEWS_API}?limit=5`;
  
  console.log('📰 Fetching news headlines...');
  
  makeCallbackRequest(newsUrl, (error, data) => {
    if (error) {
      callback(error);
      return;
    }

    try {
      const news: NewsData[] = data.posts.map((post: any) => ({
        title: post.title,
        content: post.body,
        author: post.userId.toString(),
        publishedAt: new Date().toLocaleDateString()
      }));
      callback(null, news);
    } catch (error) {
      callback({
        message: `Failed to process news data: ${error}`,
        url: newsUrl
      });
    }
  });
}

// Main callback-based dashboard function - demonstrates "callback hell"
function fetchDashboardDataCallback(callback: (error: ApiError | null, data?: DashboardData) => void): void {
  console.log('\n🔄 CALLBACK VERSION - Starting data fetch...');
  console.log('This demonstrates callback-based asynchronous programming');
  
  // First fetch weather data
  fetchWeatherCallback(API_CONFIG.DEFAULT_LOCATION, (weatherError, weather) => {
    if (weatherError) {
      callback(weatherError);
      return;
    }

    console.log('✅ Weather data fetched successfully');

    // Then fetch news data (nested callback - "callback hell")
    fetchNewsCallback((newsError, news) => {
      if (newsError) {
        callback(newsError);
        return;
      }

      console.log('✅ News data fetched successfully');

      // Finally, combine the data
      const dashboardData: DashboardData = {
        weather: weather!,
        news: news!,
        timestamp: formatTimestamp()
      };

      callback(null, dashboardData);
    });
  });
}

// Sequential callback example (one after another)
function fetchSequentialCallbacks(): void {
  console.log('\n📋 SEQUENTIAL CALLBACKS EXAMPLE');
  console.log('Fetching weather first, then news...');
  
  fetchWeatherCallback(API_CONFIG.DEFAULT_LOCATION, (weatherError, weather) => {
    if (weatherError) {
      console.error('❌ Weather fetch failed:', weatherError.message);
      return;
    }

    console.log('✅ Weather fetched, now fetching news...');
    
    fetchNewsCallback((newsError, news) => {
      if (newsError) {
        console.error('❌ News fetch failed:', newsError.message);
        return;
      }

      console.log('✅ Both weather and news fetched successfully!');
      
      const dashboardData: DashboardData = {
        weather: weather!,
        news: news!,
        timestamp: formatTimestamp()
      };

      displayDashboardData(dashboardData);
    });
  });
}

// Main execution function
function runCallbackVersion(): void {
  console.log('🚀 CALLBACK VERSION - Async Weather & News Dashboard');
  console.log('This version uses traditional Node.js callbacks');
  
  // Run the main dashboard fetch
  fetchDashboardDataCallback((error, data) => {
    if (error) {
      console.error('❌ Dashboard fetch failed:', error.message);
      console.error('URL:', error.url);
      return;
    }

    console.log('✅ Dashboard data fetched successfully!');
    displayDashboardData(data!);
    
    // Demonstrate sequential callbacks
    setTimeout(() => {
      fetchSequentialCallbacks();
    }, 2000);
  });
}

// Export for use in other files
export {
  fetchWeatherCallback,
  fetchNewsCallback,
  fetchDashboardDataCallback,
  runCallbackVersion
};

// Run if this file is executed directly
if (require.main === module) {
  runCallbackVersion();
}
