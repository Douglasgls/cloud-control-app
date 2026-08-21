<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium font-sans border',
      variantClasses
    ]"
  >
    <span v-if="dot" :class="['w-1.5 h-1.5 rounded-full', dotClasses]"></span>
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    variant?: 'online' | 'offline' | 'brand' | 'neutral' | 'warning';
    dot?: boolean;
  }>(),
  {
    variant: 'neutral',
    dot: false,
  }
);

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'online':
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    case 'offline':
      return 'bg-slate-800/80 text-slate-400 border-slate-700/60';
    case 'brand':
      return 'bg-brand-500/10 text-brand-400 border-brand-500/30';
    case 'warning':
      return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    default:
      return 'bg-slate-800 text-slate-300 border-slate-700';
  }
});

const dotClasses = computed(() => {
  switch (props.variant) {
    case 'online': return 'bg-emerald-400 animate-pulse';
    case 'offline': return 'bg-slate-500';
    case 'brand': return 'bg-brand-400';
    case 'warning': return 'bg-amber-400';
    default: return 'bg-slate-400';
  }
});
</script>
