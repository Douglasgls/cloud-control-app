<template>
  <div>
    <HeroSection />
    <InteractiveDemo />
    <ConceptsSection />
    <ArchitectureDiagram />
  </div>
</template>

<script setup lang="ts">
import { onMounted, watch, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import HeroSection from '@/components/landing/HeroSection.vue';
import InteractiveDemo from '@/components/landing/InteractiveDemo.vue';
import ConceptsSection from '@/components/landing/ConceptsSection.vue';
import ArchitectureDiagram from '@/components/landing/ArchitectureDiagram.vue';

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
