<template>
  <div class="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
    
    <!-- Title, Version Badge & Description -->
    <div class="text-center space-y-4">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-mono">
        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>Versão Disponível: <strong class="text-white">{{ releaseInfo.tag_name }}</strong></span>
        <span v-if="releaseInfo.published_at_formatted" class="text-slate-400">• {{ releaseInfo.published_at_formatted }}</span>
      </div>

      <h1 class="text-4xl font-extrabold text-white tracking-tight">
        Downloads do Agent
      </h1>
      <p class="text-slate-400 text-base max-w-2xl mx-auto">
        Instale o Agent junto ao seu servidor Proxmox VE para conectar seu ambiente de forma segura e direta ao Proxmox Cloud.
      </p>
    </div>

    <!-- 3 Options Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      
      <!-- Option 1: Linux (Recomendado) -->
      <Card hoverable class="flex flex-col justify-between space-y-6 relative overflow-hidden border-brand-500/40">
        <div class="absolute top-0 right-0 bg-emerald-500/20 text-emerald-300 border-b border-l border-emerald-500/30 px-3 py-1 text-[10px] font-mono font-bold rounded-bl-lg">
          OFICIAL & ATIVO
        </div>

        <div class="space-y-4 pt-2">
          <div class="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400">
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <div>
            <h3 class="text-xl font-bold text-white flex items-center gap-2">
              Linux
              <span class="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                {{ releaseInfo.tag_name }}
              </span>
            </h3>
          </div>
          <p class="text-xs text-slate-400 leading-relaxed font-sans">
            Pacote binário compilado em Go para distribuições Linux / Proxmox VE. Pronto para execução como serviço nativo systemd.
          </p>

          <div v-if="releaseInfo.linux_asset" class="text-[11px] font-mono text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 space-y-1">
            <div class="flex justify-between">
              <span>Arquivo:</span>
              <span class="text-slate-200">{{ releaseInfo.linux_asset.name }}</span>
            </div>
            <div class="flex justify-between">
              <span>Tamanho:</span>
              <span class="text-emerald-400">{{ releaseInfo.linux_asset.sizeFormatted }}</span>
            </div>
          </div>
        </div>

        <div class="space-y-2">
          <a :href="releaseInfo.linux_url" target="_blank" rel="noopener" class="block">
            <Button variant="primary" full-width size="md" class="flex items-center justify-center gap-2">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download
            </Button>
          </a>
          <p class="text-[11px] text-center text-slate-500 font-mono">
            Download direto da última versão compilada
          </p>
        </div>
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
            <h3 class="text-xl font-bold text-white flex items-center gap-2">
              Windows
              <span class="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                {{ releaseInfo.tag_name }}
              </span>
            </h3>
          </div>
          <p class="text-xs text-slate-400 leading-relaxed font-sans">
            Executável do Agent para ambiente Windows ou simulações locais de desenvolvimento.
          </p>

          <div v-if="releaseInfo.windows_asset" class="text-[11px] font-mono text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 space-y-1">
            <div class="flex justify-between">
              <span>Arquivo:</span>
              <span class="text-slate-200">{{ releaseInfo.windows_asset.name }}</span>
            </div>
            <div class="flex justify-between">
              <span>Tamanho:</span>
              <span class="text-emerald-400">{{ releaseInfo.windows_asset.sizeFormatted }}</span>
            </div>
          </div>
        </div>

        <div class="space-y-2">
          <a :href="releaseInfo.windows_url" target="_blank" rel="noopener" class="block">
            <Button variant="secondary" full-width size="md" class="flex items-center justify-center gap-2">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download
            </Button>
          </a>
          <p class="text-[11px] text-center text-slate-500 font-mono">
            Ambiente de testes locais
          </p>
        </div>
      </Card>

      <!-- Option 3: GitHub / Código Fonte de todos os projetos -->
      <Card hoverable class="flex flex-col justify-between space-y-6">
        <div class="space-y-4">
          <div class="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400">
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <div>
            <h3 class="text-xl font-bold text-white">Projetos & Código Fonte</h3>
            <span class="text-xs font-mono text-slate-400">GitHub Open Source</span>
          </div>
          <p class="text-xs text-slate-400 leading-relaxed font-sans">
            Baixe o código-fonte atualizado (.zip) ou acesse os repositórios oficiais de cada componente no GitHub.
          </p>
        </div>

        <div class="space-y-2.5">
          <!-- Item 1: cloud-cliente -->
          <div class="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-2">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-white font-mono flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5 text-brand-400" fill="currentColor" viewBox="0 0 24 24">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
                cloud-cliente
              </span>
              <span class="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 font-mono">
                {{ releaseInfo.tag_name }}
              </span>
            </div>
            <div class="grid grid-cols-2 gap-1.5 text-[11px]">
              <a :href="releaseInfo.client_source_zip_url" target="_blank" rel="noopener" class="block">
                <Button variant="secondary" full-width size="sm" class="text-[11px] py-1">
                  Baixar .zip
                </Button>
              </a>
              <a :href="releaseInfo.html_url" target="_blank" rel="noopener" class="block">
                <Button variant="outline" full-width size="sm" class="text-[11px] py-1">
                  Releases
                </Button>
              </a>
            </div>
          </div>

          <!-- Item 2: proxmox-manager-api -->
          <div class="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-2">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-white font-mono flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5 text-brand-400" fill="currentColor" viewBox="0 0 24 24">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
                proxmox-manager-api
              </span>
              <span class="text-[10px] text-slate-400 font-mono">Backend</span>
            </div>
            <div class="grid grid-cols-2 gap-1.5 text-[11px]">
              <a :href="releaseInfo.api_source_zip_url" target="_blank" rel="noopener" class="block">
                <Button variant="secondary" full-width size="sm" class="text-[11px] py-1">
                  Baixar .zip
                </Button>
              </a>
              <a :href="releaseInfo.api_repo_url" target="_blank" rel="noopener" class="block">
                <Button variant="outline" full-width size="sm" class="text-[11px] py-1">
                  GitHub
                </Button>
              </a>
            </div>
          </div>

          <!-- Item 3: proxmox-manager-app -->
          <div class="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-2">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-white font-mono flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5 text-brand-400" fill="currentColor" viewBox="0 0 24 24">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
                proxmox-manager-app
              </span>
              <span class="text-[10px] text-slate-400 font-mono">Frontend</span>
            </div>
            <div class="grid grid-cols-2 gap-1.5 text-[11px]">
              <a :href="releaseInfo.app_source_zip_url" target="_blank" rel="noopener" class="block">
                <Button variant="secondary" full-width size="sm" class="text-[11px] py-1">
                  Baixar .zip
                </Button>
              </a>
              <a :href="releaseInfo.app_repo_url" target="_blank" rel="noopener" class="block">
                <Button variant="outline" full-width size="sm" class="text-[11px] py-1">
                  GitHub
                </Button>
              </a>
            </div>
          </div>
        </div>
      </Card>

    </div>

    <!-- Guia Rápido de Instalação via Terminal (Proxmox VE) -->
    <Card class="space-y-4 bg-slate-950 border-slate-800">
      <div class="flex items-center justify-between border-b border-slate-800 pb-3">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-xs font-bold">
            &gt;_
          </div>
          <div>
            <h3 class="text-sm font-bold text-white font-mono">Instalação Direta no Proxmox VE via Terminal</h3>
            <p class="text-[11px] text-slate-400">Comandos para baixar a versão mais recente e inicializar o serviço</p>
          </div>
        </div>
        <span class="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
          Bash / Shell
        </span>
      </div>

      <div class="space-y-2">
        <div class="relative group">
          <pre class="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-200 overflow-x-auto selection:bg-brand-500 selection:text-white"><code><span class="text-slate-500"># 1. Baixar a versão mais recente do Agent para Linux</span>
