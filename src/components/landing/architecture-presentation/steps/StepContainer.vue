<template>
  <div class="space-y-6">
    <div class="space-y-2">
      <h3 class="text-2xl font-bold text-ice tracking-tight">Crie seus containers</h3>
      <p class="text-sm text-neutral-400 leading-relaxed max-w-2xl">
        O Agent cria e prepara o container diretamente no seu servidor Proxmox local. Em seguida, sincroniza o inventário com a Cloud para liberar acessos remotos com 1 clique.
      </p>
    </div>

    <!-- Diagram -->
    <div class="bg-dark-bg border border-dark-border rounded-[2px] p-5 space-y-3">
      <div class="grid grid-cols-1 sm:grid-cols-11 items-center gap-3">
        <!-- Agent Local -->
        <div class="sm:col-span-4 bg-dark-card border border-dark-border rounded-[2px] p-4 flex items-center gap-3">
          <div class="w-8 h-8 bg-dark-surface border border-dark-border rounded-[2px] flex items-center justify-center text-neutral-400 flex-shrink-0">
            <Terminal class="w-4 h-4" />
          </div>
          <div>
            <div class="text-xs font-semibold text-ice">Agent Proxmox</div>
            <div class="font-mono text-[10px] text-neutral-500">pct create local</div>
          </div>
        </div>

        <!-- Connector -->
        <div class="sm:col-span-3 flex items-center justify-center relative py-2 sm:py-0">
          <div class="hidden sm:block absolute inset-x-0 border-t border-dashed border-dark-strong"></div>
          <span class="relative z-10 bg-dark-surface border border-dark-border px-2.5 py-1 font-mono text-[10px] text-neutral-400 rounded-[2px] whitespace-nowrap">
            Sincroniza inventário
          </span>
        </div>

        <!-- Container LXC -->
        <div class="sm:col-span-4 bg-[#1A120D] border border-brand-500/60 rounded-[2px] p-4 flex items-center gap-3">
          <div class="w-8 h-8 bg-brand-500 rounded-[2px] flex items-center justify-center text-dark-bg flex-shrink-0">
            <Boxes class="w-4 h-4" />
          </div>
          <div>
            <div class="text-xs font-semibold text-ice">FileGator App</div>
            <div class="font-mono text-[10px] text-neutral-400">LXC 100 · Ativo</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Terminal, Boxes } from 'lucide-vue-next';
</script>
