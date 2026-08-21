<template>
  <div class="space-y-1.5 w-full">
    <label v-if="label" :for="id" class="block text-xs font-medium text-slate-300 font-sans">
      {{ label }}
      <span v-if="required" class="text-brand-500">*</span>
    </label>
    <div class="relative rounded-lg shadow-sm">
      <input
        :id="id"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :class="[
          'block w-full rounded-lg bg-slate-900/90 border px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 font-sans transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 disabled:opacity-50 disabled:bg-slate-950',
          error ? 'border-red-500/80 focus:border-red-500 focus:ring-red-500/30' : 'border-slate-800 hover:border-slate-700'
        ]"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
    </div>
    <p v-if="error" class="text-xs text-red-400 mt-1 font-sans">{{ error }}</p>
    <p v-else-if="hint" class="text-xs text-slate-400 mt-1 font-sans">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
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
</script>
