import { WeatherData, NewsData, DashboardData } from './types';
declare function fetchWeatherAsync(location: string): Promise<WeatherData>;
declare function fetchNewsAsync(): Promise<NewsData[]>;
declare function fetchSequentialAsync(): Promise<DashboardData>;
declare function fetchParallelAsync(): Promise<DashboardData>;
declare function fetchRaceAsync(): Promise<{
    type: string;
    data: any;
    time: number;
}>;
declare function fetchDashboardDataAsync(): Promise<DashboardData>;
declare function runAsyncAwaitVersion(): Promise<void>;
export { fetchWeatherAsync, fetchNewsAsync, fetchSequentialAsync, fetchParallelAsync, fetchRaceAsync, fetchDashboardDataAsync, runAsyncAwaitVersion };
//# sourceMappingURL=asyncAwaitVersion.d.ts.map