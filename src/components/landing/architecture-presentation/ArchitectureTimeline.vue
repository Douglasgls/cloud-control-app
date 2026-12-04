<template>
  <div
    class="w-full focus:outline-none space-y-12"
    tabindex="0"
    aria-label="Timeline Interativa da Arquitetura LXC Connect. Use as setas Esquerda e Direita para navegar entre as etapas."
    @keydown.left="handlePrev"
    @keydown.right="handleNext"
  >
    <!-- Section Header -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div class="lg:col-span-3 font-mono text-[11px] uppercase tracking-[0.16em] text-brand-500 pt-2">
        02 / Como funciona
      </div>
      <div class="lg:col-span-9 space-y-3">
        <h2 class="text-3xl sm:text-4xl font-bold text-ice tracking-tight leading-tight">
          A jornada da sua infraestrutura
        </h2>
        <p class="text-sm sm:text-base text-neutral-400 max-w-2xl">
          Do seu servidor Proxmox VE até o dispositivo que precisa acessá-lo.
        </p>
      </div>
    </div>

    <!-- Split Timeline Container -->
    <div class="grid grid-cols-1 lg:grid-cols-12 border border-dark-border bg-dark-surface rounded-[2px]">

      <!-- Left Sidebar Step List -->
      <aside class="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-dark-border bg-dark-bg/50">
        <nav class="flex lg:flex-col overflow-x-auto lg:overflow-x-visible" aria-label="Etapas da arquitetura">
          <button
            v-for="(step, index) in steps"
            :key="step.id"
            type="button"
            :class="[
              'flex items-center gap-3 px-5 py-4 text-left text-xs transition-colors duration-150 whitespace-nowrap lg:whitespace-normal border-b-2 lg:border-b-0 lg:border-l-2 focus:outline-none',
              index === currentIndex
                ? 'border-brand-500 bg-dark-hover text-ice font-semibold'
                : 'border-transparent text-neutral-400 hover:text-ice hover:bg-dark-card/60'
            ]"
            @click="goToStep(index)"
          >
            <span class="w-5 flex-shrink-0 font-mono text-[11px] flex items-center justify-center">
              <Check v-if="index < currentIndex" class="w-3.5 h-3.5 text-neutral-400" />
              <span v-else :class="index === currentIndex ? 'text-brand-500 font-bold' : 'text-neutral-600'">
                {{ String(index + 1).padStart(2, '0') }}
              </span>
            </span>
            <span>{{ step.title }}</span>
          </button>
        </nav>
      </aside>

      <!-- Right Detail Panel -->
      <div class="lg:col-span-9 p-6 sm:p-8 flex flex-col justify-between space-y-8">
        <!-- Top Status + 6-Segment Progress Bar -->
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <span class="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
              Passo <strong class="text-ice">{{ String(currentIndex + 1).padStart(2, '0') }}</strong> / 06
            </span>
            <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-400 border border-brand-500/40 bg-brand-500/5 px-2.5 py-1 rounded-[2px]">
              {{ steps[currentIndex].statusBadge }}
            </span>
          </div>

          <div class="grid grid-cols-6 gap-1.5" role="progressbar" :aria-valuenow="currentIndex + 1" aria-valuemin="1" aria-valuemax="6">
            <div
              v-for="(step, index) in steps"
              :key="step.id"
              :class="[
                'h-0.5 transition-colors duration-200',
                index <= currentIndex ? 'bg-brand-500' : 'bg-dark-border'
              ]"
            ></div>
          </div>
        </div>

        <!-- Step Content -->
        <div class="min-h-[260px] flex flex-col justify-center">
          <Transition name="step-fade" mode="out-in">
            <component :is="activeStepComponent" :key="currentIndex" />
          </Transition>
        </div>

        <!-- Footer Controls -->
        <div class="flex items-center justify-between pt-6 border-t border-dark-border">
          <Button
            variant="secondary"
            size="sm"
            :disabled="currentIndex === 0"
            aria-label="Voltar para a etapa anterior"
            @click="handlePrev"
          >
            ← Anterior
          </Button>

          <div v-if="currentIndex < steps.length - 1">
            <Button
              variant="primary"
              size="sm"
              aria-label="Avançar para a próxima etapa"
              @click="handleNext"
            >
              Próximo →
            </Button>
          </div>

          <div v-else>
            <router-link to="/register">
              <Button variant="primary" size="sm">
                Começar agora →
              </Button>
            </router-link>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { Check } from 'lucide-vue-next';
import Button from '@/components/ui/Button.vue';

import StepEnvironment from './steps/StepEnvironment.vue';
import StepAgent from './steps/StepAgent.vue';
import StepContainer from './steps/StepContainer.vue';
import StepAccess from './steps/StepAccess.vue';
import StepClientRequest from './steps/StepClientRequest.vue';
import StepP2PConnection from './steps/StepP2PConnection.vue';

interface StepItem {
  id: number;
  title: string;
  statusBadge: string;
}

const steps: StepItem[] = [
  { id: 1, title: 'Criar ambiente', statusBadge: '✓ Ambiente criado' },
  { id: 2, title: 'Conectar Agent', statusBadge: '✓ Agent conectado' },
  { id: 3, title: 'Criar containers', statusBadge: '✓ Container ativo' },
  { id: 4, title: 'Permitir acesso', statusBadge: '✓ Acesso autorizado' },
  { id: 5, title: 'Solicitar acesso', statusBadge: '✓ Identidade validada' },
  { id: 6, title: 'Conexão P2P', statusBadge: '✓ Conexão direta' },
];

const currentIndex = ref(0);

const stepComponents = [
  StepEnvironment,
  StepAgent,
  StepContainer,
  StepAccess,
  StepClientRequest,
  StepP2PConnection,
];

const activeStepComponent = computed(() => stepComponents[currentIndex.value]);

const goToStep = (index: number) => {
  currentIndex.value = index;
};

const handleNext = () => {
  if (currentIndex.value < steps.length - 1) {
    currentIndex.value++;
  }
};

const handlePrev = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--;
  }
};
</script>

<style scoped>
.step-fade-enter-active,
.step-fade-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.step-fade-enter-from {
  opacity: 0;
  transform: translateY(4px);
}

.step-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
