import { WeatherData, NewsData, DashboardData } from './types';
declare function fetchWeatherPromise(location: string): Promise<WeatherData>;
declare function fetchNewsPromise(): Promise<NewsData[]>;
declare function fetchSequentialPromises(): Promise<DashboardData>;
declare function fetchParallelPromises(): Promise<DashboardData>;
declare function fetchRacePromises(): Promise<{
    type: string;
    data: any;
    time: number;
}>;
declare function fetchDashboardDataPromise(): Promise<DashboardData>;
declare function runPromiseVersion(): void;
export { fetchWeatherPromise, fetchNewsPromise, fetchSequentialPromises, fetchParallelPromises, fetchRacePromises, fetchDashboardDataPromise, runPromiseVersion };
//# sourceMappingURL=promiseVersion.d.ts.map