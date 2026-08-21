<template>
  <section id="demonstracao" class="py-20 bg-dark-bg border-b border-dark-border/40 relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Cabeçalho da Seção -->
      <div class="text-center max-w-3xl mx-auto space-y-4 mb-12">
        <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          A diferença no acesso à sua infraestrutura
        </h2>
        <p class="text-slate-400 text-base">
          Alterne entre os modos e veja como a ponte segura conecta seu dispositivo diretamente ao seu Proxmox VE.
        </p>

        <!-- Toggle Switch ON/OFF -->
        <div class="pt-4 inline-flex items-center gap-4 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
          <button
            :class="[
              'px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2',
              !isConnected ? 'bg-red-500/20 text-red-300 border border-red-500/40 shadow' : 'text-slate-400 hover:text-slate-200'
            ]"
            @click="isConnected = false"
          >
            <span class="w-2.5 h-2.5 rounded-full bg-red-500"></span>
            Sem Proxmox Cloud
          </button>

          <button
            :class="[
              'px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2',
              isConnected ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30' : 'text-slate-400 hover:text-slate-200'
            ]"
            @click="isConnected = true"
          >
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Com Proxmox Cloud
          </button>
        </div>
      </div>

      <!-- Área de Demonstração Interativa -->
      <div class="max-w-5xl mx-auto">
        <div class="rounded-2xl bg-slate-950 border border-slate-800 p-6 sm:p-8 min-h-[440px] flex flex-col justify-between transition-colors duration-300 relative overflow-hidden">
          
          <!-- ESTADO OFF (Sem Proxmox Cloud) -->
          <div v-if="!isConnected" class="space-y-8 animate-fadeIn">
            <div class="flex items-center justify-between text-xs font-mono border-b border-red-500/20 pb-3">
              <span class="text-red-400 font-semibold flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                ESTADO: ISOLADO / ACESSO BLOQUEADO
              </span>
              <span class="text-slate-500 font-mono">Conexão recusada</span>
            </div>

            <!-- Diagrama Lúdico OFF com Imagem -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-center font-sans py-4 relative">
              
              <!-- Nó 1: Usuário -->
              <div class="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2 relative flex flex-col items-center">
                <span class="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider block">1. Você na Rua</span>
                <img :src="computadorImg" alt="Dispositivo do Usuário" class="w-14 h-14 object-contain py-1" />
                <span class="block text-white font-bold text-sm">Notebook</span>
                <span class="inline-block text-[11px] text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
                  Conectado no 4G
                </span>
              </div>

              <!-- Bloqueio Firewall/NAT -->
              <div class="flex flex-col items-center justify-center space-y-3 py-2">
                <div class="w-full bg-red-500/20 h-0.5 relative flex items-center justify-center">
                  <div class="bg-red-950 text-red-400 border-2 border-red-500 px-4 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1.5">
                    <span>Roteador Bloqueado (NAT)</span>
                  </div>
                </div>
              </div>

              <!-- Nó 3: Proxmox VE Isolado -->
              <div class="bg-slate-900 border border-red-500/30 p-5 rounded-2xl space-y-2 opacity-75 relative flex flex-col items-center">
                <span class="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider block">2. Sua Casa</span>
                <img :src="foldersImg" alt="Arquivos Isolados" class="w-14 h-14 object-contain py-1 grayscale opacity-50" />
                <span class="block text-slate-300 font-bold text-sm">Proxmox VE Casa</span>
                <span class="inline-block text-[11px] text-red-400 bg-red-500/10 px-2.5 py-0.5 rounded-full border border-red-500/30 font-mono">
                  Inacessível
                </span>
              </div>

            </div>

            <!-- Resumo Didático OFF -->
            <div class="bg-red-500/5 border border-red-500/20 rounded-xl p-4 text-xs text-red-300 font-sans">
              <strong class="block text-red-200 font-semibold mb-1">Dilema comum:</strong>
              Para acessar seus dados em casa sem o Proxmox Cloud, você precisaria abrir portas no seu roteador (Port Forwarding), o que expõe sua rede doméstica para varreduras de hackers na internet pública.
            </div>
          </div>

          <!-- ESTADO ON (Com Proxmox Cloud - Diagrama Lúdico com Dupla Via: Sinalização + Conexão Direta P2P) -->
          <div v-else class="space-y-6 animate-fadeIn font-sans">
            
            <!-- Header do Estado ON -->
            <div class="flex items-center justify-between text-xs font-mono border-b border-emerald-500/30 pb-3">
              <span class="text-emerald-400 font-semibold flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                ESTADO: FLUXO DE ACESSO DIRETO P2P ATIVO
              </span>
              <span class="text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/30 text-[11px] font-bold">
                Zero Port Forwarding ✓
              </span>
            </div>

            <!-- PIPELINE DE SINALIZAÇÃO & AUTENTICAÇÃO (LINHA 1 - SUPERIOR) -->
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center relative py-2">
              
              <!-- ETAPA 1: VOCÊ NA RUA (Col 1-3) -->
              <div class="md:col-span-3 bg-slate-900 border-2 border-sky-500/50 rounded-2xl p-4 space-y-2 text-center shadow-lg relative group flex flex-col items-center">
                <div class="inline-block text-[10px] font-mono text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                  1. VOCÊ NA RUA
                </div>
                <img :src="computadorImg" alt="Notebook" class="w-14 h-14 object-contain py-1" />
                <h4 class="text-white font-bold text-sm">Notebook</h4>
                <p class="text-[11px] text-slate-300 font-mono">
                  No 4G ou Wi-Fi
                </p>
                <div class="text-[10px] text-sky-300 bg-sky-950/80 p-1.5 rounded border border-sky-500/30 font-mono">
                  meus-arquivos.internal
                </div>
              </div>

              <!-- SETA DE FLUXO DE SINALIZAÇÃO (Col 4-5) -->
              <div class="md:col-span-2 flex flex-col items-center justify-center py-2 text-center">
                <div class="w-full flex items-center justify-center relative">
                  <div class="w-full h-0.5 bg-gradient-to-r from-sky-500 to-brand-500 hidden md:block"></div>
                  <div class="h-6 w-0.5 bg-gradient-to-b from-sky-500 to-brand-500 md:hidden"></div>
                  <div class="absolute bg-slate-900 border border-brand-500/50 rounded-full px-2 py-0.5 text-[9px] font-mono text-brand-300 font-bold shadow">
                    Sinal →
                  </div>
                </div>
              </div>

              <!-- ETAPA 2: NUVEM / VALIDAÇÃO (Col 6-8) -->
              <div class="md:col-span-3 bg-dark-card border-2 border-brand-500/60 rounded-2xl p-4 space-y-2 text-center shadow-lg shadow-brand-500/10 relative flex flex-col items-center">
                <div class="inline-block text-[10px] font-mono text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                  2. PROXMOX CLOUD
                </div>
                <img :src="securityShieldImg" alt="Segurança Nuvem" class="w-14 h-14 object-contain py-1" />
                <h4 class="text-white font-bold text-sm">Validação de Token</h4>
                <p class="text-[11px] text-slate-300 font-sans">
                  Checa suas permissões
                </p>
                <div class="text-[10px] text-emerald-400 bg-emerald-500/10 p-1.5 rounded border border-emerald-500/30 font-mono font-bold">
                  Token Validados ✓
                </div>
              </div>

              <!-- SETA DE FLUXO DE AUTORIZAÇÃO (Col 9) -->
              <div class="md:col-span-1 flex flex-col items-center justify-center py-2 text-center">
                <div class="w-full flex items-center justify-center relative">
                  <div class="w-full h-0.5 bg-gradient-to-r from-brand-500 to-emerald-500 hidden md:block"></div>
                  <div class="h-6 w-0.5 bg-gradient-to-b from-brand-500 to-emerald-500 md:hidden"></div>
                  <div class="absolute bg-emerald-950 text-emerald-400 border border-emerald-500/50 rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold">
                    ➔
                  </div>
                </div>
              </div>

              <!-- ETAPA 3: SUA CASA / CONTAINER (Col 10-12) -->
              <div class="md:col-span-3 bg-slate-900 border-2 border-emerald-500/60 rounded-2xl p-4 space-y-2 text-center shadow-xl relative flex flex-col items-center">
                <div class="inline-block text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                  3. SUA CASA (PROXMOX)
                </div>
                
                <!-- Container FileGator App -->
                <div class="bg-slate-950 border border-emerald-500/50 rounded-xl p-2.5 space-y-2 mt-1 w-full">
                  <div class="flex items-center justify-between text-left">
                    <div class="flex items-center gap-2">
                      <img :src="foldersImg" alt="FileGator Folders" class="w-7 h-7 object-contain" />
                      <div>
                        <strong class="block text-white text-xs">FileGator App</strong>
                        <span class="text-[9px] text-slate-400 font-mono">LXC 100</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            <!-- LINHA 2: TÚNEL DIRETO P2P ENTRE NOTEBOOK E FILEGATOR -->
            <div class="pt-2">
              <div class="bg-emerald-950/70 border-2 border-emerald-500/60 rounded-2xl p-4 shadow-lg shadow-emerald-500/10 flex flex-col md:flex-row items-center justify-between gap-4">
                
                <!-- Início: Notebook -->
                <div class="flex items-center gap-2.5 text-sky-300 font-bold text-xs font-mono flex-shrink-0">
                  <img :src="computadorImg" alt="Notebook" class="w-6 h-6 object-contain" />
                  <span>Notebook (4G)</span>
                </div>

                <!-- Linha com Partícula Pulsante do Túnel P2P Direto -->
                <div class="w-full flex-grow flex items-center justify-center relative my-1 md:my-0">
                  <div class="w-full h-1.5 bg-gradient-to-r from-sky-400 via-emerald-400 to-emerald-400 rounded-full relative overflow-hidden">
                    <div class="absolute inset-y-0 bg-emerald-400 w-1/3 animate-flow-line rounded-full"></div>
                  </div>

                  <!-- Badge Central Indicando Conexão Direta P2P -->
                  <div class="absolute bg-emerald-950 text-emerald-300 border border-emerald-400 px-3 py-1 rounded-full text-[11px] font-bold font-mono shadow-xl flex items-center gap-2 text-center">
                    🔒 Conexão Direta P2P (Dados trafegam direto sem passar pela nuvem)
                  </div>
                </div>

                <!-- Fim: FileGator App -->
                <div class="flex items-center gap-2.5 text-emerald-400 font-bold text-xs font-mono flex-shrink-0">
                  <img :src="foldersImg" alt="FileGator" class="w-6 h-6 object-contain" />
                  <span>FileGator App</span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import computadorImg from '@/assets/images/computador.png';
import securityShieldImg from '@/assets/images/security-shield-cloud.png';
import foldersImg from '@/assets/images/folders.png';

const isConnected = ref(true);
</script>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fadeIn {
  animation: fadeIn 0.25s ease-out forwards;
}
</style>
