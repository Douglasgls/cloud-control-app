<template>
  <div class="space-y-1.5 w-full">
    <label v-if="label" :for="id" class="block text-[13px] font-medium text-slate-300 font-sans">
      {{ label }}
      <span v-if="required" class="text-brand-500">*</span>
    </label>
    <div class="relative rounded-xl shadow-sm flex items-center">
      <input
        :id="id"
        :type="inputType"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :class="[
          'block w-full rounded-xl bg-slate-900/80 border px-4 py-3 text-sm text-slate-100 placeholder-slate-500/70 font-sans transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 focus:bg-slate-900 disabled:opacity-50 disabled:bg-slate-950',
          type === 'password' ? 'pr-10' : '',
          error ? 'border-red-500/80 focus:border-red-500 focus:ring-red-500/30' : 'border-slate-800 hover:border-slate-700'
        ]"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />

      <!-- Botão Olhinho para alternar visibilidade de Senha -->
      <button
        v-if="type === 'password'"
        type="button"
        tabindex="-1"
        @click="showPassword = !showPassword"
        class="absolute right-3 p-1 text-slate-400 hover:text-slate-200 focus:outline-none transition-colors rounded-md hover:bg-slate-800/80"
        :title="showPassword ? 'Ocultar senha' : 'Exibir senha'"
      >
        <!-- Ícone Olho Visível -->
        <svg v-if="showPassword" class="w-4 h-4 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        <!-- Ícone Olho Oculto com Risco -->
        <svg v-else class="w-4 h-4 text-slate-400 hover:text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
        </svg>
      </button>
    </div>
    <p v-if="error" class="text-xs text-red-400 mt-1 font-sans">{{ error }}</p>
    <p v-else-if="hint" class="text-xs text-slate-400 mt-1 font-sans">{{ hint }}</p>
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
