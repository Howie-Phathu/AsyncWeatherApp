// Async/Await Version - Demonstrating modern asynchronous programming
// This version shows async/await with try/catch error handling

import * as https from 'https';
import { WeatherData, NewsData, DashboardData, ApiError, API_CONFIG, formatTimestamp, displayDashboardData } from './types';

// Promise-based HTTP request function (reused from promise version)
function makePromiseRequest(url: string): Promise<any> {
  return new Promise((resolve, reject) => {
    const request = https.get(url, (response) => {
      let data = '';

      response.on('data', (chunk) => {
        data += chunk;
      });

      response.on('end', () => {
        try {
          const parsedData = JSON.parse(data);
          resolve(parsedData);
        } catch (error) {
          reject({
            message: `Failed to parse JSON: ${error}`,
            url: url
          });
        }
      });
    });

    request.on('error', (error) => {
      reject({
        message: `Request failed: ${error.message}`,
        url: url
      });
    });

    request.setTimeout(10000, () => {
      request.destroy();
      reject({
        message: 'Request timeout after 10 seconds',
        url: url
      });
    });
  });
}

// Geocoding function to get coordinates from city name using async/await
async function getCoordinatesAsync(cityName: string): Promise<{ latitude: number; longitude: number }> {
  const geocodingUrl = `${API_CONFIG.GEOCODING_API}?name=${encodeURIComponent(cityName)}&count=1&language=en`;
  
  console.log(`🗺️  Getting coordinates for: ${cityName}`);
  
  try {
    const data = await makePromiseRequest(geocodingUrl);
    
    if (data.results && data.results.length > 0) {
      const { latitude, longitude } = data.results[0];
      return { latitude, longitude };
    } else {
      throw {
        message: `Location "${cityName}" not found`,
        url: geocodingUrl
      };
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    throw {
      message: `Failed to process geocoding data: ${errorMessage}`,
      url: geocodingUrl
    };
  }
}

// Fetch weather data using async/await
async function fetchWeatherAsync(location: string): Promise<WeatherData> {
  console.log('🌤️  Fetching weather data...');
  
  try {
    // First get coordinates from city name
    const coordinates = await getCoordinatesAsync(location);
    
    // Now fetch weather using coordinates
    const weatherUrl = `${API_CONFIG.WEATHER_API}?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m`;
    
    const data = await makePromiseRequest(weatherUrl);
    
    const weather: WeatherData = {
      temperature: data.current_weather.temperature,
      description: data.current_weather.weathercode === 0 ? 'Clear sky' : 'Cloudy',
      humidity: data.hourly.relativehumidity_2m[0],
      windSpeed: data.current_weather.windspeed,
      location: location
    };
    
    return weather;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    const errorObj = error as any;
    throw {
      message: `Failed to process weather data: ${errorMessage}`,
      url: errorObj.url || 'Unknown URL'
    };
  }
}

// Fetch news data using async/await
async function fetchNewsAsync(): Promise<NewsData[]> {
  const newsUrl = `${API_CONFIG.NEWS_API}?limit=5`;
  
  console.log('📰 Fetching news headlines...');
  
  try {
    const data = await makePromiseRequest(newsUrl);
    
    const news: NewsData[] = data.posts.map((post: any) => ({
      title: post.title,
      content: post.body,
      author: post.userId.toString(),
      publishedAt: new Date().toLocaleDateString()
    }));
    
    return news;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    throw {
      message: `Failed to process news data: ${errorMessage}`,
      url: newsUrl
    };
  }
}

// Sequential async/await example
async function fetchSequentialAsync(): Promise<DashboardData> {
  console.log('\n📋 SEQUENTIAL ASYNC/AWAIT EXAMPLE');
  console.log('Fetching weather first, then news...');
  
  try {
    const weather = await fetchWeatherAsync(API_CONFIG.DEFAULT_LOCATION);
    console.log('✅ Weather fetched, now fetching news...');
    
    const news = await fetchNewsAsync();
    console.log('✅ Both weather and news fetched successfully!');
    
    const dashboardData: DashboardData = {
      weather: weather,
      news: news,
      timestamp: formatTimestamp()
    };
    
    return dashboardData;
  } catch (error) {
    throw error;
  }
}

// Parallel async/await example using Promise.all()
async function fetchParallelAsync(): Promise<DashboardData> {
  console.log('\n⚡ PARALLEL ASYNC/AWAIT EXAMPLE (Promise.all)');
  console.log('Fetching weather and news simultaneously...');
  
  try {
    const [weather, news] = await Promise.all([
      fetchWeatherAsync(API_CONFIG.DEFAULT_LOCATION),
      fetchNewsAsync()
    ]);
    
    console.log('✅ Both weather and news fetched simultaneously!');
    
    const dashboardData: DashboardData = {
      weather: weather,
      news: news,
      timestamp: formatTimestamp()
    };
    
    return dashboardData;
  } catch (error) {
    throw error;
  }
}

// Promise.race() example with async/await
async function fetchRaceAsync(): Promise<{ type: string; data: any; time: number }> {
  console.log('\n🏁 RACE ASYNC/AWAIT EXAMPLE (Promise.race)');
  console.log('Racing weather vs news - which will respond first?');
  
  const startTime = Date.now();
  
  try {
    const weatherPromise = fetchWeatherAsync(API_CONFIG.DEFAULT_LOCATION)
      .then(data => ({ type: 'weather', data, time: Date.now() - startTime }));
    
    const newsPromise = fetchNewsAsync()
      .then(data => ({ type: 'news', data, time: Date.now() - startTime }));
    
    const result = await Promise.race([weatherPromise, newsPromise]);
    console.log(`🏆 ${result.type} won the race! Completed in ${result.time}ms`);
    
    return result;
  } catch (error) {
    throw error;
  }
}

// Advanced async/await with multiple try/catch blocks
async function fetchWithAdvancedErrorHandling(): Promise<void> {
  console.log('\n🛡️  ADVANCED ASYNC/AWAIT ERROR HANDLING');
  
  try {
    // Try to fetch weather with invalid coordinates
    console.log('Attempting to fetch weather with invalid coordinates...');
    const weather = await fetchWeatherAsync('InvalidCityName');
    console.log('Weather data:', weather);
  } catch (weatherError) {
    const error = weatherError as ApiError;
    console.log('❌ Weather fetch failed:', error.message);
    console.log('URL:', error.url);
  }
  
  try {
    // Try to fetch news
    console.log('Attempting to fetch news...');
    const news = await fetchNewsAsync();
    console.log('✅ News fetched successfully:', news.length, 'articles');
  } catch (newsError) {
    const error = newsError as ApiError;
    console.log('❌ News fetch failed:', error.message);
    console.log('URL:', error.url);
  }
  
  console.log('✅ Advanced error handling example completed');
}

// Async/await with timeout handling
async function fetchWithTimeout(): Promise<DashboardData | null> {
  console.log('\n⏰ ASYNC/AWAIT WITH TIMEOUT EXAMPLE');
  
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => {
      reject(new Error('Operation timed out after 5 seconds'));
    }, 5000);
  });
  
  try {
    const dashboardData = await Promise.race([
      fetchParallelAsync(),
      timeoutPromise
    ]);
    
    console.log('✅ Data fetched within timeout!');
    return dashboardData;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    if (errorMessage.includes('timed out')) {
      console.log('⏰ Operation timed out, but this is expected behavior');
      return null;
    } else {
      throw error;
    }
  }
}

