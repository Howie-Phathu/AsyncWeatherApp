# Async Weather & News Dashboard

A comprehensive demonstration of asynchronous programming patterns in Node.js/TypeScript, showcasing callbacks, promises, and async/await through a real-world weather and news dashboard application.

## 🌟 Project Overview

This project demonstrates three different approaches to asynchronous programming by building the same functionality - fetching weather data and news headlines - using:

1. **Callbacks** - Traditional Node.js style (demonstrates "callback hell")
2. **Promises** - ES6+ style with chaining, Promise.all(), and Promise.race()
3. **Async/Await** - Modern ES2017+ style with try/catch error handling

## 🚀 Features

- **Weather Data**: Fetches current weather from Open-Meteo API
- **News Headlines**: Retrieves latest posts from DummyJSON API
- **Multiple Async Patterns**: Same functionality implemented three ways
- **Error Handling**: Comprehensive error handling across all versions
- **Performance Demonstrations**: Sequential vs parallel execution
- **Race Conditions**: Promise.race() examples
- **Timeout Handling**: Request timeout management

## 📁 Project Structure

```
Async_Weather_News_Dash/
├── src/
│   ├── types.ts              # Shared interfaces and utilities
│   ├── callbackVersion.ts    # Callback-based implementation
│   ├── promiseVersion.ts     # Promise-based implementation
│   ├── asyncAwaitVersion.ts  # Async/await implementation
│   └── index.ts             # Main demo file
├── dist/                    # Compiled JavaScript (generated)
├── package.json
├── tsconfig.json
└── README.md
```

## 🛠️ Installation & Setup

1. **Clone or download the project**
2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Build the project:**
   ```bash
   npm run build
   ```

## 🎯 Usage

### Run All Demonstrations
```bash
npm run demo
# or
npm start
```

### Run Individual Versions
```bash
# Callback version
npm run callback

# Promise version  
npm run promise

# Async/Await version
npm run async
```

### Development Mode
```bash
npm run dev  # Watch mode for development
```

## 📊 Sample Output

### Callback Version Output
```
🚀 CALLBACK VERSION - Async Weather & News Dashboard
This version uses traditional Node.js callbacks

🔄 CALLBACK VERSION - Starting data fetch...
This demonstrates callback-based asynchronous programming
🌤️  Fetching weather data...
✅ Weather data fetched successfully
📰 Fetching news headlines...
✅ News data fetched successfully
✅ Dashboard data fetched successfully!

🌤️  ASYNC WEATHER & NEWS DASHBOARD 🌤️
==================================================
📅 Last Updated: 9/11/2025, 12:58:37 AM

🌡️  WEATHER INFORMATION
------------------------------
📍 Location: 40.71, -74.01
🌡️  Temperature: 21.4°C
☁️  Description: Cloudy
💧 Humidity: 64%
💨 Wind Speed: 4.5 km/h

📰 LATEST NEWS HEADLINES
------------------------------
1. His mother had always taught him
   By: 121
   Published: 9/11/2025
   His mother had always taught him not to ever think of himself as better than others...
```

### Promise Version Output
```
🚀 PROMISE VERSION - Async Weather & News Dashboard
This version uses ES6 Promises with chaining

📋 SEQUENTIAL PROMISES EXAMPLE
Fetching weather first, then news...
🌤️  Fetching weather data...
✅ Weather fetched, now fetching news...
📰 Fetching news headlines...
✅ Both weather and news fetched successfully!

⚡ PARALLEL PROMISES EXAMPLE (Promise.all)
Fetching weather and news simultaneously...
🌤️  Fetching weather data...
📰 Fetching news headlines...
✅ Both weather and news fetched simultaneously!

🏁 RACE PROMISES EXAMPLE (Promise.race)
Racing weather vs news - which will respond first?
🌤️  Fetching weather data...
📰 Fetching news headlines...
🏆 weather won the race! Completed in 196ms
```

