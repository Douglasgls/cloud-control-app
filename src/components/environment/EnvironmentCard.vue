<template>
  <Card
    hoverable
    class="group relative space-y-4 transition-all duration-300 ease-out transform z-10 hover:z-30 hover:-translate-y-2 hover:scale-[1.03] hover:border-brand-500 hover:shadow-2xl hover:shadow-brand-500/25 hover:bg-slate-900/95 cursor-pointer backdrop-blur-sm"
  >
    <!-- Header: Ícone + Título + Ações (Lixeira e Badge) -->
    <div class="flex items-start justify-between gap-3">
      <div class="space-y-1.5 min-w-0 flex-1">
        <div class="flex items-start gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 group-hover:bg-brand-500/20 group-hover:border-brand-500/50 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 flex-shrink-0 mt-0.5">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <!-- Título: Reduzido por padrão (truncate) -> Expandido no hover -->
          <h3 class="text-base sm:text-lg font-bold text-white group-hover:text-brand-300 transition-colors font-sans leading-snug truncate group-hover:whitespace-normal group-hover:overflow-visible break-words">
            {{ environment.name }}
          </h3>
        </div>

        <!-- Descrição: Reduzida por padrão (line-clamp-2) -> Expandida no hover -->
        <p v-if="environment.description" class="text-xs text-slate-400 group-hover:text-slate-200 transition-colors leading-relaxed line-clamp-2 group-hover:line-clamp-none break-words font-sans pl-10">
          {{ environment.description }}
        </p>
        <p v-else class="text-xs text-slate-500 italic font-sans pl-10">
          Sem descrição informada.
        </p>
      </div>

      <!-- Ações do Topo: Lixeira (hover) + Badge de Status -->
      <div class="flex items-center gap-2 flex-shrink-0">
        <!-- Ícone da Lixeira em tom vermelho fraco (Pílula) -->
        <button
          type="button"
          title="Excluir ambiente"
          @click.stop.prevent="emit('delete', environment)"
          class="opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200 p-1.5 rounded-full bg-red-500/10 hover:bg-red-500/25 text-red-400/70 hover:text-red-400 border border-red-500/20 hover:border-red-500/40 flex items-center justify-center cursor-pointer shadow-sm active:scale-95"
        >
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>

        <!-- Badge de Status com Bolinha -->
        <Badge
          :variant="environment.status_online ? 'online' : 'warning'"
          :only-dot="true"
          :tooltip="environment.status_online ? 'Agent Conectado' : 'Aguardando Agent'"
        />
      </div>
    </div>

    <!-- Footer: ID e Ping com expansão e destaque no hover -->
    <div class="pt-3 border-t border-dark-border/60 group-hover:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400 transition-colors">
      <span class="text-slate-500 group-hover:text-slate-300 transition-colors">
        ID: 
        <span class="text-slate-300 font-semibold group-hover:hidden">{{ shortId }}</span>
        <span class="text-slate-200 font-semibold hidden group-hover:inline break-all">{{ environment.environment_id }}</span>
      </span>
      <span v-if="environment.last_ping" class="text-slate-400 group-hover:text-emerald-400 transition-colors">
        Último ping: {{ formattedLastPing }}
      </span>
      <span v-else class="text-slate-500 italic group-hover:text-slate-400 transition-colors">
        Sem comunicação recente
      </span>
    </div>
  </Card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import Card from '@/components/ui/Card.vue';
import Badge from '@/components/ui/Badge.vue';
import type { EnvironmentSummary } from '@/types/environment';

const props = defineProps<{
  environment: EnvironmentSummary;
}>();

const emit = defineEmits<{
  (e: 'delete', environment: EnvironmentSummary): void;
}>();

const shortId = computed(() => {
  if (!props.environment.environment_id) return 'env----';
  return props.environment.environment_id.length > 16 
    ? props.environment.environment_id.slice(0, 14) + '...'
    : props.environment.environment_id;
});

const formattedLastPing = computed(() => {
  if (!props.environment.last_ping) return null;
  try {
    const date = new Date(props.environment.last_ping);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return props.environment.last_ping;
  }
});
</script>
