<template>
  <div class="flex gap-2 bg-white/10 backdrop-blur-md rounded-full p-1 animate-slide-up">
    <button
      @click="setUnit('metric')"
      :class="[
        'px-5 py-2 rounded-full transition-all duration-300 font-medium',
        unit === 'metric'
          ? 'bg-white text-gray-900 shadow-lg'
          : 'text-white/70 hover:text-white'
      ]"
    >
      °C
    </button>
    <button
      @click="setUnit('imperial')"
      :class="[
        'px-5 py-2 rounded-full transition-all duration-300 font-medium',
        unit === 'imperial'
          ? 'bg-white text-gray-900 shadow-lg'
          : 'text-white/70 hover:text-white'
      ]"
    >
      °F
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  unit: 'metric' | 'imperial';
}>();

const emit = defineEmits<{
  setUnit: [unit: 'metric' | 'imperial'];
}>();

const setUnit = (newUnit: 'metric' | 'imperial') => {
  emit('setUnit', newUnit);
};
</script>