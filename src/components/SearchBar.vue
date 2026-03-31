<template>
  <div class="relative animate-slide-up">
    <div class="relative">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search city..."
        @keyup.enter="handleSearch"
        class="w-full px-6 py-4 pl-14 text-lg bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/40 transition-all duration-300"
      />
      <SearchIcon class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
      <button
        v-if="searchQuery"
        @click="clearSearch"
        class="absolute right-5 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
      >
        <XIcon class="w-5 h-5" />
      </button>
    </div>
    
    <!-- Search History -->
    <div v-if="history.length > 0 && !loading" class="mt-3 flex gap-2 flex-wrap">
      <button
        v-for="city in history"
        :key="city"
        @click="selectHistory(city)"
        class="px-4 py-2 text-sm bg-white/10 backdrop-blur-md rounded-full text-white/80 hover:bg-white/20 hover:text-white transition-all duration-300"
      >
        {{ city }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SearchIcon, XIcon } from 'lucide-vue-next';

const props = defineProps<{
  history: string[];
  loading?: boolean;
}>();

const emit = defineEmits<{
  search: [city: string];
}>();

const searchQuery = ref('');

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    emit('search', searchQuery.value.trim());
  }
};

const clearSearch = () => {
  searchQuery.value = '';
};

const selectHistory = (city: string) => {
  searchQuery.value = city;
  emit('search', city);
};
</script>