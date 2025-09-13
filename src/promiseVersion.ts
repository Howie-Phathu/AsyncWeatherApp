// Promise Version - Demonstrating promise-based asynchronous programming
// This version shows Promise chains, Promise.all(), and Promise.race()

import * as https from 'https';
import { WeatherData, NewsData, DashboardData, ApiError, API_CONFIG, formatTimestamp, displayDashboardData } from './types';

// Promise-based HTTP request function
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

// Geocoding function to get coordinates from city name using Promises
function getCoordinatesPromise(cityName: string): Promise<{ latitude: number; longitude: number }> {
  const geocodingUrl = `${API_CONFIG.GEOCODING_API}?name=${encodeURIComponent(cityName)}&count=1&language=en`;
  
  console.log(`🗺️  Getting coordinates for: ${cityName}`);
  
  return makePromiseRequest(geocodingUrl)
    .then(data => {
      if (data.results && data.results.length > 0) {
        const { latitude, longitude } = data.results[0];
        return { latitude, longitude };
      } else {
        throw {
          message: `Location "${cityName}" not found`,
          url: geocodingUrl
        };
      }
    })
    .catch(error => {
      throw {
        message: `Failed to process geocoding data: ${error.message || error}`,
        url: geocodingUrl
      };
    });
}

// Fetch weather data using Promises
function fetchWeatherPromise(location: string): Promise<WeatherData> {
  console.log('🌤️  Fetching weather data...');
  
  return getCoordinatesPromise(location)
    .then(coordinates => {
      const weatherUrl = `${API_CONFIG.WEATHER_API}?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m`;
      
      return makePromiseRequest(weatherUrl)
        .then(data => {
          const weather: WeatherData = {
            temperature: data.current_weather.temperature,
            description: data.current_weather.weathercode === 0 ? 'Clear sky' : 'Cloudy',
            humidity: data.hourly.relativehumidity_2m[0],
            windSpeed: data.current_weather.windspeed,
            location: location
          };
          return weather;
        });
    })
    .catch(error => {
      throw {
        message: `Failed to process weather data: ${error.message || error}`,
        url: error.url || 'Unknown URL'
      };
    });
}

// Fetch news data using Promises
function fetchNewsPromise(): Promise<NewsData[]> {
  const newsUrl = `${API_CONFIG.NEWS_API}?limit=5`;
  
  console.log('📰 Fetching news headlines...');
  
  return makePromiseRequest(newsUrl)
    .then(data => {
      const news: NewsData[] = data.posts.map((post: any) => ({
        title: post.title,
        content: post.body,
        author: post.userId.toString(),
        publishedAt: new Date().toLocaleDateString()
      }));
      return news;
    })
    .catch(error => {
      throw {
        message: `Failed to process news data: ${error.message || error}`,
        url: newsUrl
      };
    });
}

// Promise chain example - sequential execution
function fetchSequentialPromises(): Promise<DashboardData> {
  console.log('\n📋 SEQUENTIAL PROMISES EXAMPLE');
  console.log('Fetching weather first, then news...');
  
  return fetchWeatherPromise(API_CONFIG.DEFAULT_LOCATION)
    .then(weather => {
      console.log('✅ Weather fetched, now fetching news...');
      return fetchNewsPromise()
        .then(news => {
          console.log('✅ Both weather and news fetched successfully!');
          
          const dashboardData: DashboardData = {
            weather: weather,
            news: news,
            timestamp: formatTimestamp()
          };
          
          return dashboardData;
        });
    });
}

// Promise.all() example - parallel execution
function fetchParallelPromises(): Promise<DashboardData> {
  console.log('\n⚡ PARALLEL PROMISES EXAMPLE (Promise.all)');
  console.log('Fetching weather and news simultaneously...');
  
  const weatherPromise = fetchWeatherPromise(API_CONFIG.DEFAULT_LOCATION);
  const newsPromise = fetchNewsPromise();
  
  return Promise.all([weatherPromise, newsPromise])
    .then(([weather, news]) => {
      console.log('✅ Both weather and news fetched simultaneously!');
      
      const dashboardData: DashboardData = {
        weather: weather,
        news: news,
        timestamp: formatTimestamp()
      };
      
      return dashboardData;
    });
}

// Promise.race() example - get the fastest response
function fetchRacePromises(): Promise<{ type: string; data: any; time: number }> {
  console.log('\n🏁 RACE PROMISES EXAMPLE (Promise.race)');
  console.log('Racing weather vs news - which will respond first?');
  
  const startTime = Date.now();
  
  const weatherPromise = fetchWeatherPromise(API_CONFIG.DEFAULT_LOCATION)
    .then(data => ({ type: 'weather', data, time: Date.now() - startTime }));
  
  const newsPromise = fetchNewsPromise()
    .then(data => ({ type: 'news', data, time: Date.now() - startTime }));
  
  return Promise.race([weatherPromise, newsPromise])
    .then(result => {
      console.log(`🏆 ${result.type} won the race! Completed in ${result.time}ms`);
      return result;
    });
}

// Main Promise-based dashboard function
function fetchDashboardDataPromise(): Promise<DashboardData> {
  console.log('\n🔄 PROMISE VERSION - Starting data fetch...');
  console.log('This demonstrates promise-based asynchronous programming');
  
  return fetchParallelPromises();
}

// Promise error handling example
function fetchWithErrorHandling(): Promise<void> {
  console.log('\n🛡️  PROMISE ERROR HANDLING EXAMPLE');
  
  return fetchWeatherPromise('InvalidCityName') // Invalid location name
    .then(weather => {
      console.log('Weather data:', weather);
    })
    .catch(error => {
      console.log('❌ Caught error:', error.message);
      console.log('URL:', error.url);
    })
    .finally(() => {
      console.log('✅ Error handling example completed');
    });
}

// Main execution function
function runPromiseVersion(): void {
  console.log('🚀 PROMISE VERSION - Async Weather & News Dashboard');
  console.log('This version uses ES6 Promises with chaining');
  
  // Run sequential promises
  fetchSequentialPromises()
    .then(data => {
      console.log('\n📊 SEQUENTIAL RESULTS:');
      displayDashboardData(data);
      
      // Run parallel promises
      return fetchParallelPromises();
    })
    .then(data => {
      console.log('\n📊 PARALLEL RESULTS:');
      displayDashboardData(data);
      
      // Run race promises
      return fetchRacePromises();
    })
    .then(raceResult => {
      console.log(`\n🏁 RACE RESULT: ${raceResult.type} completed first in ${raceResult.time}ms`);
      
      // Run error handling example
      return fetchWithErrorHandling();
    })
    .catch(error => {
      console.error('❌ Promise chain failed:', error.message);
    });
}

// Export for use in other files
export {
  fetchWeatherPromise,
  fetchNewsPromise,
  fetchSequentialPromises,
  fetchParallelPromises,
  fetchRacePromises,
  fetchDashboardDataPromise,
  runPromiseVersion
};

// Run if this file is executed directly
if (require.main === module) {
  runPromiseVersion();
}
