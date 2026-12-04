<template>
  <div class="space-y-8">

    <!-- Header Section -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-dark-border pb-6">
      <div>
        <span class="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-500 block mb-1">
          Infraestrutura
        </span>
        <h1 class="text-2xl sm:text-3xl font-bold text-ice tracking-tight">Meus Ambientes</h1>
        <p class="text-xs sm:text-sm text-neutral-400 font-sans mt-1">
          Gerencie e crie novos Environments para conectar suas infraestruturas Proxmox VE.
        </p>
      </div>

      <router-link to="/environments/new">
        <Button variant="primary" size="md" class="gap-2">
          <Plus class="w-4 h-4" />
          Criar Novo Ambiente
        </Button>
      </router-link>
    </div>

    <!-- Error Alert -->
    <div v-if="errorMessage" class="bg-[#1B1010] border border-red-900/80 rounded-[2px] p-4 text-xs text-red-400 font-sans">
      {{ errorMessage }}
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <div v-for="i in 3" :key="i" class="h-44 bg-dark-card rounded-[2px] border border-dark-border animate-pulse"></div>
    </div>

    <!-- Empty State -->
    <div v-else-if="environments.length === 0" class="text-center py-16 bg-dark-surface border border-dark-border rounded-[2px] space-y-4">
      <div class="w-12 h-12 rounded-[2px] bg-dark-card border border-dark-border flex items-center justify-center text-brand-500 mx-auto">
        <Server class="w-5 h-5" />
      </div>
      <div class="space-y-1">
        <h3 class="text-lg font-bold text-ice">Nenhum ambiente criado ainda</h3>
        <p class="text-xs text-neutral-400 max-w-sm mx-auto font-sans">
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
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <EnvironmentCard
        v-for="env in environments"
        :key="env.environment_id"
        :environment="env"
        @delete="handleOpenDeleteModal"
      />
    </div>

    <!-- Modal de Exclusão -->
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
import { Plus, Server } from 'lucide-vue-next';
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
