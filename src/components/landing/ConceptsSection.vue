<template>
  <section id="conceitos" class="scroll-mt-16 py-20 lg:py-24 bg-dark-bg border-b border-dark-border">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">

      <!-- Section Header -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-3 font-mono text-[11px] uppercase tracking-[0.16em] text-brand-500 pt-2">
          03 / Conceitos
        </div>
        <div class="lg:col-span-9 space-y-3">
          <h2 class="text-3xl sm:text-4xl font-bold text-ice tracking-tight leading-tight">
            Entenda os conceitos principais
          </h2>
          <p class="text-sm sm:text-base text-neutral-400 max-w-2xl">
            Tudo o que você precisa saber sobre a arquitetura do LXC Connect em poucos segundos.
          </p>
        </div>
      </div>

      <!-- Hairline Tabular Concept List -->
      <div class="border-t border-b border-dark-border divide-y divide-dark-border">
        <div
          v-for="concept in concepts"
          :key="concept.number"
          class="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-7 px-3 -mx-3 transition-colors duration-150 hover:bg-dark-surface items-center"
        >
          <!-- Number -->
          <div class="md:col-span-2 font-mono text-xs text-neutral-600 group-hover:text-brand-500 transition-colors">
            {{ concept.number }}
          </div>

          <!-- Icon + Title -->
          <div class="md:col-span-4 flex items-center gap-3">
            <component :is="concept.icon" class="w-4 h-4 text-brand-500 flex-shrink-0" />
            <h3 class="text-base font-semibold text-ice">
              {{ concept.title }}
            </h3>
          </div>

          <!-- Description -->
          <p class="md:col-span-6 text-sm text-neutral-400 leading-relaxed">
            {{ concept.description }}
          </p>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { Cpu, Network, Cloud, Box, Laptop } from 'lucide-vue-next';

const concepts = [
  {
    number: '01',
    icon: Cpu,
    title: 'Proxmox VE',
    description: 'O servidor hypervisor local onde seus containers LXC e máquinas virtuais executam fisicamente.',
  },
  {
    number: '02',
    icon: Network,
    title: 'Environment',
    description: 'Uma infraestrutura específica registrada no LXC Connect (ex: Servidor de Homologação, Proxmox Casa, VPS).',
  },
  {
    number: '03',
    icon: Cloud,
    title: 'Agent',
    description: 'O software executado na sua rede local responsável por manter a comunicação segura de saída com o Cloud.',
  },
  {
    number: '04',
    icon: Box,
    title: 'Container (LXC)',
    description: 'Ambiente de aplicação isolado rodando dentro do seu Proxmox (banco de dados, aplicações web, Docker, etc).',
  },
  {
    number: '05',
    icon: Laptop,
    title: 'Client (Dispositivo de Acesso)',
    description: 'O computador autorizado a se conectar aos serviços e containers publicados no seu ambiente através da rede privada.',
  },
];
</script>
