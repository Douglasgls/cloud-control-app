<template>
  <div
    :class="[
      'rounded-[2px] bg-dark-card border border-dark-border p-6 transition-colors duration-150',
      hoverable ? 'hover:border-dark-strong hover:bg-dark-hover' : ''
    ]"
  >
    <div v-if="$slots.header" class="mb-4 border-b border-dark-border pb-3">
      <slot name="header" />
    </div>
    <slot />
    <div v-if="$slots.footer" class="mt-4 pt-3 border-t border-dark-border">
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
