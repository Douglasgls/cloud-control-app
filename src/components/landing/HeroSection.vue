<template>
  <section class="relative py-16 lg:py-24 overflow-hidden border-b border-dark-border/40">
    <!-- Efeito de malha de fundo de baixa opacidade -->
    <div class="absolute inset-0 bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:24px_24px] opacity-25"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        <!-- Esquerda: Texto Hero -->
        <div class="lg:col-span-6 space-y-6 text-left">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-mono">
            <span class="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
            Conexão Direta & Rede Privada Mesh
          </div>

          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
            Seu Proxmox.<br />
            <span class="text-brand-500">Conectado.</span>
          </h1>

          <p class="text-lg text-slate-300 max-w-xl font-normal leading-relaxed">
            Conecte sua infraestrutura local ao Proxmox Cloud. Acesse seus containers de qualquer lugar sem abrir portas no roteador e sem expor seu servidor.
          </p>

          <div class="flex flex-wrap items-center gap-4 pt-2">
            <router-link to="/register">
              <Button variant="primary" size="lg" class="group">
                Começar agora
                <svg class="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Button>
            </router-link>

            <router-link to="/como-funciona">
              <Button variant="secondary" size="lg">
                Ver como funciona
              </Button>
            </router-link>
          </div>

          <!-- Badges de Destaque -->
          <div class="pt-6 grid grid-cols-3 gap-4 border-t border-dark-border/60 text-xs text-slate-400 font-mono">
            <div>
              <span class="block font-bold text-white text-base">Sem NAT</span>
              Zero Port Forwarding
            </div>
            <div>
              <span class="block font-bold text-white text-base">Túnel Privado</span>
              Criptografia P2P
            </div>
            <div>
              <span class="block font-bold text-white text-base">Setup Rápido</span>
              Token de instalação único
            </div>
          </div>
        </div>

        <!-- Direita: Representação Visual da Infraestrutura com Imagens da pasta assets -->
        <div class="lg:col-span-6">
          <div class="relative rounded-2xl bg-slate-950/90 border border-slate-800 p-6 shadow-2xl space-y-5 font-sans text-xs">
            
            <!-- Header do Card -->
            <div class="flex items-center justify-between border-b border-slate-800 pb-3 font-mono">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span class="text-xs text-slate-300">localhost</span>
              </div>
              <span class="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
                ACESSO DIRETO & SEGURO
              </span>
            </div>

            <!-- PASSO 1: Fora de Casa (Rede Externa) -->
            <div class="bg-slate-900/90 border border-slate-700/60 rounded-xl p-3.5 space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-slate-400 text-[10px] font-mono uppercase tracking-wider">1. Origem (Rede Externa)</span>
                <span class="text-sky-400 text-[10px] bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">4G / Wi-Fi da Rua</span>
              </div>
              <div class="flex items-center justify-between text-white font-bold text-sm">
                <span class="flex items-center gap-2.5">
                  <img :src="computadorImg" alt="Computador" class="w-7 h-7 object-contain" />
                  Seu Notebook ou Cliente
                </span>
                <span class="font-mono text-xs text-brand-400 font-normal">localhost:8080</span>
              </div>
            </div>

            <!-- PASSO 2: Ponte de Conexão Segura -->
            <div class="relative flex flex-col items-center py-1">
              <div class="h-6 w-0.5 bg-gradient-to-b from-sky-500 via-emerald-500 to-emerald-500"></div>
              <div class="my-1 bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-full text-[11px] font-semibold flex items-center gap-2 shadow-lg shadow-emerald-500/10">
                <img :src="securityShieldImg" alt="Shield" class="w-4 h-4 object-contain" />
                Túnel Criptografado Mesh (Zero Port Forwarding)
              </div>
              <div class="h-6 w-0.5 bg-emerald-500"></div>
            </div>

            <!-- PASSO 3: Sua Rede Local (Proxmox VE) -->
            <div class="bg-dark-card border border-emerald-500/30 rounded-xl p-4 space-y-3">
              <div class="flex items-center justify-between text-slate-300 border-b border-slate-800 pb-2">
                <div>
                  <span class="text-slate-400 text-[10px] font-mono uppercase tracking-wider block">2. Destino (Rede Local)</span>
                  <span class="font-bold text-white text-xs">Servidor Proxmox VE Casa</span>
                </div>
                <span class="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">NAT / Sem IP Público</span>
              </div>

              <!-- Containers LXC Destino -->
              <div class="grid grid-cols-3 gap-2 text-[11px]">
                <div class="bg-slate-900 border border-emerald-500/40 rounded-lg p-2 text-center flex flex-col items-center space-y-1">
                  <span class="block font-bold text-white">LXC 100</span>
                  <div class="flex items-center gap-1 text-emerald-400">
                    <span class="text-[10px]">Web App</span>
                  </div>
                  <span class="text-[10px] text-slate-300 font-normal">localhost:8080</span>
                </div>
                <div class="bg-slate-900 border border-slate-800 rounded-lg p-2 text-center opacity-70 flex flex-col items-center justify-center">
                  <span class="block font-bold text-white">LXC 101</span>
                  <span class="text-[10px] text-slate-400">PostgreSQL</span>
                </div>
                <div class="bg-slate-900 border border-slate-800 rounded-lg p-2 text-center opacity-70 flex flex-col items-center justify-center">
                  <span class="block font-bold text-white">LXC 102</span>
                  <span class="text-[10px] text-slate-400">Docker</span>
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
import Button from '@/components/ui/Button.vue';
import computadorImg from '@/assets/images/computador.png';
import securityShieldImg from '@/assets/images/security-shield-cloud.png';
</script>
