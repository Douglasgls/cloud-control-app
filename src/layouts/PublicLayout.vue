<template>
  <div class="min-h-screen flex flex-col bg-dark-bg text-ice font-sans selection:bg-brand-500 selection:text-dark-bg">
    <Navbar />
    <main class="flex-grow">
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/landing/Navbar.vue';
import Footer from '@/components/landing/Footer.vue';
</script>
