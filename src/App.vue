<template>
  <div class="min-h-screen py-8 px-4">
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="flex justify-between items-center mb-8 flex-wrap gap-4">
        <h1 class="text-4xl font-bold text-white animate-fade-in">
          🌤️ Weather Dashboard
        </h1>
        <UnitToggle :unit="store.unit" @setUnit="setUnit" />
      </div>
      
      <!-- Search -->
      <SearchBar 
        :history="store.searchHistory"
        :loading="store.loading"
        @search="handleSearch"
        class="mb-8"
      />
      
      <!-- Error Message -->
      <div v-if="store.error" class="bg-red-500/20 backdrop-blur-md border border-red-500/30 rounded-2xl p-4 mb-8 animate-fade-in">
        <p class="text-red-100 text-center">{{ store.error }}</p>
      </div>
      
      <!-- Loading State -->
      <LoadingSpinner v-if="store.loading" />
      
      <!-- Weather Content -->
      <template v-else-if="store.currentWeather">
        <CurrentWeather 
          :weather="store.currentWeather"
          :unit="store.temperatureUnit"
          :windUnit="store.windUnit"
          class="mb-8"
        />
        
        <!-- 5-Day Forecast -->
        <div class="mt-8">
          <h2 class="text-2xl font-bold text-white mb-4 animate-fade-in">
            5-Day Forecast
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <ForecastCard
              v-for="forecast in store.dailyForecast"
              :key="forecast.date"
              :forecast="forecast"
              :unit="store.temperatureUnit"
            />
          </div>
        </div>
      </template>
      
      <!-- Empty State -->
      <div v-else class="text-center text-white/60 py-20 animate-fade-in">
        <SearchIcon class="w-20 h-20 mx-auto mb-4 opacity-50" />
        <p class="text-xl">Search for a city to see weather information</p>
        <p class="text-sm mt-2">Try: London, New York, Tokyo, Paris</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useWeatherStore } from './store/weather';
import SearchBar from './components/SearchBar.vue';
import CurrentWeather from './components/CurrentWeather.vue';
import ForecastCard from './components/ForecastCard.vue';
import UnitToggle from './components/UnitToggle.vue';
import LoadingSpinner from './components/LoadingSpinner.vue';
import { SearchIcon } from 'lucide-vue-next';

const store = useWeatherStore();

const handleSearch = (city: string) => {
  store.fetchWeather(city);
};

const setUnit = (newUnit: 'metric' | 'imperial') => {
  store.unit = newUnit;
  if (store.currentWeather) {
    store.fetchWeather(store.currentWeather.name);
  }
};

onMounted(() => {
  // Load default city
  store.fetchWeather('London');
});
</script>