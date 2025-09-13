import { WeatherData, NewsData, DashboardData, ApiError } from './types';
declare function fetchWeatherCallback(location: string, callback: (error: ApiError | null, weather?: WeatherData) => void): void;
declare function fetchNewsCallback(callback: (error: ApiError | null, news?: NewsData[]) => void): void;
declare function fetchDashboardDataCallback(callback: (error: ApiError | null, data?: DashboardData) => void): void;
declare function runCallbackVersion(): void;
export { fetchWeatherCallback, fetchNewsCallback, fetchDashboardDataCallback, runCallbackVersion };
//# sourceMappingURL=callbackVersion.d.ts.map