<template>
  <footer class="bg-dark-bg border-t border-dark-border text-neutral-500 text-xs">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
      <div class="flex items-center gap-3">
        <BrandLogo size="sm" />
        <BrandName class="text-sm" />
        <span class="text-dark-strong">|</span>
        <span class="text-neutral-500">Portal Oficial de Onboarding</span>
      </div>

      <div class="flex items-center gap-6">
        <router-link to="/downloads" class="hover:text-ice transition-colors">Downloads</router-link>
        <a :href="BRANDING.links.github" target="_blank" rel="noopener" class="hover:text-ice transition-colors">GitHub</a>
        <router-link to="/login" class="hover:text-ice transition-colors">Entrar</router-link>
      </div>

      <div class="font-mono text-[11px] text-neutral-500">
        © {{ new Date().getFullYear() }} {{ BRANDING.name }}. Todos os direitos reservados.
      </div>
    </div>

    <div class="border-t border-dark-border">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-600">
        Família ProxManager · Infraestrutura Proxmox
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import BrandLogo from '@/components/branding/BrandLogo.vue';
import BrandName from '@/components/branding/BrandName.vue';
import { BRANDING } from '@/config/branding';
</script>
