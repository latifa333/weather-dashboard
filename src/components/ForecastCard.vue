<template>
  <div class="bg-white/10 backdrop-blur-md rounded-2xl p-5 text-center hover:bg-white/20 transition-all duration-300 animate-fade-in">
    <p class="text-white/80 font-semibold mb-3">{{ forecast.dayName }}</p>
    <p class="text-white/60 text-sm mb-2">{{ forecast.date }}</p>
    <WeatherIcon 
      :icon="forecast.icon" 
      :description="forecast.description"
      size="md"
    />
    <div class="mt-3">
      <span class="text-white font-bold">{{ Math.round(forecast.tempMax) }}{{ unit }}</span>
      <span class="text-white/50 mx-2">/</span>
      <span class="text-white/70">{{ Math.round(forecast.tempMin) }}{{ unit }}</span>
    </div>
    <p class="text-white/60 text-sm mt-2 capitalize">
      {{ forecast.description }}
    </p>
  </div>
</template>

<script setup lang="ts">
import WeatherIcon from './WeatherIcon.vue';
import type { DailyForecast } from '../types/weather';

defineProps<{
  forecast: DailyForecast;
  unit: string;
}>();
</script>