<template>
  <div class="space-y-6">
    <div class="space-y-2">
      <h3 class="text-2xl font-bold text-ice tracking-tight">Conecte o Agent</h3>
      <p class="text-sm text-neutral-400 leading-relaxed max-w-2xl">
        O Agent é instalado no seu servidor Proxmox e cria uma conexão de saída segura com a Cloud. Você não precisa expor o Proxmox diretamente para a internet.
      </p>
    </div>

    <!-- Diagram -->
    <div class="bg-dark-bg border border-dark-border rounded-[2px] p-5">
      <div class="grid grid-cols-1 sm:grid-cols-11 items-center gap-3">
        <!-- Agent -->
        <div class="sm:col-span-4 bg-dark-card border border-dark-border rounded-[2px] p-4 flex items-center gap-3">
          <div class="w-8 h-8 bg-dark-surface border border-dark-border rounded-[2px] flex items-center justify-center text-neutral-400 flex-shrink-0">
            <Cpu class="w-4 h-4" />
          </div>
          <div>
            <div class="text-xs font-semibold text-ice">Agent</div>
            <div class="font-mono text-[10px] text-neutral-500">Rede local</div>
          </div>
        </div>

        <!-- Connector -->
        <div class="sm:col-span-3 flex items-center justify-center relative py-2 sm:py-0">
          <div class="hidden sm:block absolute inset-x-0 border-t border-dashed border-dark-strong"></div>
          <span class="relative z-10 bg-dark-surface border border-dark-border px-2.5 py-1 font-mono text-[10px] text-neutral-400 rounded-[2px] whitespace-nowrap">
            Conexão de saída
          </span>
        </div>

        <!-- Cloud -->
        <div class="sm:col-span-4 bg-[#1A120D] border border-brand-500/60 rounded-[2px] p-4 flex items-center gap-3">
          <div class="w-8 h-8 bg-brand-500 rounded-[2px] flex items-center justify-center text-dark-bg flex-shrink-0">
            <Cloud class="w-4 h-4" />
          </div>
          <div>
            <div class="text-xs font-semibold text-ice">Cloud</div>
            <div class="font-mono text-[10px] text-neutral-400">LXC Connect</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Cpu, Cloud } from 'lucide-vue-next';
</script>