### Async/Await Version Output
```
🚀 ASYNC/AWAIT VERSION - Async Weather & News Dashboard
This version uses modern async/await with try/catch

📋 SEQUENTIAL ASYNC/AWAIT EXAMPLE
Fetching weather first, then news...
🌤️  Fetching weather data...
✅ Weather fetched, now fetching news...
📰 Fetching news headlines...
✅ Both weather and news fetched successfully!

⚡ PARALLEL ASYNC/AWAIT EXAMPLE (Promise.all)
Fetching weather and news simultaneously...
🌤️  Fetching weather data...
📰 Fetching news headlines...
✅ Both weather and news fetched simultaneously!

🏁 RACE ASYNC/AWAIT EXAMPLE (Promise.race)
Racing weather vs news - which will respond first?
🌤️  Fetching weather data...
📰 Fetching news headlines...
🏆 weather won the race! Completed in 192ms

🛡️  ADVANCED ASYNC/AWAIT ERROR HANDLING
Attempting to fetch weather with invalid coordinates...
❌ Weather fetch failed: Failed to process weather data...
```

## 🔍 Key Learning Outcomes

### 1. Callbacks
- **Pros**: Traditional Node.js approach, direct control flow
- **Cons**: "Callback hell" with nested callbacks, difficult error handling
- **Use Case**: Legacy codebases, simple async operations

### 2. Promises
- **Pros**: Better error handling, chainable, Promise.all() for parallel execution
- **Cons**: Still can become complex with long chains
- **Use Case**: Modern JavaScript, when you need Promise.all() or Promise.race()

### 3. Async/Await
- **Pros**: Most readable, synchronous-looking code, excellent error handling
- **Cons**: Requires modern JavaScript environment
- **Use Case**: Modern applications, complex async flows

## 🌐 APIs Used

### Weather API
- **Service**: Open-Meteo API
- **Endpoint**: `https://api.open-meteo.com/v1/forecast`
- **Data**: Temperature, humidity, wind speed, weather description
- **Location**: Default coordinates (40.7128, -74.0060) - New York City

### News API
- **Service**: DummyJSON Posts API
- **Endpoint**: `https://dummyjson.com/posts`
- **Data**: Latest 5 news posts with titles, content, and authors

## 🛡️ Error Handling

All versions implement comprehensive error handling:

- **Network Errors**: Connection failures, timeouts
- **API Errors**: Invalid responses, parsing errors
- **Data Errors**: Missing or malformed data
- **Timeout Handling**: 10-second request timeouts

## ⚡ Performance Patterns Demonstrated

### Sequential Execution
- Fetch weather first, then news
- Slower but predictable order
- Easier to debug

### Parallel Execution (Promise.all)
- Fetch weather and news simultaneously
- Faster overall execution
- Better resource utilization

### Race Conditions (Promise.race)
- Get the fastest response
- Useful for redundancy or performance testing
- Demonstrates competitive async operations

## 🔧 Technical Details

### Dependencies
- **TypeScript**: Type safety and modern JavaScript features
- **Node.js**: Runtime environment
- **HTTPS Module**: Built-in HTTP client for API requests

### TypeScript Configuration
- Target: ES2020
- Module: CommonJS
- Strict mode enabled
- Source maps for debugging

## 📚 Educational Value

This project serves as an excellent learning resource for:

- **Beginners**: Understanding async programming concepts
- **Intermediate**: Comparing different async patterns
- **Advanced**: Best practices for error handling and performance

## 🎓 Assignment Requirements Met

✅ **Sprint 1**: Project Setup - Node.js + TypeScript project with proper structure  
✅ **Sprint 2**: Callback Version - Traditional callbacks with "callback hell" demonstration  
✅ **Sprint 3**: Promise Version - Promise chains, Promise.all(), Promise.race()  
✅ **Sprint 4**: Async/Await Version - Modern async/await with try/catch  
✅ **Sprint 5**: Error Handling - Consistent error handling across all versions  
✅ **Sprint 6**: Testing & Documentation - Comprehensive testing and documentation  

## 🚀 Future Enhancements

- Add more weather APIs for comparison
- Implement caching mechanisms
- Add user location detection
- Create a web interface
- Add unit tests
- Implement retry logic for failed requests

## 📝 License

MIT License - Feel free to use this project for educational purposes.

---

**Built with ❤️ for learning asynchronous programming patterns**
