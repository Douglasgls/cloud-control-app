<template>
  <div v-if="environment" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-fadeIn">
    <div class="w-full max-w-lg bg-dark-card border border-red-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-red-500/10 space-y-6">
      
      <!-- Header do Modal -->
      <div class="text-center space-y-2">
        <div class="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mx-auto">
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-white font-sans">Excluir Ambiente</h3>
        <p class="text-xs text-slate-400 font-sans">
          Esta ação é <span class="text-red-400 font-semibold">permanente e irreversível</span>.
        </p>
      </div>

      <!-- Erro da API -->
      <div v-if="errorMessage" class="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-xs text-red-400 font-sans">
        {{ errorMessage }}
      </div>

      <!-- Alerta de bloqueio de colar -->
      <div v-if="pasteAttempted" class="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-xs text-amber-300 font-sans flex items-center gap-2 animate-fadeIn">
        <svg class="w-4 h-4 text-amber-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span>A colagem (Ctrl+V) está bloqueada. Por favor, digite o nome manualmente.</span>
      </div>

      <!-- Instrução de Validação Manual -->
      <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
        <p class="text-xs text-slate-300 font-sans leading-relaxed">
          Para confirmar a exclusão, digite o nome exato do ambiente no campo abaixo:
        </p>
        <div class="bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-center select-none" @copy.prevent @cut.prevent>
          <span class="text-sm font-bold text-red-400 font-sans tracking-wide select-none pointer-events-none">
            {{ environment.name }}
          </span>
        </div>
      </div>

      <!-- Campo de Confirmação com Bloqueios de Copiar/Colar -->
      <form class="space-y-4" @submit.prevent="handleConfirmDelete">
        <div class="space-y-1.5">
          <label for="confirm-name" class="block text-xs font-medium text-slate-300 font-sans">
            Digite o nome do ambiente para confirmar
          </label>
          <input
            id="confirm-name"
            v-model="typedName"
            type="text"
            autocomplete="off"
            placeholder="Digite o nome manualmente..."
            @paste.prevent="onPasteBlocked"
            @copy.prevent
            @cut.prevent
            @contextmenu.prevent
            class="w-full bg-slate-950 border border-slate-800 focus:border-red-500/80 focus:ring-2 focus:ring-red-500/20 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 font-sans transition-all duration-200 focus:outline-none"
          />
        </div>

        <div class="pt-2 flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            full-width
            size="md"
            :disabled="loading"
            @click="handleClose"
          >
            Cancelar
          </Button>

          <Button
            type="submit"
            variant="danger"
            full-width
            size="md"
            :disabled="!isNameMatched || loading"
            :loading="loading"
          >
            Confirmar Exclusão
          </Button>
        </div>
      </form>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import Button from '@/components/ui/Button.vue';
import { environmentApi } from '@/services/api/environmentApi';
import type { EnvironmentSummary } from '@/types/environment';

const props = defineProps<{
  environment: EnvironmentSummary | null;
}>();

const emit = defineEmits(['close', 'deleted']);

const typedName = ref('');
const loading = ref(false);
const errorMessage = ref('');
const pasteAttempted = ref(false);

const isNameMatched = computed(() => {
  if (!props.environment) return false;
  return typedName.value.trim() === props.environment.name.trim();
});

function onPasteBlocked() {
  pasteAttempted.value = true;
  setTimeout(() => {
    pasteAttempted.value = false;
  }, 4000);
}

function handleClose() {
  typedName.value = '';
  errorMessage.value = '';
  pasteAttempted.value = false;
  emit('close');
}

async function handleConfirmDelete() {
  if (!props.environment || !isNameMatched.value) return;

  loading.value = true;
  errorMessage.value = '';

  try {
    await environmentApi.delete(props.environment.environment_id);
    emit('deleted', props.environment.environment_id);
    handleClose();
  } catch (err: any) {
    if (err.response?.status === 403) {
      errorMessage.value = 'Você não tem permissão para excluir este ambiente.';
    } else if (err.response?.status === 404) {
      errorMessage.value = 'Ambiente não encontrado ou já excluído.';
    } else {
      errorMessage.value = err.message || 'Ocorreu um erro ao tentar excluir o ambiente. Tente novamente.';
    }
  } finally {
    loading.value = false;
  }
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
