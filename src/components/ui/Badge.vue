<template>
  <div class="relative group/badge inline-flex flex-shrink-0">
    <span
      :class="[
        'inline-flex items-center gap-1.5 font-sans border whitespace-nowrap transition-all duration-200 shadow-sm',
        onlyDot ? 'p-2 rounded-full justify-center cursor-help' : 'px-2.5 py-0.5 rounded-full text-xs font-medium',
        variantClasses
      ]"
    >
      <span
        v-if="dot || onlyDot"
        :class="[
          'rounded-full flex-shrink-0 transition-transform duration-200 group-hover/badge:scale-125',
          onlyDot ? 'w-2.5 h-2.5' : 'w-1.5 h-1.5',
          dotClasses
        ]"
      ></span>
      <slot v-if="!onlyDot" />
    </span>

    <!-- Tooltip Flutuante no Hover -->
    <div
      v-if="tooltip || (onlyDot && $slots.default)"
      class="absolute right-0 -top-10 opacity-0 group-hover/badge:opacity-100 transition-all duration-200 transform group-hover/badge:-translate-y-1 flex items-center gap-1.5 bg-slate-950 border border-slate-700/90 text-xs font-medium px-3 py-1.5 rounded-lg shadow-xl shadow-black/80 text-white whitespace-nowrap z-50 pointer-events-none"
    >
      <span v-if="dot || onlyDot" :class="['w-1.5 h-1.5 rounded-full', dotClasses]"></span>
      <span>{{ tooltip }}<slot v-if="!tooltip" /></span>
      <!-- Setinha do Tooltip -->
      <div class="absolute right-3.5 -bottom-1 w-2 h-2 bg-slate-950 border-r border-b border-slate-700/90 transform rotate-45"></div>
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
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:border-emerald-400 hover:bg-emerald-500/20';
    case 'offline':
      return 'bg-slate-800/80 text-slate-400 border-slate-700/60 hover:border-slate-600 hover:bg-slate-800';
    case 'brand':
      return 'bg-brand-500/10 text-brand-400 border-brand-500/30 hover:border-brand-400 hover:bg-brand-500/20';
    case 'warning':
      return 'bg-amber-500/10 text-amber-400 border-amber-500/30 hover:border-amber-400 hover:bg-amber-500/20';
    default:
      return 'bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-600';
  }
});

const dotClasses = computed(() => {
  switch (props.variant) {
    case 'online': return 'bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]';
    case 'offline': return 'bg-slate-500';
    case 'brand': return 'bg-brand-400 animate-pulse';
    case 'warning': return 'bg-amber-400 animate-pulse shadow-[0_0_6px_rgba(251,191,36,0.6)]';
    default: return 'bg-slate-400';
  }
});
</script>
