<template>
  <div class="max-w-2xl mx-auto space-y-6 py-4">

    
    <!-- Navigation Back -->
    <router-link to="/environments" class="inline-flex items-center text-xs text-slate-400 hover:text-white transition-colors font-mono">
      <svg class="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      Voltar para Meus Ambientes
    </router-link>

    <!-- Card Principal -->
    <Card class="space-y-6">
      <div class="space-y-2">
        <h1 class="text-2xl font-extrabold text-white tracking-tight">Criar Environment</h1>
        <p class="text-xs text-slate-400 font-sans">
          Informe o nome do ambiente (ex: <i>Proxmox Casa</i>, <i>Servidor de Homologação</i>) para gerar seu token único de instalação do Agent.
        </p>
      </div>

      <!-- Error alert -->
      <div v-if="errorMessage" class="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-xs text-red-400 font-sans">
        {{ errorMessage }}
      </div>

      <!-- Form -->
      <form class="space-y-4" @submit.prevent="handleCreateEnvironment">
        <Input
          id="env-name"
          v-model="form.name"
          label="Nome do Ambiente"
          type="text"
          placeholder="Ex: Proxmox Casa"
          hint="Identificador do seu ambiente local"
          required
        />

        <div class="space-y-1.5 w-full">
          <label for="env-desc" class="block text-xs font-medium text-slate-300 font-sans">
            Descrição (opcional)
          </label>
          <textarea
            id="env-desc"
            v-model="form.description"
            rows="3"
            placeholder="Ex: Servidor de desenvolvimento localizado na rede local de casa"
            class="block w-full rounded-lg bg-slate-900/90 border border-slate-800 hover:border-slate-700 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 font-sans transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500"
          ></textarea>
        </div>

        <div class="pt-2 flex items-center gap-3">
          <router-link to="/environments" class="w-1/2">
            <Button variant="ghost" full-width size="lg">
              Cancelar
            </Button>
          </router-link>

          <Button
            type="submit"
            variant="primary"
            class="w-1/2"
            size="lg"
            :loading="loading"
          >
            Criar Environment
          </Button>
        </div>
      </form>
    </Card>

    <!-- Modal de Exibição Única do Token (Estado Efêmero) -->
    <OneTimeTokenModal
      v-if="createdToken"
      :token="createdToken"
      :environment-name="createdEnvironmentName"
      @close="handleModalClose"
    />

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Card from '@/components/ui/Card.vue';
import Input from '@/components/ui/Input.vue';
import Button from '@/components/ui/Button.vue';
import OneTimeTokenModal from '@/components/environment/OneTimeTokenModal.vue';
import { environmentApi } from '@/services/api/environmentApi';

const router = useRouter();

const form = ref({
  name: '',
  description: '',
});

const loading = ref(false);
const errorMessage = ref('');

// Estado estritamente efêmero em memória para o modal pós-criação
const createdToken = ref<string | null>(null);
const createdEnvironmentName = ref('');

async function handleCreateEnvironment() {
  errorMessage.value = '';
  
  if (!form.value.name.trim()) {
    errorMessage.value = 'O nome do ambiente é obrigatório.';
    return;
  }

  loading.value = true;

  try {
    const res = await environmentApi.create({
      name: form.value.name.trim(),
      description: form.value.description.trim() || undefined,
    });

    // Guardar o token SOMENTE em memória para exibição imediata no modal
    createdEnvironmentName.value = res.name;
    createdToken.value = res.environment_token;
  } catch (err: any) {
    errorMessage.value = err.message || 'Falha ao criar ambiente.';
  } finally {
    loading.value = false;
  }
}

function handleModalClose() {
  // Limpar a memória imediatamente ao fechar o modal
  createdToken.value = null;
  createdEnvironmentName.value = '';
  router.push('/environments');
}
</script>
