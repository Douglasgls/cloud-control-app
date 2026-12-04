<template>
  <div class="max-w-2xl mx-auto space-y-6 py-4">

    <!-- Navigation Back -->
    <router-link to="/environments" class="inline-flex items-center text-xs text-neutral-400 hover:text-ice transition-colors font-mono">
      <ChevronLeft class="w-4 h-4 mr-1" />
      Voltar para Meus Ambientes
    </router-link>

    <!-- Card Principal -->
    <Card class="space-y-6 border-t-2 border-t-brand-500">
      <div class="space-y-2">
        <span class="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-500 block">
          Novo Environment
        </span>
        <h1 class="text-2xl font-bold text-ice tracking-tight">Criar Environment</h1>
        <p class="text-xs text-neutral-400 font-sans leading-relaxed">
          Informe o nome do ambiente (ex: <span class="text-ice">Proxmox Casa</span>, <span class="text-ice">Servidor de Homologação</span>) para gerar seu token único de instalação do Agent.
        </p>
      </div>

      <!-- Error alert -->
      <div v-if="errorMessage" class="bg-[#1B1010] border border-red-900/80 rounded-[2px] p-3 text-xs text-red-400 font-sans">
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
          <label for="env-desc" class="block text-xs font-mono uppercase tracking-wider text-neutral-400">
            Descrição (opcional)
          </label>
          <textarea
            id="env-desc"
            v-model="form.description"
            rows="3"
            placeholder="Ex: Servidor de desenvolvimento localizado na rede local de casa"
            class="block w-full rounded-[2px] bg-dark-bg border border-dark-border hover:border-dark-strong px-3.5 py-2.5 text-sm text-ice placeholder-neutral-600 font-sans transition-colors duration-150 focus:outline-none focus:border-brand-500"
          ></textarea>
        </div>

        <div class="pt-2 flex items-center gap-3">
          <router-link to="/environments" class="w-1/2">
            <Button variant="secondary" full-width size="lg">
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

    <!-- Modal de Exibição Única do Token -->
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
import { ChevronLeft } from 'lucide-vue-next';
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

    createdEnvironmentName.value = res.name;
    createdToken.value = res.environment_token;
  } catch (err: any) {
    errorMessage.value = err.message || 'Falha ao criar ambiente.';
  } finally {
    loading.value = false;
  }
}

function handleModalClose() {
  createdToken.value = null;
  createdEnvironmentName.value = '';
  router.push('/environments');
}
</script>
