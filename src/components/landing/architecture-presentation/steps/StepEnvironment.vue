<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-mono font-bold">
        <span class="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
        ✓ Ambiente criado
      </div>
      <span class="text-xs font-mono text-slate-400">01 / 06</span>
    </div>

    <div>
      <h3 class="text-2xl font-bold text-white mb-2">Crie seu ambiente</h3>
      <p class="text-slate-300 text-sm leading-relaxed max-w-xl">
        Um ambiente representa sua infraestrutura privada conectada à Cloud. Você pode criar ambientes diferentes para servidores, laboratórios ou outras infraestruturas.
      </p>
    </div>

    <!-- Representação Visual -->
    <div class="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 relative overflow-hidden">
      <!-- Usuário -->
      <div class="flex flex-col items-center space-y-2 text-center">
        <div class="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center p-2 shadow-lg">
          <img :src="computadorImg" alt="Usuário" class="w-10 h-10 object-contain" />
        </div>
        <span class="text-xs font-bold text-white">Usuário</span>
        <span class="text-[10px] text-slate-400 font-mono">Conta Cloud Control</span>
      </div>

      <!-- Conector Animado -->
      <div class="flex flex-col sm:flex-row items-center gap-2">
        <div class="w-0.5 sm:w-24 h-12 sm:h-0.5 bg-gradient-to-b sm:bg-gradient-to-r from-sky-500 to-brand-500 relative flex items-center justify-center">
          <div class="absolute bg-brand-500 rounded-full w-2 h-2 animate-ping"></div>
        </div>
        <span class="text-[10px] font-mono text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded border border-brand-500/20">
          Registrando...
        </span>
      </div>

      <!-- Cloud -->
      <div class="flex flex-col items-center space-y-2 text-center">
        <div class="w-16 h-16 rounded-2xl bg-dark-card border-2 border-brand-500/60 flex items-center justify-center p-2 shadow-lg shadow-brand-500/10">
          <img :src="securityShieldImg" alt="Cloud" class="w-10 h-10 object-contain" />
        </div>
        <span class="text-xs font-bold text-white">Cloud Control</span>
        <span class="text-[10px] text-brand-400 font-mono">Ambiente Isolado</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import computadorImg from '@/assets/images/computador.png';
import securityShieldImg from '@/assets/images/security-shield-cloud.png';
</script>
