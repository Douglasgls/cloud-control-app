<template>
  <Card hoverable class="space-y-4">
    <div class="flex items-start justify-between">
      <div class="space-y-1">
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <h3 class="text-lg font-bold text-white font-sans">{{ environment.name }}</h3>
        </div>
        <p v-if="environment.description" class="text-xs text-slate-400 font-sans line-clamp-2">
          {{ environment.description }}
        </p>
        <p v-else class="text-xs text-slate-500 italic font-sans">
          Sem descrição informada.
        </p>
      </div>

      <Badge :variant="environment.status_online ? 'online' : 'offline'" :dot="true">
        {{ environment.status_online ? 'Agent Conectado' : 'Aguardando Agent' }}
      </Badge>
    </div>

    <div class="pt-3 border-t border-dark-border/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
      <span class="text-slate-500">ID: {{ shortId }}</span>
      <span v-if="environment.last_ping" class="text-slate-400">
        Último ping: {{ formattedLastPing }}
      </span>
      <span v-else class="text-slate-500 italic">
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

const shortId = computed(() => {
  if (!props.environment.environment_id) return 'env----';
  return props.environment.environment_id.slice(0, 8) + '...';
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
