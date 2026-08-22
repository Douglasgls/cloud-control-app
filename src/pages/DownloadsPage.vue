<template>
  <div class="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
    
    <!-- Title & Description -->
    <div class="text-center space-y-4">
      <h1 class="text-4xl font-extrabold text-white tracking-tight">Downloads do Agent</h1>
      <p class="text-slate-400 text-base max-w-2xl mx-auto">
        Instale o Agent junto ao seu servidor Proxmox VE para conectar seu ambiente ao Proxmox Cloud.
      </p>
    </div>

    <!-- 3 Options Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      
      <!-- Option 1: Linux -->
      <Card hoverable class="flex flex-col justify-between space-y-6">
        <div class="space-y-4">
          <div class="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400">
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <div>
            <h3 class="text-xl font-bold text-white">Linux</h3>
            <span class="text-xs font-mono text-emerald-400">Recomendado para Proxmox VE</span>
          </div>
          <p class="text-xs text-slate-400 leading-relaxed font-sans">
            Pacote compilado para distribuição Linux / Proxmox VE. Instalação rápida via serviço systemd.
          </p>
        </div>

        <a :href="releaseInfo.linux_url" target="_blank" rel="noopener">
          <Button variant="primary" full-width size="md">
            Download Linux (.zip)
          </Button>
        </a>
      </Card>

      <!-- Option 2: Windows -->
      <Card hoverable class="flex flex-col justify-between space-y-6">
        <div class="space-y-4">
          <div class="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400">
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h3 class="text-xl font-bold text-white">Windows</h3>
            <span class="text-xs font-mono text-slate-400">Ambientes de Teste</span>
          </div>
          <p class="text-xs text-slate-400 leading-relaxed font-sans">
            Executável do Agent para ambiente Windows ou simulações locais.
          </p>
        </div>

        <a :href="releaseInfo.windows_url" target="_blank" rel="noopener">
          <Button variant="secondary" full-width size="md">
            Download Windows (.zip)
          </Button>
        </a>
      </Card>

      <!-- Option 3: GitHub / Código Fonte -->
      <Card hoverable class="flex flex-col justify-between space-y-6">
        <div class="space-y-4">
          <div class="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400">
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <div>
            <h3 class="text-xl font-bold text-white">Código Fonte</h3>
            <span class="text-xs font-mono text-slate-400">GitHub Open Source</span>
          </div>
          <p class="text-xs text-slate-400 leading-relaxed font-sans">
            Acesse os repositórios dos agentes no GitHub para compilar manualmente ou acompanhar atualizações.
          </p>
        </div>

        <div class="space-y-2">
          <a :href="releaseInfo.api_repo_url" target="_blank" rel="noopener" class="block">
            <Button variant="outline" full-width size="sm" class="justify-between text-xs">
              <span>proxmox-manager-api</span>
              <svg class="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </Button>
          </a>
          <a :href="releaseInfo.app_repo_url" target="_blank" rel="noopener" class="block">
            <Button variant="outline" full-width size="sm" class="justify-between text-xs">
              <span>proxmox-manager-app</span>
              <svg class="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </Button>
          </a>
        </div>
      </Card>

    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import Card from '@/components/ui/Card.vue';
import Button from '@/components/ui/Button.vue';
import { githubApi, type ReleaseDownloadInfo } from '@/services/api/githubApi';
import { BRANDING } from '@/config/branding';

const releaseInfo = ref<ReleaseDownloadInfo>({
  linux_url: BRANDING.links.downloads.linuxAgent,
  windows_url: BRANDING.links.downloads.windowsAgent,
  api_repo_url: BRANDING.links.downloads.apiRepo,
  app_repo_url: BRANDING.links.downloads.appRepo,
});

onMounted(async () => {
  const info = await githubApi.getLatestRelease();
  releaseInfo.value = info;
});
</script>
