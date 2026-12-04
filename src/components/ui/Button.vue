<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-brand-500/60 focus:ring-offset-2 focus:ring-offset-dark-bg disabled:opacity-40 disabled:cursor-not-allowed rounded-[2px]',
      variantClasses,
      sizeClasses,
      fullWidth ? 'w-full' : ''
    ]"
    @click="$emit('click', $event)"
  >
    <svg
      v-if="loading"
      class="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    type?: 'button' | 'submit' | 'reset';
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    loading?: boolean;
    fullWidth?: boolean;
  }>(),
  {
    type: 'button',
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    fullWidth: false,
  }
);

defineEmits(['click']);

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-brand-500 hover:bg-brand-400 text-[#151515] font-semibold';
    case 'secondary':
      return 'bg-dark-card hover:bg-dark-hover text-ice border border-dark-strong hover:border-neutral-500';
    case 'outline':
      return 'bg-transparent border border-dark-strong text-ice hover:border-brand-500 hover:text-brand-400';
    case 'ghost':
      return 'bg-transparent hover:bg-dark-hover text-neutral-300 hover:text-ice';
    case 'danger':
      return 'bg-red-600 hover:bg-red-500 text-white font-semibold';
    default:
      return 'bg-brand-500 hover:bg-brand-400 text-[#151515] font-semibold';
  }
});

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm': return 'px-3.5 py-2 text-xs tracking-wide';
    case 'md': return 'px-4 py-2.5 text-sm';
    case 'lg': return 'px-6 py-3 text-sm font-semibold';
    default: return 'px-4 py-2.5 text-sm';
  }
});
</script>
