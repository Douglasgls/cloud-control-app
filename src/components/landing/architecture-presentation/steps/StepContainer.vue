<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        ✓ Container ativo
      </div>
      <span class="text-xs font-mono text-slate-400">03 / 06</span>
    </div>

    <div>
      <h3 class="text-2xl font-bold text-white mb-2">Crie seus containers</h3>
      <p class="text-slate-300 text-sm leading-relaxed max-w-xl">
        O Agent cria e prepara o container diretamente no seu servidor Proxmox local. Em seguida, ele sincroniza o inventário com a Cloud para que você possa gerenciar e liberar acessos remotos com 1 clique.
      </p>
    </div>

    <!-- Representação Visual: Criação 100% Local no Agent -> Container LXC -> Sincronização com a Cloud -->
    <div class="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4 font-sans">
      
      <!-- Nível 1: Agent Local (Execução 100% Local) -->
      <div class="flex items-center justify-between bg-slate-900 border-2 border-emerald-500/60 p-3.5 rounded-xl shadow-lg shadow-emerald-500/10">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold text-sm">
            ⚡
          </div>
          <div>
            <span class="text-xs font-bold text-white block">Agent Local Proxmox (proxmox-manager-api)</span>
            <span class="text-[10px] text-emerald-400 font-mono">POST /containers (Criação 100% Local via CLI/pct exec)</span>
          </div>
        </div>
        <span class="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-mono font-bold">
          Executando pct create ↓
        </span>
      </div>

      <!-- Conector Vertical -->
      <div class="flex justify-center">
        <div class="w-0.5 h-4 bg-emerald-500"></div>
      </div>

      <!-- Nível 2: LXC Container Criado e Provisionado -->
      <div class="bg-slate-900 border border-emerald-500/40 p-4 rounded-xl flex items-center justify-between">
        <div class="flex items-center gap-3">
          <img :src="foldersImg" alt="FileGator Folders" class="w-9 h-9 object-contain" />
          <div>
            <div class="flex items-center gap-2">
              <strong class="text-white text-sm">FileGator App</strong>
              <span class="text-[9px] font-mono text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">LXC 100</span>
            </div>
            <span class="text-[10px] text-slate-400 font-sans">Criado & Preparado no Servidor Proxmox Local</span>
          </div>
        </div>
        <span class="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/20 px-2.5 py-1 rounded border border-emerald-500/40">
          CONTAINER ATIVO ✓
        </span>
      </div>

      <!-- Conector de Sincronização com a Cloud -->
      <div class="flex justify-center">
        <div class="w-0.5 h-4 bg-gradient-to-b from-emerald-500 to-brand-500"></div>
      </div>

      <!-- Nível 3: Sincronização de Inventário na Cloud -->
      <div class="flex items-center justify-between bg-dark-card border border-brand-500/40 p-3.5 rounded-xl">
        <div class="flex items-center gap-3">
          <img :src="securityShieldImg" alt="Cloud" class="w-7 h-7 object-contain" />
          <div>
            <span class="text-xs font-bold text-white block">Proxmox Cloud</span>
            <span class="text-[10px] text-slate-400 font-mono">Inventário Sincronizado</span>
          </div>
        </div>
        <span class="text-[10px] text-brand-300 bg-brand-500/10 px-2.5 py-0.5 rounded font-mono border border-brand-500/30">
          Pronto para liberação de acesso com 1 clique ✓
        </span>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import securityShieldImg from '@/assets/images/security-shield-cloud.png';
import foldersImg from '@/assets/images/folders.png';
</script>
