<template>
  <div class="weather-icon" :class="size">
    <img 
      :src="iconUrl" 
      :alt="description"
      class="w-full h-full object-contain"
      loading="lazy"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  icon: string;
  description: string;
  size?: 'sm' | 'md' | 'lg';
}>();

const sizeClass = computed(() => {
  switch (props.size) {
    case 'sm': return 'w-12 h-12';
    case 'lg': return 'w-24 h-24';
    default: return 'w-16 h-16';
  }
});

const iconUrl = computed(() => 
  `https://openweathermap.org/img/wn/${props.icon}@2x.png`
);
</script>

<style scoped>
.weather-icon {
  display: inline-block;
}
</style>