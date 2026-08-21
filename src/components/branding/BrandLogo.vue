<template>
  <div class="inline-flex items-center justify-center relative group">
    <!-- Efeito de brilho de rede ao passar o mouse -->
    <div class="absolute -inset-1 bg-brand-500/20 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

    <svg 
      :class="sizeClass" 
      viewBox="0 0 36 36" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      class="relative z-10 text-brand-500"
    >
      <!-- Moldura Externa de Servidor/Nó (Dark Technical Hex-Style) -->
      <path 
        d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z" 
        stroke="currentColor" 
        stroke-width="2" 
        stroke-linecap="round" 
        stroke-linejoin="round"
        class="text-brand-500"
      />
      <!-- Malha Interna de Conexão Cloud Mesh -->
      <path 
        d="M18 3V14M18 14L28 20M18 14L8 20" 
        stroke="currentColor" 
        stroke-width="1.8" 
        stroke-linecap="round"
        class="opacity-70"
      />
      <!-- Nó Central Ativo -->
      <circle cx="18" cy="14" r="2.5" fill="#0077D9" />
      
      <!-- Sub-nós LXC / Infraestrutura -->
      <circle cx="8" cy="20" r="2" fill="#D1D1D1" class="opacity-80" />
      <circle cx="28" cy="20" r="2" fill="#D1D1D1" class="opacity-80" />
      <circle cx="18" cy="27" r="2" fill="#0066B2" />
      
      <!-- Conexão Central Vertical -->
      <path d="M18 16.5V25" stroke="#0077D9" stroke-width="1.5" stroke-dasharray="2 2" />
    </svg>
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
    case 'sm': return 'w-6 h-6';
    case 'md': return 'w-8 h-8';
    case 'lg': return 'w-10 h-10';
    case 'xl': return 'w-14 h-14';
    default: return 'w-8 h-8';
  }
});
</script>
