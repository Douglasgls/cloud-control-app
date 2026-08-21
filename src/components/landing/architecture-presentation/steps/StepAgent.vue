<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        ✓ Agent conectado
      </div>
      <span class="text-xs font-mono text-slate-400">02 / 06</span>
    </div>

    <div>
      <h3 class="text-2xl font-bold text-white mb-2">Conecte o Agent</h3>
      <p class="text-slate-300 text-sm leading-relaxed max-w-xl">
        O Agent é instalado no seu servidor Proxmox e cria uma conexão de saída segura com a Cloud. Você não precisa expor o Proxmox diretamente para a internet.
      </p>
    </div>

    <!-- Representação Visual -->
    <div class="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 relative overflow-hidden">
      <!-- Cloud -->
      <div class="flex flex-col items-center space-y-2 text-center">
        <div class="w-16 h-16 rounded-2xl bg-dark-card border border-brand-500/40 flex items-center justify-center p-2 shadow-lg">
          <img :src="securityShieldImg" alt="Cloud" class="w-10 h-10 object-contain" />
        </div>
        <span class="text-xs font-bold text-white">Proxmox Cloud</span>
        <span class="text-[10px] text-slate-400 font-mono">Control Plane</span>
      </div>

      <!-- Conector Outbound TLS -->
      <div class="flex flex-col items-center gap-1.5">
        <span class="text-[10px] font-mono text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
          Outbound TLS (Saída)
        </span>
        <div class="w-0.5 sm:w-32 h-12 sm:h-0.5 bg-gradient-to-b sm:bg-gradient-to-r from-brand-500 to-emerald-500 relative flex items-center justify-center">
          <div class="absolute bg-emerald-400 rounded-full w-2 h-2 animate-ping"></div>
        </div>
        <span class="text-[9px] text-slate-400 font-mono">Sem portas abertas no roteador</span>
      </div>

      <!-- Agent Local -->
      <div class="flex flex-col items-center space-y-2 text-center">
        <div class="w-16 h-16 rounded-2xl bg-slate-900 border-2 border-emerald-500/60 flex items-center justify-center p-2 shadow-lg shadow-emerald-500/10">
          <svg class="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
        <span class="text-xs font-bold text-white">Agent Local</span>
        <span class="text-[10px] text-emerald-400 font-mono">Servidor Proxmox VE</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import securityShieldImg from '@/assets/images/security-shield-cloud.png';
</script>
