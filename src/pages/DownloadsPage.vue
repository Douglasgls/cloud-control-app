<template>
  <div class="py-16 lg:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

    <!-- Header -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start border-b border-dark-border pb-10">
      <div class="lg:col-span-3 font-mono text-[11px] uppercase tracking-[0.16em] text-brand-500 pt-2">
        Downloads · {{ releaseInfo.tag_name }}
      </div>
      <div class="lg:col-span-9 space-y-3">
        <h1 class="text-3xl sm:text-4xl font-bold text-ice tracking-tight">
          Download do Cliente e Agent<span class="inline-block w-2 h-2 bg-brand-500 ml-1 align-baseline"></span>
        </h1>
        <p class="text-sm text-neutral-400 max-w-2xl leading-relaxed">
          Instale o <strong class="text-ice font-semibold">Cliente</strong> no computador que deseja se conectar à sua infraestrutura privada e o <strong class="text-ice font-semibold">Agent</strong> no servidor Proxmox VE para habilitar o acesso remoto aos containers.
        </p>
      </div>
    </div>

    <!-- 3 Options Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 border border-dark-border bg-dark-surface rounded-[2px] divide-y md:divide-y-0 md:divide-x divide-dark-border">

      <!-- Option 1: Linux -->
      <div class="p-7 flex flex-col justify-between space-y-8">
        <div class="space-y-4">
          <div class="w-10 h-10 bg-dark-card border border-dark-border rounded-[2px] flex items-center justify-center text-brand-500">
            <Terminal class="w-4 h-4" />
          </div>
          <div class="space-y-1">
            <h3 class="text-lg font-bold text-ice">Linux</h3>
            <span class="font-mono text-[11px] text-neutral-500 block">Binário · systemd</span>
          </div>
          <p class="text-xs text-neutral-400 leading-relaxed">
            Binário compilado pronto para execução. Suporte nativo e configuração simplificada via serviço <strong class="text-ice font-medium">systemd</strong>.
          </p>
        </div>

        <Button variant="primary" full-width size="md" class="gap-2" @click="handleDownload(releaseInfo.linux_url)">
          <Download class="w-4 h-4" />
          Download Linux
        </Button>
      </div>

      <!-- Option 2: Windows -->
      <div class="p-7 flex flex-col justify-between space-y-8">
        <div class="space-y-4">
          <div class="w-10 h-10 bg-dark-card border border-dark-border rounded-[2px] flex items-center justify-center text-brand-500">
            <Monitor class="w-4 h-4" />
          </div>
          <div class="space-y-1">
            <h3 class="text-lg font-bold text-ice">Windows</h3>
            <span class="font-mono text-[11px] text-neutral-500 block">Executável · x64</span>
          </div>
          <p class="text-xs text-neutral-400 leading-relaxed">
            Executável do cliente para ambientes Windows. Execute como <strong class="text-ice font-medium">Administrador</strong> para gerenciar os serviços.
          </p>
        </div>

        <Button variant="primary" full-width size="md" class="gap-2" @click="handleDownload(releaseInfo.windows_url)">
          <Download class="w-4 h-4" />
          Download Windows
        </Button>
      </div>

      <!-- Option 3: Código Fonte -->
      <div class="p-7 flex flex-col justify-between space-y-8">
        <div class="space-y-4">
          <div class="w-10 h-10 bg-dark-card border border-dark-border rounded-[2px] flex items-center justify-center text-brand-500">
            <Code2 class="w-4 h-4" />
          </div>
          <div class="space-y-1">
            <h3 class="text-lg font-bold text-ice">Código Fonte</h3>
            <span class="font-mono text-[11px] text-neutral-500 block">GitHub Open Source</span>
          </div>
          <p class="text-xs text-neutral-400 leading-relaxed">
            Acesse os repositórios dos agentes no GitHub para instalar manualmente ou acompanhar atualizações.
          </p>
        </div>

        <div class="space-y-2">
          <a :href="releaseInfo.api_repo_url" target="_blank" rel="noopener" class="block">
            <Button variant="outline" full-width size="sm" class="justify-between text-xs font-mono">
              <span>proxmox-manager-api</span>
              <ExternalLink class="w-3.5 h-3.5 text-neutral-500" />
            </Button>
          </a>
          <a :href="releaseInfo.app_repo_url" target="_blank" rel="noopener" class="block">
            <Button variant="outline" full-width size="sm" class="justify-between text-xs font-mono">
              <span>proxmox-manager-app</span>
              <ExternalLink class="w-3.5 h-3.5 text-neutral-500" />
            </Button>
          </a>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Terminal, Monitor, Code2, Download, ExternalLink } from 'lucide-vue-next';
import Button from '@/components/ui/Button.vue';
import { githubApi, type ReleaseDownloadInfo } from '@/services/api/githubApi';
import { BRANDING } from '@/config/branding';

const releaseInfo = ref<ReleaseDownloadInfo>({
  tag_name: 'v1.0.5',
  published_at_formatted: 'Mais recente',
  html_url: `${BRANDING.links.githubRepo}/releases/latest`,
  linux_url: BRANDING.links.downloads.linuxAgent,
  windows_url: BRANDING.links.downloads.windowsAgent,
  api_repo_url: BRANDING.links.downloads.apiRepo,
  api_source_zip_url: BRANDING.links.downloads.apiSourceZip,
  app_repo_url: BRANDING.links.downloads.appRepo,
  app_source_zip_url: BRANDING.links.downloads.appSourceZip,
  client_repo_url: BRANDING.links.downloads.clientRepo,
  client_source_zip_url: BRANDING.links.downloads.clientSourceZip,
  all_assets: [],
});

function handleDownload(url: string) {
  if (!url) return;
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', '');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

onMounted(async () => {
  const info = await githubApi.getLatestRelease();
  releaseInfo.value = info;
});
</script>
