<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
        <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
        ⚡ Conexão direta
      </div>
      <span class="text-xs font-mono text-slate-400">06 / 06</span>
    </div>

    <div>
      <h3 class="text-2xl font-bold text-white mb-2">A conexão fica direta</h3>
      <p class="text-slate-300 text-sm leading-relaxed max-w-xl">
        Depois da autorização, o tráfego da aplicação não precisa passar pela Cloud. O cliente se conecta diretamente ao ambiente privado através da rede overlay P2P.
      </p>
    </div>

    <!-- Representação Visual Completa com Continuidade da Infraestrutura -->
    <div class="bg-slate-950 border-2 border-emerald-500/50 rounded-2xl p-6 space-y-6 shadow-xl shadow-emerald-500/10">
      
      <!-- Topo: Cloud Fora da Rota de Dados (Apenas Autorizou) -->
      <div class="flex items-center justify-center">
        <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex items-center gap-3 opacity-60">
          <img :src="securityShieldImg" alt="Cloud" class="w-6 h-6 object-contain grayscale" />
          <div class="text-left font-mono">
            <span class="text-xs text-slate-400 block font-bold">Cloud Control (Plano de Controle)</span>
            <span class="text-[10px] text-slate-500">Autorizou a sessão • Fora do caminho de dados</span>
          </div>
        </div>
      </div>

      <!-- Seta Desconectada da Cloud -->
      <div class="flex justify-center -my-2">
        <span class="text-[10px] font-mono text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
          ✖ Tráfego pesado não passa por aqui
        </span>
      </div>

      <!-- Caminho Direto de Dados P2P: Cliente -> LXC FileGator -->
      <div class="bg-emerald-950/80 border-2 border-emerald-500/80 rounded-2xl p-5 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        
        <!-- Cliente Notebook -->
        <div class="flex items-center gap-3 text-white font-bold text-xs font-mono flex-shrink-0">
          <div class="w-12 h-12 rounded-xl bg-slate-900 border border-sky-500/50 flex items-center justify-center p-1.5 shadow">
            <img :src="computadorImg" alt="Notebook" class="w-9 h-9 object-contain" />
          </div>
          <div>
            <span class="block text-white">Notebook</span>
            <span class="text-[10px] text-sky-400 font-normal">Cliente (4G / Rua)</span>
          </div>
        </div>

        <!-- Túnel Direto P2P Animado -->
        <div class="w-full flex-grow flex items-center justify-center relative my-2 md:my-0">
          <div class="w-full h-2 bg-gradient-to-r from-sky-400 via-emerald-400 to-emerald-500 rounded-full relative overflow-hidden">
            <div class="absolute inset-y-0 bg-white w-1/3 animate-flow-line rounded-full"></div>
          </div>
          <div class="absolute bg-emerald-900 text-emerald-300 border border-emerald-400 px-3 py-1 rounded-full text-[10px] font-bold font-mono shadow-xl flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            TÚNEL MESH P2P DIRETO
          </div>
        </div>

        <!-- Servidor Proxmox / Container FileGator -->
        <div class="flex items-center gap-3 text-white font-bold text-xs font-mono flex-shrink-0">
          <div class="w-12 h-12 rounded-xl bg-slate-900 border border-emerald-500/60 flex items-center justify-center p-1.5 shadow">
            <img :src="foldersImg" alt="FileGator" class="w-9 h-9 object-contain" />
          </div>
          <div>
            <span class="block text-white">FileGator App</span>
            <span class="text-[10px] text-emerald-400 font-normal">LXC 100 em Casa</span>
          </div>
        </div>

      </div>

      <!-- Resumo do Clímax -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
        <div class="bg-slate-900 p-3 rounded-xl border border-slate-800 text-slate-300">
          <span class="text-brand-400 font-bold block mb-0.5">Cloud = Coordena & Autoriza</span>
          Garante a segurança e gerencia identidades.
        </div>
        <div class="bg-emerald-950/60 p-3 rounded-xl border border-emerald-500/40 text-emerald-300">
          <span class="text-emerald-400 font-bold block mb-0.5">P2P Overlay = Transporta Dados</span>
          Transferência direta de arquivos sem intermediários.
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import computadorImg from '@/assets/images/computador.png';
import securityShieldImg from '@/assets/images/security-shield-cloud.png';
import foldersImg from '@/assets/images/folders.png';
</script>
