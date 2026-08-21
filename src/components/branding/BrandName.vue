<template>
  <span class="font-bold tracking-tight text-white flex items-center gap-1.5 font-sans">
    <span>{{ firstWord }}</span>
    <span class="text-brand-500 font-semibold">{{ secondWord }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { BRANDING } from '@/config/branding';

const nameParts = computed(() => BRANDING.name.split(' '));
const firstWord = computed(() => nameParts.value[0] || BRANDING.name);
const secondWord = computed(() => nameParts.value.slice(1).join(' ') || '');
</script>
