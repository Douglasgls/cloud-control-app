<template>
  <div
    class="w-full focus:outline-none"
    tabindex="0"
    aria-label="Timeline Interativa da Arquitetura LXC Connect. Use as setas Esquerda e Direita para navegar entre as etapas."
    @keydown.left="handlePrev"
    @keydown.right="handleNext"
  >
    <!-- Header da Seção -->
    <div class="text-center max-w-3xl mx-auto space-y-3 mb-8 sm:mb-12">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-mono font-bold">
        <span class="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
        Como tudo funciona
      </div>
      <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
        A jornada da sua infraestrutura
      </h2>
      <p class="text-slate-400 text-sm sm:text-base">
        Do seu servidor Proxmox VE até o dispositivo que precisa acessá-lo.
      </p>
    </div>

    <!-- Container Principal da Timeline -->
    <div class="max-w-5xl mx-auto bg-slate-950/80 border border-slate-800/60 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-slate-950/50 space-y-8 relative overflow-hidden">
      
      <!-- Indicador Textual de Progresso + Barra da Timeline -->
      <div class="space-y-4">
        <div class="flex items-center justify-between text-xs font-mono border-b border-slate-800 pb-3">
          <span class="text-slate-300 font-bold">
            PASSO {{ String(currentIndex + 1).padStart(2, '0') }} / 06 • {{ steps[currentIndex].title }}
          </span>
          <span class="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            {{ steps[currentIndex].statusBadge }}
          </span>
        </div>

        <!-- Componente da Barra de Progresso com Nós -->
        <TimelineProgress
          :steps="steps"
          :current-index="currentIndex"
          :max-visited-index="maxVisitedIndex"
          @select-step="goToStep"
        />
      </div>

      <!-- Conteúdo Dinâmico da Etapa com Transição Encadada (fade + slide + scale) -->
      <div class="min-h-[340px] flex flex-col justify-between pt-2">
        <Transition name="step-slide" mode="out-in">
          <component :is="activeStepComponent" :key="currentIndex" />
        </Transition>
      </div>

      <!-- Footer da Timeline: Controles de Navegação (Anterior / Próximo / Começar agora) -->
      <div class="flex items-center justify-between pt-6 border-t border-slate-800">
        <!-- Botão Anterior -->
        <Button
          variant="secondary"
          size="md"
          :disabled="currentIndex === 0"
          class="disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Voltar para a etapa anterior"
          @click="handlePrev"
        >
          ← Anterior
        </Button>

        <!-- Botão Próximo OU CTA Começar agora -->
        <div v-if="currentIndex < steps.length - 1">
          <Button
            variant="primary"
            size="md"
            aria-label="Avançar para a próxima etapa"
            @click="handleNext"
          >
            Próximo →
          </Button>
        </div>

        <div v-else>
          <router-link to="/register">
            <Button variant="primary" size="md" class="shadow-lg shadow-brand-500/30">
              Começar agora →
            </Button>
          </router-link>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import Button from '@/components/ui/Button.vue';
import TimelineProgress, { type StepItem } from './TimelineProgress.vue';

// Importação das 6 Etapas
import StepEnvironment from './steps/StepEnvironment.vue';
import StepAgent from './steps/StepAgent.vue';
import StepContainer from './steps/StepContainer.vue';
import StepAccess from './steps/StepAccess.vue';
import StepClientRequest from './steps/StepClientRequest.vue';
import StepP2PConnection from './steps/StepP2PConnection.vue';

const steps: StepItem[] = [
  { id: 1, title: 'Criar ambiente', statusBadge: '✓ Ambiente criado' },
  { id: 2, title: 'Conectar Agent', statusBadge: '✓ Agent conectado' },
  { id: 3, title: 'Criar containers', statusBadge: '✓ Container ativo' },
  { id: 4, title: 'Permitir acesso', statusBadge: '✓ Acesso autorizado' },
  { id: 5, title: 'Solicitar acesso', statusBadge: '✓ Identidade validada' },
  { id: 6, title: 'Conexão P2P', statusBadge: 'Conexão direta' }
];

const currentIndex = ref(0);
const maxVisitedIndex = ref(0);

const stepComponents = [
  StepEnvironment,
  StepAgent,
  StepContainer,
  StepAccess,
  StepClientRequest,
  StepP2PConnection
];

const activeStepComponent = computed(() => stepComponents[currentIndex.value]);

const goToStep = (index: number) => {
  if (index <= maxVisitedIndex.value) {
    currentIndex.value = index;
  }
};

const handleNext = () => {
  if (currentIndex.value < steps.length - 1) {
    currentIndex.value++;
    if (currentIndex.value > maxVisitedIndex.value) {
      maxVisitedIndex.value = currentIndex.value;
    }
  }
};

const handlePrev = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--;
  }
};
</script>

<style scoped>
/* Transições de Entrada e Saída do Card (Fade + Slide + Scale) */
.step-slide-enter-active,
.step-slide-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.step-slide-enter-from {
  opacity: 0;
  transform: translateX(16px) scale(0.98);
}

.step-slide-leave-to {
  opacity: 0;
  transform: translateX(-16px) scale(0.98);
}

/* Suporte a prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  .step-slide-enter-active,
  .step-slide-leave-active {
    transition: none !important;
  }
  .step-slide-enter-from,
  .step-slide-leave-to {
    opacity: 1 !important;
    transform: none !important;
  }
}
</style>
