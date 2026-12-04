<template>
  <div class="relative group/badge inline-flex flex-shrink-0">
    <span
      :class="[
        'inline-flex items-center gap-1.5 font-mono uppercase tracking-wider border whitespace-nowrap transition-colors duration-150',
        onlyDot ? 'p-1.5 rounded-[2px] justify-center cursor-help' : 'px-2.5 py-0.5 rounded-[2px] text-[10px] font-medium',
        variantClasses
      ]"
    >
      <span
        v-if="dot || onlyDot"
        :class="[
          'flex-shrink-0',
          onlyDot ? 'w-2 h-2' : 'w-1.5 h-1.5',
          dotClasses
        ]"
      ></span>
      <slot v-if="!onlyDot" />
    </span>

    <div
      v-if="tooltip || (onlyDot && $slots.default)"
      class="absolute right-0 -top-9 opacity-0 group-hover/badge:opacity-100 transition-opacity duration-150 flex items-center gap-1.5 bg-dark-bg border border-dark-strong text-[11px] font-mono px-2.5 py-1 rounded-[2px] text-ice whitespace-nowrap z-50 pointer-events-none"
    >
      <span v-if="dot || onlyDot" :class="['w-1.5 h-1.5', dotClasses]"></span>
      <span>{{ tooltip }}<slot v-if="!tooltip" /></span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    variant?: 'online' | 'offline' | 'brand' | 'neutral' | 'warning';
    dot?: boolean;
    onlyDot?: boolean;
    tooltip?: string;
  }>(),
  {
    variant: 'neutral',
    dot: false,
    onlyDot: false,
    tooltip: '',
  }
);

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'online':
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    case 'offline':
      return 'bg-dark-card text-neutral-500 border-dark-border';
    case 'brand':
      return 'bg-brand-500/10 text-brand-400 border-brand-500/40';
    case 'warning':
      return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
    default:
      return 'bg-dark-card text-neutral-300 border-dark-border';
  }
});

const dotClasses = computed(() => {
  switch (props.variant) {
    case 'online': return 'bg-emerald-500';
    case 'offline': return 'bg-neutral-500';
    case 'brand': return 'bg-brand-500';
    case 'warning': return 'bg-amber-500';
    default: return 'bg-neutral-400';
  }
});
</script>
