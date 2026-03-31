import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { useLocalStorage } from '@vueuse/core';
import type { WeatherData, ForecastData, DailyForecast } from '../types/weather';

const API_KEY = 'YOUR_OPENWEATHER_API_KEY'; // Replace with your key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const useWeatherStore = defineStore('weather', () => {
  const unit = useLocalStorage<'metric' | 'imperial'>('weather-unit', 'metric');
  const searchHistory = useLocalStorage<string[]>('weather-history', []);
  
  const currentWeather = ref<WeatherData | null>(null);
  const forecast = ref<ForecastData | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const temperatureUnit = computed(() => unit.value === 'metric' ? '°C' : '°F');
  const windUnit = computed(() => unit.value === 'metric' ? 'm/s' : 'mph');
  
  const dailyForecast = computed<DailyForecast[]>(() => {
    if (!forecast.value) return [];
    
    const dailyMap = new Map<string, DailyForecast>();
    
    forecast.value.list.forEach((item) => {
      const date = item.dt_txt.split(' ')[0];
      const dayName = new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' });
      
      if (!dailyMap.has(date)) {
        dailyMap.set(date, {
          date,
          dayName,
          tempMin: item.main.temp,
          tempMax: item.main.temp,
          icon: item.weather[0].icon,
          description: item.weather[0].description,
        });
      } else {
        const existing = dailyMap.get(date)!;
        existing.tempMin = Math.min(existing.tempMin, item.main.temp);
        existing.tempMax = Math.max(existing.tempMax, item.main.temp);
      }
    });
    
    return Array.from(dailyMap.values()).slice(0, 5);
  });

  const fetchWeather = async (city: string) => {
    if (!city.trim()) return;
    
    loading.value = true;
    error.value = null;
    
    try {
      const weatherResponse = await fetch(
        `${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=${unit.value}&appid=${API_KEY}`
      );
      
      if (!weatherResponse.ok) {
        throw new Error('City not found');
      }
      
      const weatherData = await weatherResponse.json();
      currentWeather.value = weatherData;
      
      const forecastResponse = await fetch(
        `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&units=${unit.value}&appid=${API_KEY}`
      );
      
      const forecastData = await forecastResponse.json();
      forecast.value = forecastData;
      
      const cityLower = city.toLowerCase();
      if (!searchHistory.value.includes(cityLower)) {
        searchHistory.value = [cityLower, ...searchHistory.value].slice(0, 5);
      }
      
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch weather data';
      currentWeather.value = null;
      forecast.value = null;
    } finally {
      loading.value = false;
    }
  };

  return {
    currentWeather,
    forecast,
    loading,
    error,
    unit,
    searchHistory,
    temperatureUnit,
    windUnit,
    dailyForecast,
    fetchWeather,
  };
});