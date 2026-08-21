<template>
  <div class="min-h-screen flex flex-col bg-dark-bg text-slate-100 font-sans selection:bg-brand-500 selection:text-white">
    <!-- Header Autenticado -->
    <header class="sticky top-0 z-50 bg-dark-bg/90 backdrop-blur-md border-b border-dark-border/60">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        <div class="flex items-center gap-6">
          <router-link to="/" class="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <BrandLogo size="md" />
            <BrandName class="text-lg" />
          </router-link>

          <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300 border-l border-dark-border pl-6">
            <router-link :to="{ path: '/', hash: '#como-funciona' }" class="hover:text-white transition-colors">Como funciona</router-link>
            <router-link :to="{ path: '/', hash: '#demonstracao' }" class="hover:text-white transition-colors">Demonstração</router-link>
            <router-link :to="{ path: '/', hash: '#conceitos' }" class="hover:text-white transition-colors">Conceitos</router-link>
            <router-link to="/downloads" class="hover:text-white transition-colors">Downloads</router-link>
            <router-link
              to="/environments"
              class="px-3 py-1.5 rounded-lg transition-colors font-mono text-xs"
              :class="$route.name === 'environments' || $route.name === 'create-environment' ? 'bg-brand-500/10 text-brand-400 border border-brand-500/30' : 'text-slate-400 hover:text-white'"
            >
              Meus Ambientes
            </router-link>
          </nav>
        </div>


        <div class="flex items-center gap-4">
          <div v-if="authStore.user" class="hidden sm:block text-right">
            <span class="block text-xs font-bold text-white">{{ authStore.user.name }}</span>
            <span class="block text-[10px] text-slate-400 font-mono">{{ authStore.user.email }}</span>
          </div>

          <Button variant="ghost" size="sm" @click="handleLogout">
            Sair
          </Button>
        </div>

      </div>
    </header>

    <!-- Conteúdo Principal Protegido -->
    <main class="flex-grow py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <router-view />
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import BrandLogo from '@/components/branding/BrandLogo.vue';
import BrandName from '@/components/branding/BrandName.vue';
import Button from '@/components/ui/Button.vue';
import Footer from '@/components/landing/Footer.vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const router = useRouter();

function handleLogout() {
  authStore.logout();
  router.push('/login');
}
</script>
