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
export declare const API_CONFIG: {
    WEATHER_API: string;
    NEWS_API: string;
    GEOCODING_API: string;
    DEFAULT_LOCATION: string;
};
export declare const formatTimestamp: () => string;
export declare const displayDashboardData: (data: DashboardData) => void;
//# sourceMappingURL=types.d.ts.map