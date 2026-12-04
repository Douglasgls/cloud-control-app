<template>
  <Card
    hoverable
    class="group relative space-y-4 hover:border-brand-500/60"
  >
    <!-- Header -->
    <div class="flex items-start justify-between gap-3">
      <div class="space-y-1.5 min-w-0 flex-1">
        <div class="flex items-start gap-2.5">
          <div class="w-8 h-8 rounded-[2px] bg-dark-bg border border-dark-border flex items-center justify-center text-brand-500 flex-shrink-0 mt-0.5">
            <Server class="w-4 h-4" />
          </div>
          <h3 class="text-base font-bold text-ice group-hover:text-brand-400 transition-colors font-sans leading-snug truncate break-words">
            {{ environment.name }}
          </h3>
        </div>

        <p v-if="environment.description" class="text-xs text-neutral-400 leading-relaxed line-clamp-2 break-words font-sans pl-10">
          {{ environment.description }}
        </p>
        <p v-else class="text-xs text-neutral-600 italic font-sans pl-10">
          Sem descrição informada.
        </p>
      </div>

      <!-- Actions: Trash + Status -->
      <div class="flex items-center gap-2 flex-shrink-0">
        <button
          type="button"
          title="Excluir ambiente"
          @click.stop.prevent="emit('delete', environment)"
          class="opacity-100 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 transition-opacity duration-150 p-1.5 rounded-[2px] bg-[#1B1010] hover:bg-red-950 text-red-400/80 hover:text-red-400 border border-red-900/60 flex items-center justify-center cursor-pointer"
        >
          <Trash2 class="w-3.5 h-3.5" />
        </button>

        <Badge
          :variant="environment.status_online ? 'online' : 'warning'"
          :only-dot="true"
          :tooltip="environment.status_online ? 'Agent Conectado' : 'Aguardando Agent'"
        />
      </div>
    </div>

    <!-- Footer -->
    <div class="pt-3 border-t border-dark-border flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-500">
      <button
        type="button"
        class="inline-flex items-center gap-1.5 hover:text-ice transition-colors text-left"
        :title="`Copiar ID: ${environment.environment_id}`"
        @click.stop.prevent="copyId"
      >
        <span>ID:</span>
        <span class="text-neutral-300 font-semibold">{{ shortId }}</span>
        <Check v-if="copiedId" class="w-3 h-3 text-emerald-400" />
        <Copy v-else class="w-3 h-3 text-neutral-600 hover:text-neutral-300" />
      </button>

      <span v-if="environment.last_ping" class="text-neutral-400">
        Ping: {{ formattedLastPing }}
      </span>
      <span v-else class="text-neutral-600">
        Sem comunicação
      </span>
    </div>
  </Card>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { Server, Trash2, Copy, Check } from 'lucide-vue-next';
import Card from '@/components/ui/Card.vue';
import Badge from '@/components/ui/Badge.vue';
import type { EnvironmentSummary } from '@/types/environment';

const props = defineProps<{
  environment: EnvironmentSummary;
}>();

const emit = defineEmits<{
  (e: 'delete', environment: EnvironmentSummary): void;
}>();

const copiedId = ref(false);

async function copyId() {
  if (!props.environment.environment_id) return;
  try {
    await navigator.clipboard.writeText(props.environment.environment_id);
    copiedId.value = true;
    setTimeout(() => {
      copiedId.value = false;
    }, 2000);
  } catch {
    // clipboard unavailable
  }
}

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
      minute: '2-digit',
    });
  } catch {
    return props.environment.last_ping;
  }
});
</script>