wget -O client-linux.zip {{ releaseInfo.linux_url }}

<span class="text-slate-500"># 2. Descompactar os arquivos</span>
unzip -o client-linux.zip -d /opt/cloud-client && cd /opt/cloud-client

<span class="text-slate-500"># 3. Executar com o token do seu ambiente</span>
./cloud-client --token="SEU_TOKEN_DO_AMBIENTE"</code></pre>
          <button
            type="button"
            @click="copySnippet"
            class="absolute top-3 right-3 bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors border border-slate-700"
          >
            <template v-if="snippetCopied">
              <svg class="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              <span class="text-emerald-400">Copiado!</span>
            </template>
            <template v-else>
              <svg class="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span>Copiar comandos</span>
            </template>
          </button>
        </div>
      </div>
    </Card>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import Card from '@/components/ui/Card.vue';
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

const snippetCopied = ref(false);

async function copySnippet() {
  const snippet = `# 1. Baixar a versão mais recente do Agent para Linux\nwget -O client-linux.zip ${releaseInfo.value.linux_url}\n\n# 2. Descompactar os arquivos\nunzip -o client-linux.zip -d /opt/cloud-client && cd /opt/cloud-client\n\n# 3. Executar com o token do seu ambiente\n./cloud-client --token="SEU_TOKEN_DO_AMBIENTE"`;
  try {
    await navigator.clipboard.writeText(snippet);
    snippetCopied.value = true;
    setTimeout(() => {
      snippetCopied.value = false;
    }, 2500);
  } catch (err) {
    console.error('Erro ao copiar snippet:', err);
  }
}

onMounted(async () => {
  const info = await githubApi.getLatestRelease();
  releaseInfo.value = info;
});
</script>

