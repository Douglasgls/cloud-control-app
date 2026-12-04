<template>
  <div class="space-y-6">
    <div class="space-y-2">
      <h3 class="text-2xl font-bold text-ice tracking-tight">Conexão P2P</h3>
      <p class="text-sm text-neutral-400 leading-relaxed max-w-2xl">
        Depois da autorização, o tráfego da aplicação não precisa passar pela Cloud. O cliente se conecta diretamente ao ambiente privado através da rede overlay P2P.
      </p>
    </div>

    <!-- Note Callout -->
    <div class="border-l-2 border-brand-500 pl-3.5 py-0.5 text-xs text-neutral-400">
      <strong class="text-ice font-semibold">Cloud:</strong> autorizou a sessão e está fora do caminho de dados. Tráfego pesado não passa por aqui.
    </div>

    <!-- Diagram -->
    <div class="bg-dark-bg border border-dark-border rounded-[2px] p-5">
      <div class="grid grid-cols-1 sm:grid-cols-11 items-center gap-3">
        <!-- Client App -->
        <div class="sm:col-span-4 bg-dark-card border border-dark-border rounded-[2px] p-4 flex items-center gap-3">
          <div class="w-8 h-8 bg-dark-surface border border-dark-border rounded-[2px] flex items-center justify-center text-neutral-400 flex-shrink-0">
            <Laptop class="w-4 h-4" />
          </div>
          <div>
            <div class="text-xs font-semibold text-ice">Client App</div>
            <div class="font-mono text-[10px] text-neutral-500">Dispositivo de acesso</div>
          </div>
        </div>

        <!-- Direct P2P Link -->
        <div class="sm:col-span-3 flex items-center justify-center relative py-2 sm:py-0">
          <div class="hidden sm:block absolute inset-x-0 h-[2px] bg-brand-500"></div>
          <span class="relative z-10 bg-brand-500 text-dark-bg font-mono text-[10px] font-bold px-2.5 py-1 rounded-[2px] whitespace-nowrap">
            Rede overlay P2P
          </span>
        </div>

        <!-- Private Environment -->
        <div class="sm:col-span-4 bg-[#1A120D] border border-brand-500/60 rounded-[2px] p-4 flex items-center gap-3">
          <div class="w-8 h-8 bg-brand-500 rounded-[2px] flex items-center justify-center text-dark-bg flex-shrink-0">
            <Cpu class="w-4 h-4" />
          </div>
          <div>
            <div class="text-xs font-semibold text-ice">Ambiente privado</div>
            <div class="font-mono text-[10px] text-neutral-400">Proxmox VE</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Laptop, Cpu } from 'lucide-vue-next';
</script>
