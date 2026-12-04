<template>
  <span class="font-bold tracking-tight flex items-center gap-1 font-sans">
    <span class="text-brand-500">{{ firstWord }}</span>
    <span class="text-ice-soft font-semibold">{{ secondWord }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { BRANDING } from '@/config/branding';

const nameParts = computed(() => BRANDING.name.split(' '));
const firstWord = computed(() => nameParts.value[0] || BRANDING.name);
const secondWord = computed(() => nameParts.value.slice(1).join(' ') || '');
</script>
