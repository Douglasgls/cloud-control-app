<template>
  <header class="sticky top-0 z-50 bg-dark-bg/90 backdrop-blur-md border-b border-dark-border/60">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <!-- Logo & Brand Name -->
      <router-link to="/" class="flex items-center gap-3 hover:opacity-90 transition-opacity">
        <BrandLogo size="md" />
        <BrandName class="text-lg" />
      </router-link>

      <!-- Nav Links -->
      <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
        <router-link :to="{ path: '/', hash: '#como-funciona' }" class="hover:text-white transition-colors">Como funciona</router-link>
        <router-link :to="{ path: '/', hash: '#demonstracao' }" class="hover:text-white transition-colors">Demonstração</router-link>
        <router-link :to="{ path: '/', hash: '#conceitos' }" class="hover:text-white transition-colors">Conceitos</router-link>
        <router-link to="/downloads" class="hover:text-white transition-colors">Downloads</router-link>
      </nav>


      <!-- Action Buttons -->
      <div class="flex items-center gap-3">
        <template v-if="authStore.isAuthenticated">
          <router-link to="/environments">
            <Button variant="primary" size="sm">
              Meus Ambientes
            </Button>
          </router-link>
        </template>
        <template v-else>
          <router-link to="/login">
            <Button variant="ghost" size="sm">
              Entrar
            </Button>
          </router-link>
          <router-link to="/register">
            <Button variant="primary" size="sm">
              Criar conta
            </Button>
          </router-link>
        </template>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import BrandLogo from '@/components/branding/BrandLogo.vue';
import BrandName from '@/components/branding/BrandName.vue';
import Button from '@/components/ui/Button.vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
</script>
