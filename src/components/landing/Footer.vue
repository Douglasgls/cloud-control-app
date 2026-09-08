<template>
  <footer class="bg-dark-bg border-t border-dark-border/60 py-12 text-slate-400 text-xs">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
      
      <div class="flex items-center gap-3">
        <BrandLogo size="sm" />
        <BrandName class="text-sm" />
        <span class="text-slate-600">|</span>
        <span class="font-mono text-[11px] text-slate-500">Portal Oficial de Onboarding</span>
      </div>

      <div class="flex items-center gap-6 text-slate-500">
        <router-link to="/downloads" class="hover:text-slate-200 transition-colors">Downloads</router-link>
        <a :href="BRANDING.links.github" target="_blank" rel="noopener" class="hover:text-slate-200 transition-colors">GitHub</a>
        <router-link to="/login" class="hover:text-slate-200 transition-colors">Entrar</router-link>
      </div>

      <div class="text-slate-500 font-mono text-[11px]">
        © {{ new Date().getFullYear() }} {{ BRANDING.name }}. Todos os direitos reservados.
      </div>

    </div>
  </footer>
</template>

<script setup lang="ts">
import BrandLogo from '@/components/branding/BrandLogo.vue';
import BrandName from '@/components/branding/BrandName.vue';
import { BRANDING } from '@/config/branding';
</script>
