<template>
  <div class="space-y-1.5 w-full">
    <label v-if="label" :for="id" class="block text-xs font-mono uppercase tracking-wider text-neutral-400">
      {{ label }}
      <span v-if="required" class="text-brand-500">*</span>
    </label>
    <div class="relative flex items-center">
      <input
        :id="id"
        :type="inputType"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :class="[
          'block w-full rounded-[2px] bg-dark-bg border px-3.5 py-2.5 text-sm text-ice placeholder-neutral-600 font-sans transition-colors duration-150 focus:outline-none focus:border-brand-500 disabled:opacity-50 disabled:bg-neutral-950',
          type === 'password' ? 'pr-10' : '',
          error ? 'border-red-500/80 focus:border-red-500' : 'border-dark-border hover:border-dark-strong'
        ]"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />

      <button
        v-if="type === 'password'"
        type="button"
        tabindex="-1"
        @click="showPassword = !showPassword"
        class="absolute right-2.5 p-1 text-neutral-500 hover:text-ice focus:outline-none transition-colors"
        :title="showPassword ? 'Ocultar senha' : 'Exibir senha'"
      >
        <svg v-if="showPassword" class="w-4 h-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
        </svg>
      </button>
    </div>
    <p v-if="error" class="text-xs text-red-400 mt-1 font-sans">{{ error }}</p>
    <p v-else-if="hint" class="text-xs text-neutral-500 mt-1 font-sans">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const props = defineProps<{
  modelValue: string;
  id?: string;
  label?: string;
  type?: string;
  placeholder?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  disabled?: boolean;
}>();

defineEmits(['update:modelValue']);

const showPassword = ref(false);

const inputType = computed(() => {
  if (props.type === 'password') {
    return showPassword.value ? 'text' : 'password';
  }
  return props.type || 'text';
});
</script>
