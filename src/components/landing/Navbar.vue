<template>
  <header class="sticky top-0 z-50 bg-dark-bg/95 backdrop-blur-sm border-b border-dark-border">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <!-- Logo & Brand Name -->
      <router-link to="/" class="flex items-center gap-2.5 hover:opacity-90 transition-opacity" @click="mobileOpen = false">
        <BrandLogo size="md" />
        <BrandName class="text-[15px]" />
      </router-link>

      <!-- Desktop Nav Links -->
      <nav class="hidden md:flex items-center gap-7 text-xs font-medium text-neutral-400">
        <router-link to="/demonstracao" class="hover:text-ice transition-colors">Demonstração</router-link>
        <router-link to="/como-funciona" class="hover:text-ice transition-colors">Como funciona</router-link>
        <router-link to="/conceitos" class="hover:text-ice transition-colors">Conceitos</router-link>
        <router-link to="/downloads" class="hover:text-ice transition-colors">Downloads</router-link>
      </nav>

      <!-- Desktop Action Buttons + Mobile Toggle -->
      <div class="flex items-center gap-2.5">
        <div class="hidden sm:flex items-center gap-3">
          <template v-if="authStore.isAuthenticated">
            <router-link to="/environments">
              <Button variant="primary" size="sm">
                Meus Ambientes
              </Button>
            </router-link>
          </template>
          <template v-else>
            <router-link to="/login" class="text-xs font-medium text-neutral-300 hover:text-ice px-3 py-2 transition-colors">
              Entrar
            </router-link>
            <router-link to="/register">
              <Button variant="primary" size="sm">
                Criar conta
              </Button>
            </router-link>
          </template>
        </div>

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

        <div class="pt-3 mt-3 border-t border-dark-border flex flex-col gap-2 sm:hidden">
          <template v-if="authStore.isAuthenticated">
            <router-link to="/environments" @click="mobileOpen = false">
              <Button variant="primary" size="sm" full-width>
                Meus Ambientes
              </Button>
            </router-link>
          </template>
          <template v-else>
            <router-link to="/login" @click="mobileOpen = false">
              <Button variant="secondary" size="sm" full-width>
                Entrar
              </Button>
            </router-link>
            <router-link to="/register" @click="mobileOpen = false">
              <Button variant="primary" size="sm" full-width>
                Criar conta
              </Button>
            </router-link>
          </template>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Menu, X } from 'lucide-vue-next';
import BrandLogo from '@/components/branding/BrandLogo.vue';
import BrandName from '@/components/branding/BrandName.vue';
import Button from '@/components/ui/Button.vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const mobileOpen = ref(false);
</script>
