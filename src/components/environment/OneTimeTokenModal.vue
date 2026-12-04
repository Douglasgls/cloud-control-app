<template>
  <div v-if="token" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
    <div class="w-full max-w-2xl bg-dark-card border border-dark-border border-t-2 border-t-brand-500 rounded-[2px] p-6 sm:p-8 space-y-6">

      <!-- Header -->
      <div class="text-center space-y-2">
        <div class="w-11 h-11 rounded-[2px] bg-brand-500/10 border border-brand-500/40 flex items-center justify-center text-brand-500 mx-auto">
          <Check class="w-5 h-5" />
        </div>
        <h3 class="text-xl font-bold text-ice">Environment criado com sucesso</h3>
        <p class="text-xs text-neutral-400 font-sans">
          Ambiente: <span class="text-ice font-semibold">{{ environmentName }}</span>
        </p>
      </div>

      <!-- Warning -->
      <div class="bg-amber-500/10 border border-amber-500/30 rounded-[2px] p-4 text-xs text-amber-300 font-sans flex items-start gap-3">
        <AlertTriangle class="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
        <div>
          <strong class="block text-amber-200 font-semibold mb-0.5">Visualização única.</strong>
          Guarde esta chave em local seguro; ela não pode ser recuperada.
        </div>
      </div>

      <!-- Token Box -->
      <div class="space-y-2">
        <label class="block text-xs font-mono uppercase tracking-wider text-neutral-400">Token de Instalação</label>
        <div class="relative flex items-center">
          <input
            type="text"
            readonly
            :value="token"
            class="w-full bg-dark-bg border border-dark-border rounded-[2px] px-4 py-3 text-xs font-mono text-brand-400 select-all pr-32 focus:outline-none focus:border-brand-500"
          />
          <button
            type="button"
            :class="[
              'absolute right-1.5 px-3 py-1.5 rounded-[2px] text-xs font-semibold font-sans transition-colors duration-150 flex items-center gap-1.5',
              copied ? 'bg-emerald-500 text-dark-bg' : 'bg-brand-500 hover:bg-brand-400 text-dark-bg'
            ]"
            @click="copyToken"
          >
            <Check v-if="copied" class="w-3.5 h-3.5" />
            <Copy v-else class="w-3.5 h-3.5" />
            <span>{{ copied ? 'Copiado' : 'Copiar token' }}</span>
          </button>
        </div>
      </div>

      <div v-if="copied" class="text-center text-xs text-emerald-400 font-mono">
        ✓ Token copiado para a área de transferência. Guarde-o com segurança.
      </div>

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
import { Check, Copy, AlertTriangle } from 'lucide-vue-next';
import Button from '@/components/ui/Button.vue';

const props = defineProps<{
  token: string | null;
  environmentName: string;
}>();

const emit = defineEmits(['close']);

const copied = ref(false);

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

function handleComplete() {
  copied.value = false;
  emit('close');
}
</script>
