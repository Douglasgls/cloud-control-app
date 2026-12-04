<template>
  <div class="min-h-screen flex flex-col bg-dark-bg text-ice font-sans selection:bg-brand-500 selection:text-dark-bg">
    <!-- Header Autenticado -->
    <header class="sticky top-0 z-50 bg-dark-bg/95 backdrop-blur-sm border-b border-dark-border">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

        <div class="flex items-center gap-6">
          <router-link to="/" class="flex items-center gap-2.5 hover:opacity-90 transition-opacity" @click="mobileOpen = false">
            <BrandLogo size="md" />
            <BrandName class="text-[15px]" />
          </router-link>

          <nav class="hidden md:flex items-center gap-6 text-xs font-medium text-neutral-400 border-l border-dark-border pl-6">
            <router-link to="/demonstracao" class="hover:text-ice transition-colors">Demonstração</router-link>
            <router-link to="/como-funciona" class="hover:text-ice transition-colors">Como funciona</router-link>
            <router-link to="/conceitos" class="hover:text-ice transition-colors">Conceitos</router-link>
            <router-link to="/downloads" class="hover:text-ice transition-colors">Downloads</router-link>
            <router-link
              to="/environments"
              class="px-3 py-1.5 rounded-[2px] transition-colors font-mono text-[11px] uppercase tracking-wider"
              :class="$route.name === 'environments' || $route.name === 'create-environment'
                ? 'bg-brand-500/10 text-brand-400 border border-brand-500/40'
                : 'text-neutral-400 hover:text-ice border border-transparent'"
            >
              Meus Ambientes
            </router-link>
          </nav>
        </div>

        <div class="flex items-center gap-3">
          <div v-if="authStore.user" class="hidden sm:block text-right">
            <span class="block text-xs font-semibold text-ice">{{ authStore.user.name }}</span>
            <span class="block text-[10px] text-neutral-500 font-mono">{{ authStore.user.email }}</span>
          </div>

          <Button variant="secondary" size="sm" class="hidden sm:inline-flex" @click="handleLogout">
            Sair
          </Button>

          <button
            type="button"
            class="md:hidden p-2 border border-dark-border bg-dark-surface text-neutral-300 hover:text-ice hover:border-dark-strong rounded-[2px] transition-colors"
            :aria-expanded="mobileOpen"
            aria-label="Abrir menu de navegação"
            @click="mobileOpen = !mobileOpen"
          >
            <X v-if="mobileOpen" class="w-4 h-4" />
            <Menu v-else class="w-4 h-4" />
          </button>
        </div>

      </div>

      <!-- Mobile Navigation Drawer -->
      <div v-if="mobileOpen" class="md:hidden border-t border-dark-border bg-dark-bg">
        <nav class="px-4 py-4 space-y-1 text-sm">
          <router-link
            to="/environments"
            class="block px-3 py-2.5 font-mono text-xs uppercase tracking-wider rounded-[2px]"
            :class="$route.name === 'environments' || $route.name === 'create-environment'
              ? 'bg-brand-500/10 text-brand-400 border border-brand-500/40'
              : 'text-neutral-300 hover:text-ice hover:bg-dark-surface'"
            @click="mobileOpen = false"
          >
            Meus Ambientes
          </router-link>
          <router-link to="/demonstracao" class="block px-3 py-2.5 text-neutral-300 hover:text-ice hover:bg-dark-surface rounded-[2px]" @click="mobileOpen = false">
            Demonstração
          </router-link>
          <router-link to="/como-funciona" class="block px-3 py-2.5 text-neutral-300 hover:text-ice hover:bg-dark-surface rounded-[2px]" @click="mobileOpen = false">
            Como funciona
          </router-link>
          <router-link to="/conceitos" class="block px-3 py-2.5 text-neutral-300 hover:text-ice hover:bg-dark-surface rounded-[2px]" @click="mobileOpen = false">
            Conceitos
          </router-link>
          <router-link to="/downloads" class="block px-3 py-2.5 text-neutral-300 hover:text-ice hover:bg-dark-surface rounded-[2px]" @click="mobileOpen = false">
            Downloads
          </router-link>

          <div class="pt-3 mt-3 border-t border-dark-border space-y-3 sm:hidden">
            <div v-if="authStore.user" class="px-3">
              <span class="block text-xs font-semibold text-ice">{{ authStore.user.name }}</span>
              <span class="block text-[10px] text-neutral-500 font-mono">{{ authStore.user.email }}</span>
            </div>
            <Button variant="secondary" size="sm" full-width @click="handleLogout">
              Sair
            </Button>
          </div>
        </nav>
      </div>
    </header>

    <!-- Conteúdo Principal Protegido -->
    <main class="flex-grow py-10 lg:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <router-view />
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { Menu, X } from 'lucide-vue-next';
import BrandLogo from '@/components/branding/BrandLogo.vue';
import BrandName from '@/components/branding/BrandName.vue';
import Button from '@/components/ui/Button.vue';
import Footer from '@/components/landing/Footer.vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const router = useRouter();
const mobileOpen = ref(false);

function handleLogout() {
  mobileOpen.value = false;
  authStore.logout();
  router.push('/login');
}
</script>
