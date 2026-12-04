<template>
  <div v-if="environment" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
    <div class="w-full max-w-lg bg-dark-card border border-dark-border border-t-2 border-t-red-600 rounded-[2px] p-6 sm:p-8 space-y-6">

      <!-- Header -->
      <div class="text-center space-y-2">
        <div class="w-11 h-11 rounded-[2px] bg-[#1B1010] border border-red-900/80 flex items-center justify-center text-red-400 mx-auto">
          <Trash2 class="w-5 h-5" />
        </div>
        <h3 class="text-xl font-bold text-ice font-sans">Excluir Ambiente</h3>
        <p class="text-xs text-neutral-400 font-sans">
          Esta ação é <span class="text-red-400 font-semibold">permanente e irreversível</span>.
        </p>
      </div>

      <!-- API Error -->
      <div v-if="errorMessage" class="bg-[#1B1010] border border-red-900/80 rounded-[2px] p-3 text-xs text-red-400 font-sans">
        {{ errorMessage }}
      </div>

      <!-- Paste blocked alert -->
      <div v-if="pasteAttempted" class="bg-amber-500/10 border border-amber-500/30 rounded-[2px] p-3 text-xs text-amber-300 font-sans flex items-center gap-2">
        <AlertTriangle class="w-4 h-4 text-amber-400 flex-shrink-0" />
        <span>A colagem (Ctrl+V) está bloqueada. Por favor, digite o nome manualmente.</span>
      </div>

      <!-- Manual Validation Instruction -->
      <div class="bg-dark-bg border border-dark-border rounded-[2px] p-4 space-y-3">
        <p class="text-xs text-neutral-300 font-sans leading-relaxed">
          Para confirmar a exclusão, digite o nome exato do ambiente no campo abaixo:
        </p>
        <div class="bg-dark-surface border border-dark-border rounded-[2px] p-2.5 text-center select-none" @copy.prevent @cut.prevent>
          <span class="text-sm font-bold text-red-400 font-mono tracking-wide select-none pointer-events-none">
            {{ environment.name }}
          </span>
        </div>
      </div>

      <!-- Confirmation Form -->
      <form class="space-y-4" @submit.prevent="handleConfirmDelete">
        <div class="space-y-1.5">
          <label for="confirm-name" class="block text-xs font-mono uppercase tracking-wider text-neutral-400">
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
            class="w-full bg-dark-bg border border-dark-border focus:border-red-500 rounded-[2px] px-3.5 py-2.5 text-sm text-ice placeholder-neutral-600 font-sans transition-colors duration-150 focus:outline-none"
          />
        </div>

        <div class="pt-2 flex items-center gap-3">
          <Button
            type="button"
            variant="secondary"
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
import { Trash2, AlertTriangle } from 'lucide-vue-next';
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
