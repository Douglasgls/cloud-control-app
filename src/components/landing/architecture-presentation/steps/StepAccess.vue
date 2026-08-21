<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        ✓ Acesso autorizado
      </div>
      <span class="text-xs font-mono text-slate-400">04 / 06</span>
    </div>

    <div>
      <h3 class="text-2xl font-bold text-white mb-2">Escolha o que pode ser acessado</h3>
      <p class="text-slate-300 text-sm leading-relaxed max-w-xl">
        Quando você permite o acesso a um container, a infraestrutura prepara a conexão privada e associa o token de autorização necessário.
      </p>
    </div>

    <!-- Representação Visual: FileGator -> Autorização -> Cloud -->
    <div class="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-6">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center text-center">
        <!-- Container LXC FileGator -->
        <div class="bg-slate-900 border border-emerald-500/40 p-4 rounded-xl space-y-2 flex flex-col items-center">
          <img :src="foldersImg" alt="FileGator" class="w-10 h-10 object-contain" />
          <span class="text-xs font-bold text-white block">FileGator (LXC 100)</span>
          <span class="text-[10px] text-emerald-400 font-mono">Chave Pública Registrada</span>
        </div>

        <!-- Gerando Token / Autorização -->
        <div class="flex flex-col items-center justify-center space-y-2">
          <div class="w-full h-0.5 bg-gradient-to-r from-emerald-500 via-sky-500 to-brand-500 relative flex items-center justify-center">
            <div class="absolute bg-brand-500 rounded-full w-2 h-2 animate-ping"></div>
          </div>
          <span class="text-[10px] font-mono text-brand-300 bg-brand-500/10 px-2.5 py-1 rounded border border-brand-500/30">
            Associação de Token →
          </span>
        </div>

        <!-- Cloud Orchestrator -->
        <div class="bg-dark-card border border-brand-500/40 p-4 rounded-xl space-y-2 flex flex-col items-center">
          <img :src="securityShieldImg" alt="Cloud" class="w-10 h-10 object-contain" />
          <span class="text-xs font-bold text-white block">Cloud Control</span>
          <span class="text-[10px] text-brand-400 font-mono">Guardião de Permissões</span>
        </div>
      </div>

      <!-- Token Visual de Exemplo -->
      <div class="bg-slate-900 border border-brand-500/40 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-brand-500/20 border border-brand-500/40 flex items-center justify-center text-brand-400 font-bold">
            🔑
          </div>
          <div>
            <span class="text-xs font-bold text-white block">Access Token Gerado (Exemplo)</span>
            <span class="text-[10px] text-slate-400">Token de permissão pronto para o cliente</span>
          </div>
        </div>

        <!-- Exemplo de Token Fake AXYZ13... -->
        <div class="font-mono text-xs font-bold text-brand-400 bg-slate-950 px-4 py-2 rounded-lg border border-brand-500/40 tracking-wider shadow">
          AXYZ13-TOKEN-89F2
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import securityShieldImg from '@/assets/images/security-shield-cloud.png';
import foldersImg from '@/assets/images/folders.png';
</script>
