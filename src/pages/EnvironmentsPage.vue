<template>
  <div class="space-y-8">
    
    <!-- Header Section -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-dark-border/60 pb-6">
      <div>
        <h1 class="text-3xl font-extrabold text-white tracking-tight">Meus Ambientes</h1>
        <p class="text-sm text-slate-400 font-sans mt-1">
          Gerencie e crie novos Environments para conectar suas infraestruturas Proxmox VE.
        </p>
      </div>

      <router-link to="/environments/new">
        <Button variant="primary" size="md">
          <svg class="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Criar Novo Ambiente
        </Button>
      </router-link>
    </div>

    <!-- Error Alert -->
    <div v-if="errorMessage" class="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-xs text-red-400 font-sans">
      {{ errorMessage }}
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in 3" :key="i" class="h-44 bg-slate-900/60 rounded-xl border border-slate-800 animate-pulse"></div>
    </div>

    <!-- Empty State -->
    <div v-else-if="environments.length === 0" class="text-center py-16 bg-slate-950 border border-slate-800/80 rounded-2xl space-y-4">
      <div class="w-16 h-16 rounded-full bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400 mx-auto">
        <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      </div>
      <div class="space-y-1">
        <h3 class="text-xl font-bold text-white">Nenhum ambiente criado ainda</h3>
        <p class="text-xs text-slate-400 max-w-sm mx-auto font-sans">
          Crie seu primeiro Environment para gerar um token de instalação e conectar o Agent do LXC Connect.
        </p>
      </div>
      <div class="pt-2">
        <router-link to="/environments/new">
          <Button variant="primary" size="md">
            Criar Primeiro Ambiente
          </Button>
        </router-link>
      </div>
    </div>

    <!-- Environments Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <EnvironmentCard
        v-for="env in environments"
        :key="env.environment_id"
        :environment="env"
        @delete="handleOpenDeleteModal"
      />
    </div>

    <!-- Modal de Exclusão com Validação Manual por Digitação -->
    <DeleteEnvironmentModal
      v-if="environmentToDelete"
      :environment="environmentToDelete"
      @close="environmentToDelete = null"
      @deleted="handleEnvironmentDeleted"
    />

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import Button from '@/components/ui/Button.vue';
import EnvironmentCard from '@/components/environment/EnvironmentCard.vue';
import DeleteEnvironmentModal from '@/components/environment/DeleteEnvironmentModal.vue';
import { environmentApi } from '@/services/api/environmentApi';
import type { EnvironmentSummary } from '@/types/environment';

const environments = ref<EnvironmentSummary[]>([]);
const loading = ref(true);
const errorMessage = ref('');

const environmentToDelete = ref<EnvironmentSummary | null>(null);

async function fetchEnvironments() {
  loading.value = true;
  errorMessage.value = '';

  try {
    environments.value = await environmentApi.list();
  } catch (err: any) {
    errorMessage.value = err.message || 'Não foi possível carregar a lista de ambientes.';
  } finally {
    loading.value = false;
  }
}

function handleOpenDeleteModal(env: EnvironmentSummary) {
  environmentToDelete.value = env;
}

function handleEnvironmentDeleted(deletedId: string) {
  environments.value = environments.value.filter(e => e.environment_id !== deletedId);
}

onMounted(() => {
  fetchEnvironments();
});
</script>
