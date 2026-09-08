<template>
  <div class="w-full">
    <!-- Layout Horizontal (Desktop >= md) -->
    <div class="hidden md:block relative py-4">
      <div class="flex items-center justify-between relative z-10">
        <template v-for="(step, index) in steps" :key="step.id">
          <!-- Nó Clicável da Timeline -->
          <button
            type="button"
            :disabled="index > maxVisitedIndex"
            :class="[
              'relative flex flex-col items-center group transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-slate-950 rounded-full',
              index > maxVisitedIndex ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
            ]"
            :aria-label="`Passo ${index + 1}: ${step.title} (${index < currentIndex ? 'Concluído' : index === currentIndex ? 'Atual' : 'Pendente'})`"
            @click="emit('select-step', index)"
          >
            <!-- Círculo do Nó -->
            <div
              :class="[
                'w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 border-2 shadow-md',
                index < currentIndex
                  ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                  : index === currentIndex
                  ? 'bg-brand-500 border-brand-400 text-white shadow-brand-500/40 scale-110'
                  : 'bg-slate-900 border-slate-700 text-slate-400'
              ]"
            >
              <span v-if="index < currentIndex" class="text-sm">✓</span>
              <span v-else>{{ String(index + 1).padStart(2, '0') }}</span>
            </div>

            <!-- Título / Badge por Baixo no Desktop -->
            <span
              :class="[
                'absolute top-12 text-[11px] font-mono whitespace-nowrap transition-colors duration-200',
                index === currentIndex
                  ? 'text-brand-400 font-bold'
                  : index < currentIndex
                  ? 'text-slate-300 font-medium'
                  : 'text-slate-500'
              ]"
            >
              {{ step.title }}
            </span>
          </button>

          <!-- Linha Conectora SVG entre Nós (Horizontal) -->
          <div
            v-if="index < steps.length - 1"
            class="flex-1 h-0.5 mx-2 relative bg-slate-800 rounded-full overflow-hidden"
          >
            <div
              :class="[
                'h-full transition-all duration-500 ease-out relative',
                index < currentIndex
                  ? 'bg-emerald-500 w-full'
                  : index === currentIndex - 1
                  ? 'bg-brand-500/40 w-full'
                  : 'w-0'
              ]"
            >
              <!-- Efeito de Fluxo de Dados (Pulso) -->
              <div v-if="index <= currentIndex - 1"
                   class="absolute top-0 bottom-0 w-[40%] bg-gradient-to-r from-transparent via-white to-transparent opacity-80 animate-data-flow">
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>

    <!-- Layout Vertical (Mobile < md) -->
    <div class="block md:hidden py-2 space-y-3">
      <div
        v-for="(step, index) in steps"
        :key="step.id"
        class="flex items-center gap-3"
      >
        <button
          type="button"
          :disabled="index > maxVisitedIndex"
          :class="[
            'w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 border focus:outline-none focus:ring-2 focus:ring-brand-500',
            index < currentIndex
              ? 'bg-emerald-500 border-emerald-400 text-slate-950'
              : index === currentIndex
              ? 'bg-brand-500 border-brand-400 text-white font-bold scale-105'
              : 'bg-slate-900 border-slate-700 text-slate-500 opacity-60'
          ]"
          :aria-label="`Passo ${index + 1}: ${step.title}`"
          @click="emit('select-step', index)"
        >
          <span v-if="index < currentIndex">✓</span>
          <span v-else>{{ index + 1 }}</span>
        </button>

        <div class="flex flex-col">
          <span
            :class="[
              'text-xs font-mono font-semibold',
              index === currentIndex
                ? 'text-brand-400'
                : index < currentIndex
                ? 'text-slate-200'
                : 'text-slate-500'
            ]"
          >
            PASSO {{ String(index + 1).padStart(2, '0') }} • {{ step.title }}
          </span>
          <span class="text-[10px] text-slate-400 font-sans">
            {{ step.statusBadge }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
export interface StepItem {
  id: number;
  title: string;
  statusBadge: string;
}

defineProps<{
  steps: StepItem[];
  currentIndex: number;
  maxVisitedIndex: number;
}>();

const emit = defineEmits<{
  (e: 'select-step', index: number): void;
}>();
</script>
