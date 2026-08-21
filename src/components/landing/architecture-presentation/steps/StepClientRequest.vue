<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        ✓ Identidade validada
      </div>
      <span class="text-xs font-mono text-slate-400">05 / 06</span>
    </div>

    <div>
      <h3 class="text-2xl font-bold text-white mb-2">O cliente solicita acesso</h3>
      <p class="text-slate-300 text-sm leading-relaxed max-w-xl">
        O usuário fornece seu token de autorização no Client App. A Cloud verifica a chave e confirma se aquela conexão tem permissão para acessar o ambiente.
      </p>
    </div>

    <!-- Representação Visual: Client -> Envia Token AXYZ13... -> Cloud -> Validação -> Autorizado -->
    <div class="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-6">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center text-center">
        <!-- Client Notebook -->
        <div class="bg-slate-900 border border-sky-500/40 p-4 rounded-xl space-y-2 flex flex-col items-center">
          <img :src="computadorImg" alt="Notebook" class="w-12 h-12 object-contain" />
          <span class="text-xs font-bold text-white block">Notebook (4G / Rua)</span>
          <span class="text-[10px] text-sky-400 font-mono font-bold bg-sky-950 px-2 py-0.5 rounded border border-sky-500/30">
            Token: AXYZ13-TOKEN-89F2
          </span>
        </div>

        <!-- Envio & Validação na Cloud -->
        <div class="flex flex-col items-center justify-center space-y-2">
          <span class="text-[10px] font-mono text-sky-300 bg-sky-950 px-2.5 py-1 rounded border border-sky-500/40 font-bold shadow">
            Enviando Token: AXYZ13... ➔
          </span>
          <div class="w-full h-0.5 bg-gradient-to-r from-sky-500 via-brand-500 to-emerald-500 relative flex items-center justify-center">
            <div class="absolute bg-emerald-400 rounded-full w-2 h-2 animate-ping"></div>
          </div>
          <span class="text-[10px] text-slate-400 font-mono">Checando permissão na Cloud</span>
        </div>

        <!-- Cloud Resposta Autorizada -->
        <div class="bg-dark-card border-2 border-emerald-500/60 p-4 rounded-xl space-y-2 flex flex-col items-center shadow-lg shadow-emerald-500/10">
          <img :src="securityShieldImg" alt="Cloud" class="w-12 h-12 object-contain" />
          <span class="text-xs font-bold text-white block">Cloud Control</span>
          <span class="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/20 px-2.5 py-0.5 rounded border border-emerald-500/40">
            ✓ TOKEN AXYZ13... AUTORIZADO
          </span>
        </div>
      </div>

      <!-- Aviso Didático -->
      <div class="bg-brand-500/10 border border-brand-500/30 p-3.5 rounded-xl text-xs text-slate-300 text-center font-sans">
        <strong class="text-white">Autenticação Concluída:</strong> A Cloud validou o token <code class="text-brand-400 font-bold">AXYZ13-TOKEN-89F2</code> e abre a ponte para o tráfego direto de dados na próxima etapa.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import computadorImg from '@/assets/images/computador.png';
import securityShieldImg from '@/assets/images/security-shield-cloud.png';
</script>
