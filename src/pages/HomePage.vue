<template>
  <div>
    <HeroSection />
    <InteractiveDemo />
    <ArchitectureDiagram />
    <ConceptsSection />

    <!-- Bottom CTA Banner -->
    <section class="py-20 lg:py-24 bg-dark-bg">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative overflow-hidden bg-dark-surface border border-dark-border border-l-2 border-l-brand-500 rounded-[2px] px-8 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <!-- Subtle Geometric Watermark -->
          <img
            src="/lxc-connect-symbol.svg"
            alt=""
            aria-hidden="true"
            class="hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 h-48 w-auto opacity-[0.07] pointer-events-none select-none"
          />

          <div class="space-y-3 relative z-10 max-w-xl">
            <h2 class="text-2xl sm:text-3xl font-bold text-ice tracking-tight leading-tight">
              Conecte sua infraestrutura local<br />
              ao LXC Connect<span class="inline-block w-2 h-2 bg-brand-500 ml-1 align-baseline"></span>
            </h2>
            <p class="text-sm text-neutral-400">
              Acesse seus containers de qualquer lugar de forma segura.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3 relative z-10">
            <router-link to="/register">
              <Button variant="primary" size="lg" class="gap-2">
                Criar conta
                <ArrowRight class="w-4 h-4" />
              </Button>
            </router-link>
            <router-link to="/downloads">
              <Button variant="secondary" size="lg">
                Downloads
              </Button>
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted, watch, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { ArrowRight } from 'lucide-vue-next';
import HeroSection from '@/components/landing/HeroSection.vue';
import InteractiveDemo from '@/components/landing/InteractiveDemo.vue';
import ArchitectureDiagram from '@/components/landing/ArchitectureDiagram.vue';
import ConceptsSection from '@/components/landing/ConceptsSection.vue';
import Button from '@/components/ui/Button.vue';

const route = useRoute();

const scrollToSection = () => {
  if (route.meta.scrollTo) {
    nextTick(() => {
      const el = document.getElementById(route.meta.scrollTo as string);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
};

onMounted(scrollToSection);
watch(() => route.path, scrollToSection);
</script>
