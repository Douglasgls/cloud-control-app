<template>
  <div v-if="token" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
    <div class="w-full max-w-2xl bg-dark-card border border-brand-500/50 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-brand-500/10 space-y-6">

      
      <!-- Header do Modal -->
      <div class="text-center space-y-2">
        <div class="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 class="text-2xl font-bold text-white">Environment criado com sucesso!</h3>
        <p class="text-xs text-slate-400 font-sans">
          Ambiente: <span class="text-white font-semibold">{{ environmentName }}</span>
        </p>
      </div>

      <!-- Alerta Importante -->
      <div class="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 text-xs text-amber-300 font-sans flex items-start gap-3">
        <svg class="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <div>
          <strong class="block text-amber-200 font-semibold mb-0.5">Atenção extrema:</strong>
          Este token de instalação será exibido <span class="underline font-bold">apenas uma única vez</span>. Guarde-o em um local seguro. Ele não poderá ser recuperado posteriormente.
        </div>
      </div>

      <!-- Caixa do Token -->
      <div class="space-y-2">
        <label class="block text-xs font-medium text-slate-300 font-mono">Token de Instalação</label>
        <div class="relative flex items-center">
          <input
            type="text"
            readonly
            :value="token"
            class="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-xs font-mono text-emerald-400 select-all pr-28 focus:outline-none focus:border-brand-500"
          />
          <button
            type="button"
            :class="[
              'absolute right-2 px-3 py-1.5 rounded-lg text-xs font-semibold font-sans transition-all duration-200 flex items-center gap-1.5',
              copied ? 'bg-emerald-500 text-white' : 'bg-brand-500 hover:bg-brand-accent text-white shadow'
            ]"
            @click="copyToken"
          >
            <template v-if="copied">
              <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Token copiado!
            </template>
            <template v-else>
              <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copiar token
            </template>
          </button>
        </div>
      </div>

      <!-- Quick Run & Download Guide -->
      <div class="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-xs font-mono font-bold text-slate-200 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-brand-400"></span>
            Comando de Instalação Rápida (Linux / Proxmox VE)
          </span>
          <a :href="linuxDownloadUrl" target="_blank" rel="noopener" class="text-[11px] text-brand-400 hover:underline flex items-center gap-1 font-sans">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Baixar Agent (.zip)
          </a>
        </div>
        <div class="relative group">
          <pre class="bg-slate-900 border border-slate-800/80 rounded-lg p-3 text-[11px] font-mono text-slate-300 overflow-x-auto selection:bg-brand-500 selection:text-white"><code>wget -O client-linux.zip {{ linuxDownloadUrl }} && unzip -o client-linux.zip -d /opt/cloud-client && cd /opt/cloud-client && ./cloud-client --token="{{ token }}"</code></pre>
          <button
            type="button"
            @click="copyCommand"
            class="absolute top-2 right-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-2 py-1 rounded text-[10px] font-mono flex items-center gap-1 transition-colors border border-slate-700"
          >
            <template v-if="commandCopied">
              <span class="text-emerald-400">Copiado!</span>
            </template>
            <template v-else>
              <span>Copiar</span>
            </template>
          </button>
        </div>
      </div>

      <!-- Feedback pós cópia -->
      <div v-if="copied || commandCopied" class="text-center text-xs text-emerald-400 font-mono animate-fadeIn">
        ✓ Informação copiada para a área de transferência.
      </div>

      <!-- Ação de Conclusão -->
      <div class="pt-2">
        <Button variant="primary" full-width size="lg" @click="handleComplete">
          Concluir e Ir para Ambientes
        </Button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Button from '@/components/ui/Button.vue';
import { BRANDING } from '@/config/branding';

const props = defineProps<{
  token: string | null;
  environmentName: string;
}>();

const emit = defineEmits(['close']);

const copied = ref(false);
const commandCopied = ref(false);
const linuxDownloadUrl = BRANDING.links.downloads.linuxAgent;

async function copyToken() {
  if (!props.token) return;
  try {
    await navigator.clipboard.writeText(props.token);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2500);
  } catch (err) {
    console.error('Falha ao copiar token:', err);
  }
}

async function copyCommand() {
  if (!props.token) return;
  const cmd = `wget -O client-linux.zip ${linuxDownloadUrl} && unzip -o client-linux.zip -d /opt/cloud-client && cd /opt/cloud-client && ./cloud-client --token="${props.token}"`;
  try {
    await navigator.clipboard.writeText(cmd);
    commandCopied.value = true;
    setTimeout(() => {
      commandCopied.value = false;
    }, 2500);
  } catch (err) {
    console.error('Falha ao copiar comando:', err);
  }
}

function handleComplete() {
  copied.value = false;
  commandCopied.value = false;
  emit('close');
}
</script>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.98); }
  to { opacity: 1; transform: scale(1); }
}

.animate-fadeIn {
  animation: fadeIn 0.2s ease-out forwards;
}
</style>