// Main async/await dashboard function
async function fetchDashboardDataAsync(): Promise<DashboardData> {
  console.log('\n🔄 ASYNC/AWAIT VERSION - Starting data fetch...');
  console.log('This demonstrates modern async/await asynchronous programming');
  
  return await fetchParallelAsync();
}

// Main execution function with comprehensive error handling
async function runAsyncAwaitVersion(): Promise<void> {
  console.log('🚀 ASYNC/AWAIT VERSION - Async Weather & News Dashboard');
  console.log('This version uses modern async/await with try/catch');
  
  try {
    // Run sequential async/await
    console.log('\n' + '='.repeat(60));
    const sequentialData = await fetchSequentialAsync();
    console.log('\n📊 SEQUENTIAL RESULTS:');
    displayDashboardData(sequentialData);
    
    // Run parallel async/await
    console.log('\n' + '='.repeat(60));
    const parallelData = await fetchParallelAsync();
    console.log('\n📊 PARALLEL RESULTS:');
    displayDashboardData(parallelData);
    
    // Run race async/await
    console.log('\n' + '='.repeat(60));
    const raceResult = await fetchRaceAsync();
    console.log(`\n🏁 RACE RESULT: ${raceResult.type} completed first in ${raceResult.time}ms`);
    
    // Run advanced error handling
    console.log('\n' + '='.repeat(60));
    await fetchWithAdvancedErrorHandling();
    
    // Run timeout example
    console.log('\n' + '='.repeat(60));
    try {
      await fetchWithTimeout();
    } catch (error) {
      console.log('Timeout example completed (as expected)');
    }
    
  } catch (error) {
    const errorObj = error as ApiError;
    console.error('❌ Async/await execution failed:', errorObj.message);
    if (errorObj.url) {
      console.error('URL:', errorObj.url);
    }
  }
}

// Export for use in other files
export {
  fetchWeatherAsync,
  fetchNewsAsync,
  fetchSequentialAsync,
  fetchParallelAsync,
  fetchRaceAsync,
  fetchDashboardDataAsync,
  runAsyncAwaitVersion
};

// Run if this file is executed directly
if (require.main === module) {
  runAsyncAwaitVersion();
}
