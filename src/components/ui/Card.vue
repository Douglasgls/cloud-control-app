<template>
  <div 
    :class="[
      'rounded-xl bg-dark-card border border-dark-border p-6 transition-all duration-200 shadow-xl shadow-black/40',
      hoverable ? 'hover:border-brand-500/40 hover:bg-dark-hover' : ''
    ]"
  >
    <div v-if="$slots.header" class="mb-4 border-b border-dark-border/60 pb-3">
      <slot name="header" />
    </div>
    <slot />
    <div v-if="$slots.footer" class="mt-4 pt-3 border-t border-dark-border/60">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    hoverable?: boolean;
  }>(),
  { hoverable: false }
);
</script>
