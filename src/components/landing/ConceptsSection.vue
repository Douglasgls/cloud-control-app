<template>
  <section id="conceitos" class="py-20 bg-dark-bg border-b border-dark-border/40">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div class="text-center max-w-3xl mx-auto space-y-4 mb-16">
        <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Entenda os conceitos principais
        </h2>
        <p class="text-slate-400 text-base leading-relaxed">
          Tudo o que você precisa saber sobre a arquitetura do LXC Connect em poucos segundos.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <!-- Concept 1: Proxmox -->
        <Card hoverable class="space-y-4">
          <div class="w-11 h-11 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 font-bold text-sm">
            01
          </div>
          <h3 class="text-xl font-bold text-white">Proxmox VE</h3>
          <p class="text-sm text-slate-300 leading-relaxed font-sans">
            O servidor hypervisor local onde seus containers LXC e máquinas virtuais executam fisicamente.
          </p>
        </Card>

        <!-- Concept 2: Environment -->
        <Card hoverable class="space-y-4">
          <div class="w-11 h-11 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 font-bold text-sm">
            02
          </div>
          <h3 class="text-xl font-bold text-white">Environment</h3>
          <p class="text-sm text-slate-300 leading-relaxed font-sans">
            Uma infraestrutura específica registrada no LXC Connect (ex: Servidor de Homologação, Proxmox Casa, VPS).
          </p>
        </Card>

        <!-- Concept 3: Agent -->
        <Card hoverable class="space-y-4">
          <div class="w-11 h-11 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 font-bold text-sm">
            03
          </div>
          <h3 class="text-xl font-bold text-white">Agent</h3>
          <p class="text-sm text-slate-300 leading-relaxed font-sans">
            O software executado na sua rede local responsável por manter a comunicação segura de saída com o Cloud.
          </p>
        </Card>

        <!-- Concept 4: Container -->
        <Card hoverable class="space-y-4">
          <div class="w-11 h-11 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 font-bold text-sm">
            04
          </div>
          <h3 class="text-xl font-bold text-white">Container (LXC)</h3>
          <p class="text-sm text-slate-300 leading-relaxed font-sans">
            Ambiente de aplicação isolado rodando dentro do seu Proxmox (banco de dados, aplicações web, Docker, etc).
          </p>
        </Card>

        <!-- Concept 5: Client -->
        <Card hoverable class="space-y-4 md:col-span-2 lg:col-span-2">
          <div class="w-11 h-11 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 font-bold text-sm">
            05
          </div>
          <h3 class="text-xl font-bold text-white">Client (Dispositivo de Acesso)</h3>
          <p class="text-sm text-slate-300 leading-relaxed font-sans">
            O computador autorizado a se conectar aos serviços e containers publicados no seu ambiente através da rede privada.
          </p>
        </Card>

      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import Card from '@/components/ui/Card.vue';
</script>
