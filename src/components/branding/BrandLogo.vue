<template>
  <div class="inline-flex items-center justify-center flex-shrink-0">
    <img
      src="/lxc-connect-symbol.svg"
      alt="LXC Connect"
      :class="['object-contain select-none', sizeClass]"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg' | 'xl';
  }>(),
  { size: 'md' }
);

const sizeClass = computed(() => {
  switch (props.size) {
    case 'sm': return 'h-4 w-auto';
    case 'md': return 'h-5 w-auto';
    case 'lg': return 'h-8 w-auto';
    case 'xl': return 'h-11 w-auto';
    default: return 'h-5 w-auto';
  }
});
</script>
