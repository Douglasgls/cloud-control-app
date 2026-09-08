<template>
  <section id="como-funciona" class="py-20 bg-dark-bg border-b border-dark-border/40 relative overflow-hidden">
    <!-- Efeito de malha sutil de fundo -->
    <div class="absolute inset-0 bg-[radial-gradient(#334155_1.5px,transparent_1.5px)] [background-size:32px_32px] opacity-40"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <!-- Apresentação Visual Interativa da Arquitetura em 6 Etapas -->
      <ArchitectureTimeline />
    </div>
  </section>
</template>

<script setup lang="ts">
import ArchitectureTimeline from './architecture-presentation/ArchitectureTimeline.vue';
</script>
