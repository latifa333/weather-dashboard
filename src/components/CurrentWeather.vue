<template>
  <div v-if="weather" class="bg-white/10 backdrop-blur-md rounded-3xl p-8 animate-fade-in">
    <div class="flex flex-col lg:flex-row justify-between items-center gap-6">
      <!-- Left Section -->
      <div class="text-center lg:text-left">
        <h2 class="text-4xl font-bold text-white mb-2">
          {{ weather.name }}, {{ weather.sys.country }}
        </h2>
        <div class="flex items-center gap-4 justify-center lg:justify-start">
          <span class="text-7xl font-bold text-white">
            {{ Math.round(weather.main.temp) }}{{ unit }}
          </span>
          <WeatherIcon 
            :icon="weather.weather[0].icon" 
            :description="weather.weather[0].description"
            size="lg"
          />
        </div>
        <p class="text-xl text-white/80 capitalize mt-2">
          {{ weather.weather[0].description }}
        </p>
        <p class="text-white/60 mt-1">
          Feels like {{ Math.round(weather.main.feels_like) }}{{ unit }}
        </p>
      </div>
      
      <!-- Right Section - Details -->
      <div class="grid grid-cols-2 gap-6">
        <div class="text-center">
          <Droplet class="w-6 h-6 text-blue-300 mx-auto mb-2" />
          <p class="text-white/60 text-sm">Humidity</p>
          <p class="text-white text-xl font-semibold">{{ weather.main.humidity }}%</p>
        </div>
        <div class="text-center">
          <Wind class="w-6 h-6 text-blue-300 mx-auto mb-2" />
          <p class="text-white/60 text-sm">Wind Speed</p>
          <p class="text-white text-xl font-semibold">
            {{ Math.round(weather.wind.speed) }} {{ windUnit }}
          </p>
        </div>
        <div class="text-center">
          <Gauge class="w-6 h-6 text-blue-300 mx-auto mb-2" />
          <p class="text-white/60 text-sm">Pressure</p>
          <p class="text-white text-xl font-semibold">{{ weather.main.pressure }} hPa</p>
        </div>
        <div class="text-center">
          <Sun class="w-6 h-6 text-blue-300 mx-auto mb-2" />
          <p class="text-white/60 text-sm">UV Index</p>
          <p class="text-white text-xl font-semibold">--</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Droplet, Wind, Gauge, Sun } from 'lucide-vue-next';
import WeatherIcon from './WeatherIcon.vue';
import type { WeatherData } from '../types/weather';

const props = defineProps<{
  weather: WeatherData | null;
  unit: string;
  windUnit: string;
}>();
</script>